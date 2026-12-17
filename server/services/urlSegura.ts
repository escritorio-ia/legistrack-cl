/**
 * Descarga de direcciones externas sin alcanzar la red interna: se revisa la dirección pedida, la IP a la que
 * resuelve y cada redirección (no solo la primera).
 */
import { lookup } from "dns/promises";
import { isIP } from "net";

function ipInterna(ip: string): boolean {
  const v = ip.toLowerCase().replace(/^\[|\]$/g, "");
  if (isIP(v) === 4) {
    const [a, b] = v.split(".").map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254)
      || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 198 && (b === 18 || b === 19));
  }
  // IPv6: solo se admite el rango público (2000::/3), sin 6to4 ni Teredo, que pueden envolver una IPv4 interna.
  return !/^[23][0-9a-f]{3}:/.test(v) || /^2002:|^2001:0{0,4}:/.test(v);
}

export function urlPermitida(u: string): URL | null {
  try {
    const x = new URL(u);
    if (x.protocol !== "https:" && x.protocol !== "http:") return null;
    const h = x.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "").toLowerCase();
    if (!h || h === "localhost" || /\.(localhost|local|internal)$/.test(h)) return null;
    if (isIP(h) && ipInterna(h)) return null;
    return x;
  } catch { return null; }
}

const resolverDns = async (host: string) => (await lookup(host, { all: true })).map((d) => d.address);

export async function fetchSeguro(url: string, init: RequestInit = {}, dep: { fetch?: typeof fetch; resolver?: (h: string) => Promise<string[]> } = {}): Promise<Response> {
  const pedir = dep.fetch || fetch, resolver = dep.resolver || resolverDns;
  let actual = url;
  for (let salto = 0; salto <= 8; salto++) {
    const u = urlPermitida(actual);
    if (!u) throw new Error("Dirección no permitida.");
    const host = u.hostname.replace(/^\[|\]$/g, "");
    if (!isIP(host) && (await resolver(host)).some(ipInterna)) throw new Error("Dirección no permitida.");
    const r = await pedir(u.toString(), { ...init, redirect: "manual" });
    const destino = r.status >= 300 && r.status < 400 ? r.headers.get("location") : null;
    if (!destino) {
      // La dirección final queda disponible igual que con redirect: "follow".
      if (!r.url) Object.defineProperty(r, "url", { value: u.toString() });
      return r;
    }
    await r.body?.cancel().catch(() => undefined);
    actual = new URL(destino, u).toString();
  }
  throw new Error("Demasiadas redirecciones.");
}

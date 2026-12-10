import * as uso from "./usoFirestore";
// Credencial privada de Google (cuenta de servicio de Firebase) para que el servidor lea y escriba en Firestore
// con las reglas cerradas, y para entregar al navegador un pase temporal (custom token) solo después del ingreso.
// La cuenta de servicio va SOLO en Vercel: variable FIREBASE_SERVICE_ACCOUNT con el JSON completo (o en base64).
// Sin ella todo sigue funcionando como antes (con la clave pública), para poder desplegar antes de cerrar las reglas.
import crypto from "crypto";

interface CuentaServicio { client_email: string; private_key: string; project_id?: string; token_uri?: string }
let cuentaCache: CuentaServicio | null | undefined;
export let problemaCuenta = "";
export function cuentaServicio(): CuentaServicio | null {
  if (cuentaCache !== undefined) return cuentaCache;
  const crudo = String(process.env.FIREBASE_SERVICE_ACCOUNT || "").trim().replace(/^['"]|['"]$/g, "");
  if (!crudo) { problemaCuenta = "La variable FIREBASE_SERVICE_ACCOUNT no existe en este despliegue."; return (cuentaCache = null); }
  try {
    const texto = crudo.startsWith("{") ? crudo : Buffer.from(crudo, "base64").toString("utf8");
    const c = JSON.parse(texto);
    if (!c.client_email || !c.private_key) { problemaCuenta = `La variable existe (${crudo.length} caracteres), pero le faltan "client_email" o "private_key": ¿se pegó el archivo completo?`; return (cuentaCache = null); }
    c.private_key = String(c.private_key).replace(/\\n/g, "\n");
    problemaCuenta = "";
    return (cuentaCache = c);
  } catch { problemaCuenta = `La variable existe (${crudo.length} caracteres), pero no es un JSON válido: ¿se pegó el archivo completo, desde { hasta }?`; return (cuentaCache = null); }
}

const b64url = (x: Buffer | string) => Buffer.from(x).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
function firmar(payload: Record<string, any>, c: CuentaServicio): string {
  const cabecera = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const cuerpo = b64url(JSON.stringify(payload));
  const firma = crypto.createSign("RSA-SHA256").update(`${cabecera}.${cuerpo}`).sign(c.private_key);
  return `${cabecera}.${cuerpo}.${b64url(firma)}`;
}

/** Token de acceso OAuth (1 hora) para Firestore, con la cuenta de servicio. */
let accesoCache: { token: string; hasta: number } | null = null;
export async function tokenAcceso(): Promise<string | null> {
  const c = cuentaServicio();
  if (!c) return null;
  if (accesoCache && accesoCache.hasta > Date.now() + 60_000) return accesoCache.token;
  const ahora = Math.floor(Date.now() / 1000);
  const aud = c.token_uri || "https://oauth2.googleapis.com/token";
  const jwt = firmar({ iss: c.client_email, scope: "https://www.googleapis.com/auth/datastore", aud, iat: ahora, exp: ahora + 3600 }, c);
  const r = await fetchOriginal(aud, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: `grant_type=${encodeURIComponent("urn:ietf:params:oauth:grant-type:jwt-bearer")}&assertion=${jwt}` });
  if (!r.ok) throw new Error(`No se pudo obtener el acceso de Google con la cuenta de servicio (HTTP ${r.status}).`);
  const d: any = await r.json();
  accesoCache = { token: d.access_token, hasta: Date.now() + (Number(d.expires_in) || 3600) * 1000 };
  return accesoCache.token;
}

/** Pase temporal (1 hora) para que el navegador entre a Firestore tras ingresar a la app. */
export function tokenNavegador(uid: string): string | null {
  const c = cuentaServicio();
  if (!c) return null;
  const ahora = Math.floor(Date.now() / 1000);
  return firmar({
    iss: c.client_email, sub: c.client_email, aud: "https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit",
    iat: ahora, exp: ahora + 3600, uid: String(uid || "usuario").replace(/[^\w.@-]/g, "").slice(0, 120) || "usuario", claims: { app: "legislacion" },
  }, c);
}

// Todas las consultas del servidor a Firestore (REST) pasan por aquí: si hay cuenta de servicio, se quitan la clave
// pública y se agrega la credencial privada. Así funciona en todos los servicios sin tocar cada consulta.
const fetchOriginal: typeof fetch = globalThis.fetch.bind(globalThis);
let instalado = false;
export function instalarCredencialFirestore() {
  if (instalado) return;
  instalado = true;
  globalThis.fetch = (async (entrada: any, init?: RequestInit) => {
    const url = typeof entrada === "string" ? entrada : entrada instanceof URL ? entrada.href : entrada?.url;
    if (typeof url === "string" && url.startsWith("https://firestore.googleapis.com/") && cuentaServicio()) {
      const token = await tokenAcceso().catch(() => null);
      if (token) {
        const u = new URL(url);
        u.searchParams.delete("key");
        const headers = new Headers(init?.headers || (typeof entrada === "object" && entrada?.headers) || undefined);
        headers.set("Authorization", `Bearer ${token}`);
        const r = await fetchOriginal(u.toString(), { ...init, headers });
        contarUso(u, String(init?.method || "GET").toUpperCase(), r);
        return r;
      }
    }
    return fetchOriginal(entrada, init);
  }) as typeof fetch;
}

/** Cuenta lecturas y escrituras de cada llamada a Firestore (sin esperar: lee una copia de la respuesta). */
function contarUso(u: URL, metodo: string, r: Response) {
  if (!r.ok) return;
  const ruta = u.pathname;
  const enviar = enviarUso;
  if (/:runQuery$|:batchGet$/.test(ruta)) {
    r.clone().json().then((filas: any) => { const n = Array.isArray(filas) ? filas.filter((x) => x.document || x.found).length : 0; uso.contar(Math.max(1, n), 0, enviar); }).catch(() => undefined);
  } else if (/:runAggregationQuery$/.test(ruta)) uso.contar(1, 0, enviar);
  else if (/:commit$/.test(ruta) || metodo === "PATCH" || metodo === "DELETE") uso.contar(0, 1, enviar);
  else if (metodo === "GET") uso.contar(1, 0, enviar);
}

/** Suma lo contado al documento del día con incrementos atómicos (no lee nada). */
async function enviarUso() {
  const p = uso.tomarPendiente();
  if (!p.lecturas && !p.escrituras) return;
  const proy = process.env.VITE_FIREBASE_PROJECT_ID || "";
  const token = await tokenAcceso().catch(() => null);
  if (!proy || !token) { uso.devolverPendiente(p); return; }
  const doc = `projects/${proy}/databases/(default)/documents/uso_firestore/${p.dia}`;
  const inc = (fieldPath: string, n: number) => ({ fieldPath, increment: { integerValue: String(n) } });
  const r = await fetchOriginal(`https://firestore.googleapis.com/v1/projects/${proy}/databases/(default)/documents:commit`, {
    method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ writes: [{ transform: { document: doc, fieldTransforms: [inc("lecturas", p.lecturas), inc("escrituras", p.escrituras), ...Object.entries(p.rutas).map(([k, v]) => inc(`rutas.${k}`, v))] } }] }),
    signal: AbortSignal.timeout(10000),
  }).catch(() => null);
  if (!r?.ok) uso.devolverPendiente(p);
}

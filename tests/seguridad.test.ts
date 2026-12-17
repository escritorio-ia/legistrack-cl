import { test } from "node:test";
import assert from "node:assert/strict";
import { revisarClaveImportacion, basePublica } from "../server/services/clavesServidor";
import { urlPermitida, fetchSeguro } from "../server/services/urlSegura";
import { escaparHtml, escaparProfundo } from "../src/utils/escaparHtml";
import { crearToken, sesionVigente } from "../server/services/authService";

test("importación: sin clave configurada queda cerrada, y la clave debe coincidir", () => {
  assert.equal(revisarClaveImportacion("x", "")?.status, 503);
  assert.equal(revisarClaveImportacion(undefined, "secreta")?.status, 401);
  assert.equal(revisarClaveImportacion("otra", "secreta")?.status, 401);
  assert.equal(revisarClaveImportacion("secreta", "secreta"), null);
});

test("la dirección propia sale de Vercel en producción, no de la petición", () => {
  assert.equal(basePublica("malo.example", { VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "app.example.cl" }), "https://app.example.cl");
  assert.equal(basePublica("vista.example", { VERCEL_ENV: "preview", VERCEL_PROJECT_PRODUCTION_URL: "app.example.cl" }), "https://vista.example");
  assert.equal(basePublica("", {}), "");
});

test("direcciones internas no permitidas", () => {
  for (const u of ["http://localhost/", "http://127.0.0.1/", "http://2130706433/", "http://169.254.169.254/x", "http://[::1]/", "http://[::ffff:10.0.0.1]/", "http://0.0.0.0/", "ftp://example.org/", "http://100.64.1.1/"])
    assert.equal(urlPermitida(u), null, u);
  assert.ok(urlPermitida("https://www.boe.es/a"));
});

const publico = async () => ["93.184.216.34"];
test("una redirección hacia una dirección interna se rechaza antes de pedirla", async () => {
  const pedidas: string[] = [];
  const red = async (u: any) => { pedidas.push(String(u)); return new Response(null, { status: 302, headers: { location: "http://169.254.169.254/meta" } }); };
  await assert.rejects(() => fetchSeguro("https://example.org/", {}, { fetch: red as any, resolver: publico }), /no permitida/i);
  assert.deepEqual(pedidas, ["https://example.org/"]);
});
test("un nombre que resuelve a una IP interna se rechaza", async () => {
  await assert.rejects(() => fetchSeguro("https://example.org/", {}, { fetch: (async () => new Response("x")) as any, resolver: async () => ["10.0.0.5"] }), /no permitida/i);
});
test("las redirecciones públicas se siguen", async () => {
  const red = async (u: any) => String(u).endsWith("/a") ? new Response(null, { status: 301, headers: { location: "/b" } }) : new Response("ok " + u);
  const r = await fetchSeguro("https://example.org/a", {}, { fetch: red as any, resolver: publico });
  assert.equal(await r.text(), "ok https://example.org/b");
});

test("exportaciones: el texto externo se escapa y los enlaces no http se quitan", () => {
  assert.equal(escaparHtml(`<img src=x onerror="a">'&`), "&lt;img src=x onerror=&quot;a&quot;&gt;&#39;&amp;");
  const r = escaparProfundo({ url: "javascript:alert(1)", n: 3, l: ["<b>"], m: { "A|<t>": { url: "https://x.cl/?a=1&b=2" } } });
  assert.deepEqual(r, { url: "", n: 3, l: ["&lt;b&gt;"], m: { "A|&lt;t&gt;": { url: "https://x.cl/?a=1&amp;b=2" } } });
});

const req = (token: string) => ({ headers: { cookie: `lpp_sesion=${encodeURIComponent(token)}` } }) as any;
test("una cuenta desactivada o borrada pierde la sesión, y el rol es el vigente", async () => {
  process.env.ADMIN_CLAVE = "c"; process.env.AUTH_SECRET = "s"; delete process.env.ADMIN_USUARIO;
  const t = crearToken("ana@example.org", Date.now(), { r: "admin", n: "Ana" });
  assert.equal(await sesionVigente(req(t), async () => null), null);
  assert.equal(await sesionVigente(req(t), async () => ({ activo: false, rol: "admin" })), null);
  assert.equal((await sesionVigente(req(t), async () => ({ activo: true, rol: "analista" })))?.r, "analista");
  assert.equal((await sesionVigente(req(t), async () => { throw new Error("sin red"); }))?.u, "ana@example.org", "una falla de lectura no expulsa a todos");
  assert.equal((await sesionVigente(req(crearToken("admin")), async () => null))?.r, "admin", "la cuenta de entorno no está en la base");
});

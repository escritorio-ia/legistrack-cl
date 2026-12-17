/**
 * Ingreso a la aplicación con una cuenta de administración.
 * El usuario y la contraseña se leen SOLO de variables de entorno (ADMIN_USUARIO, ADMIN_CLAVE); nunca del código.
 * La sesión es una cookie HttpOnly firmada con AUTH_SECRET (HMAC-SHA256) que vence a los 7 días.
 * Si faltan las variables, la API queda cerrada (se informa qué falta) en vez de quedar abierta.
 */
import { createHmac, timingSafeEqual } from "crypto";
import type { Request, Response, NextFunction } from "express";

const COOKIE = "lpp_sesion";
const DURACION_S = 7 * 24 * 3600;

export function authConfigurada(): { ok: boolean; falta: string[] } {
  const falta = ["ADMIN_CLAVE", "AUTH_SECRET"].filter((k) => !process.env[k]);
  return { ok: falta.length === 0, falta };
}
const usuarioEsperado = () => (process.env.ADMIN_USUARIO || "admin").trim().toLowerCase();

function igualSeguro(a: string, b: string): boolean {
  const x = createHmac("sha256", "cmp").update(a).digest();
  const y = createHmac("sha256", "cmp").update(b).digest();
  return timingSafeEqual(x, y);
}
const firma = (datos: string) => createHmac("sha256", process.env.AUTH_SECRET || "").update(datos).digest("base64url");

export function credencialesValidas(usuario: string, clave: string): boolean {
  if (!authConfigurada().ok) return false;
  const u = igualSeguro(String(usuario || "").trim().toLowerCase(), usuarioEsperado());
  const c = igualSeguro(String(clave || ""), process.env.ADMIN_CLAVE || "");
  return u && c;
}

export function crearToken(usuario: string, ahora = Date.now(), extra: { r?: string; n?: string } = {}): string {
  const datos = Buffer.from(JSON.stringify({ u: usuario, r: extra.r || "admin", n: extra.n || "", exp: Math.floor(ahora / 1000) + DURACION_S })).toString("base64url");
  return `${datos}.${firma(datos)}`;
}

export function leerToken(token: string, ahora = Date.now()): { u: string; r: string; n: string } | null {
  if (!authConfigurada().ok) return null;
  const [datos, f] = String(token || "").split(".");
  if (!datos || !f || !igualSeguro(f, firma(datos))) return null;
  try {
    const p = JSON.parse(Buffer.from(datos, "base64url").toString());
    return p?.exp > Math.floor(ahora / 1000) ? { u: String(p.u), r: p.r === "analista" ? "analista" : "admin", n: String(p.n || "") } : null;
  } catch { return null; }
}

function cookieDe(req: Request): string {
  const m = String(req.headers.cookie || "").match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : "";
}
const esSeguro = (req: Request) => req.secure || String(req.headers["x-forwarded-proto"] || "").includes("https");

export function fijarSesion(req: Request, res: Response, usuario: string, extra: { r?: string; n?: string } = {}) {
  res.setHeader("Set-Cookie", `${COOKIE}=${encodeURIComponent(crearToken(usuario, Date.now(), extra))}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${DURACION_S}${esSeguro(req) ? "; Secure" : ""}`);
}
export function cerrarSesion(req: Request, res: Response) {
  res.setHeader("Set-Cookie", `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${esSeguro(req) ? "; Secure" : ""}`);
}
type Sesion = { u: string; r: string; n: string };
export function sesionActual(req: Request): Sesion | null {
  // exigirSesion deja aquí la sesión con el rol vigente de la cuenta, no el que tenía al ingresar.
  return (req as any).sesionVigente || leerToken(cookieDe(req));
}

// Estado de la cuenta (activa y rol), guardado 2 minutos por instancia para no leer la base en cada petición.
type EstadoCuenta = { activo: boolean; rol: string } | null;
const cuentas = new Map<string, { hasta: number; estado: EstadoCuenta }>();
export function olvidarCuenta(usuario: string) { cuentas.delete(usuario.trim().toLowerCase()); }
async function estadoCuenta(usuario: string): Promise<EstadoCuenta> {
  const c = cuentas.get(usuario);
  if (c && c.hasta > Date.now()) return c.estado;
  const { estadoUsuario } = await import("./usuariosService");
  const estado = await estadoUsuario(usuario);
  cuentas.set(usuario, { hasta: Date.now() + 2 * 60_000, estado });
  return estado;
}

/** Sesión válida ahora: la cookie es auténtica y la cuenta sigue existiendo y activa. */
export async function sesionVigente(req: Request, leerCuenta: (u: string) => Promise<EstadoCuenta> = estadoCuenta): Promise<Sesion | null> {
  const s = leerToken(cookieDe(req));
  if (!s || s.u === usuarioEsperado()) return s; // la cuenta de administración vive en las variables de entorno
  let cuenta: EstadoCuenta;
  // Si la base no responde (p. ej. sin cuota), no se expulsa a todos: vale la cookie firmada.
  try { cuenta = await leerCuenta(s.u); } catch { return s; }
  return cuenta?.activo ? { ...s, r: cuenta.rol === "admin" ? "admin" : "analista" } : null;
}

// Envíos de la extensión. La Pizarra no está aquí: la importa un usuario con sesión.
const IMPORTACIONES = new Set([
  "/comision/proyectos/importar", "/proyectos/fichas/importar", "/camara/citaciones/importar", "/camara/resultados/importar",
  "/camara/sesion/importar", "/camara/documentos/importar", "/camara/actas/importar", "/senado/citaciones/importar",
  "/senado/sesiones/importar", "/senado/sesiones/detalle/importar", "/senado/sala/importar",
]);

/**
 * Rutas que no exigen sesión porque tienen su propia protección: el ingreso, la tarea diaria de Vercel
 * (CRON_SECRET) y los envíos de la extensión de navegador (clave CITACIONES_IMPORT_TOKEN).
 */
export function rutaPublica(metodo: string, ruta: string): boolean {
  if (ruta.startsWith("/auth/")) return true;
  if (ruta === "/registro-sesiones/sincronizar") return true;
  if (ruta === "/senado/comisiones-ids") return true;
  if (ruta === "/camara/comisiones-prm") return true; // lista pública de comisiones (sin datos sensibles)
  if (ruta === "/proyectos/fichas/pendientes") return true; // solo números de boletín (lista para la extensión)
  if (ruta === "/comisiones/tramitacion-ids") return true; // lista pública de comisiones e identificadores (sin datos sensibles)
  if (ruta === "/transcripcion/automatica/paso") return true; // exige CRON_SECRET
  if (metodo === "POST" && IMPORTACIONES.has(ruta)) return true;
  if (metodo === "POST" && ruta === "/transcripcion/automatica/extension") return true; // exige la clave de importación
  return false;
}

export async function exigirSesion(req: Request, res: Response, next: NextFunction) {
  if (req.method === "OPTIONS" || rutaPublica(req.method, req.path)) return next();
  const s = await sesionVigente(req).catch(() => null);
  if (s) { (req as any).sesionVigente = s; return next(); }
  const conf = authConfigurada();
  return res.status(401).json({ error: conf.ok ? "Debe ingresar a la aplicación." : `Ingreso no configurado en el servidor (falta ${conf.falta.join(", ")}).`, ingreso: true });
}

// Freno simple contra intentos repetidos (por instancia del servidor).
const intentos = new Map<string, { n: number; desde: number }>();
export function demasiadosIntentos(ip: string): boolean {
  const e = intentos.get(ip);
  if (!e || Date.now() - e.desde > 15 * 60 * 1000) return false;
  return e.n >= 8;
}
export function registrarFallo(ip: string) {
  const e = intentos.get(ip);
  if (!e || Date.now() - e.desde > 15 * 60 * 1000) intentos.set(ip, { n: 1, desde: Date.now() });
  else e.n++;
}
export function limpiarFallos(ip: string) { intentos.delete(ip); }

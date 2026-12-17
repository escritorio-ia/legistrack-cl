/**
 * Cuentas de usuario de la app (además de la cuenta de administración de las variables de entorno).
 * Se guardan en Firestore `usuarios/<id>` con la contraseña cifrada con scrypt (sal propia por usuario):
 * nunca se guarda ni se devuelve la contraseña en claro. Las contraseñas temporales las genera el servidor y
 * se muestran una sola vez al administrador que crea o restablece la cuenta.
 */
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { leerDoc, escribirDoc, consultar, camposAObjeto } from "./firestoreRest";

export type Rol = "admin" | "analista";
export interface Usuario { correo: string; nombre: string; rol: Rol; activo: boolean; debeCambiar: boolean; creado: string; creadoPor: string; ultimoIngreso?: string }

export const idUsuario = (correo: string) => String(correo || "").trim().toLowerCase().replace(/[^a-z0-9@._-]/g, "").replace(/[@.]/g, "_");
export const correoValido = (c: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(c || "").trim());

function cifrar(clave: string): string {
  const sal = randomBytes(16);
  const h = scryptSync(clave, sal, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$16384$${sal.toString("base64")}$${h.toString("base64")}`;
}
function verificar(clave: string, guardado: string): boolean {
  const [alg, n, sal, h] = String(guardado || "").split("$");
  if (alg !== "scrypt" || !sal || !h) return false;
  const esperado = Buffer.from(h, "base64");
  const calc = scryptSync(clave, Buffer.from(sal, "base64"), esperado.length, { N: Number(n) || 16384, r: 8, p: 1 });
  return calc.length === esperado.length && timingSafeEqual(calc, esperado);
}
/** Contraseña temporal legible (sin caracteres que se confunden). */
export function claveTemporal(): string {
  const abc = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const b = randomBytes(12);
  return Array.from(b, (x) => abc[x % abc.length]).join("").replace(/(.{4})(?=.)/g, "$1-");
}
export const claveSegura = (c: string) => String(c || "").length >= 10 && /[a-zA-Z]/.test(c) && /\d/.test(c);

const publico = (d: any): Usuario => ({ correo: d.correo, nombre: d.nombre || "", rol: d.rol === "admin" ? "admin" : "analista", activo: d.activo !== false, debeCambiar: !!d.debeCambiar, creado: d.creado || "", creadoPor: d.creadoPor || "", ultimoIngreso: d.ultimoIngreso || undefined });

export async function obtenerUsuario(correo: string): Promise<(Usuario & { hash: string }) | null> {
  const d: any = await leerDoc(`usuarios/${idUsuario(correo)}`).catch(() => null);
  return d?.correo ? { ...publico(d), hash: String(d.hash || "") } : null;
}
/** Si la cuenta existe y está activa, y su rol. A diferencia de obtenerUsuario, una falla de lectura se lanza. */
export async function estadoUsuario(correo: string): Promise<{ activo: boolean; rol: Rol } | null> {
  const d: any = await leerDoc(`usuarios/${idUsuario(correo)}`);
  return d?.correo ? { activo: d.activo !== false, rol: d.rol === "admin" ? "admin" : "analista" } : null;
}
export async function listarUsuarios(): Promise<Usuario[]> {
  const filas = await consultar({ from: [{ collectionId: "usuarios" }], select: { fields: ["correo", "nombre", "rol", "activo", "debeCambiar", "creado", "creadoPor", "ultimoIngreso"].map((f) => ({ fieldPath: f })) }, limit: 500 });
  return filas.map((f) => publico(camposAObjeto(f.datos))).sort((a, b) => a.nombre.localeCompare(b.nombre));
}
/** Ingreso con correo y contraseña. Devuelve el usuario si es válido y está activo. */
export async function validarIngreso(correo: string, clave: string): Promise<Usuario | null> {
  const u = await obtenerUsuario(correo);
  if (!u || !u.activo || !verificar(clave, u.hash)) return null;
  await escribirDoc(`usuarios/${idUsuario(correo)}`, { ultimoIngreso: new Date().toISOString() }).catch(() => undefined);
  const { hash, ...resto } = u;
  return resto;
}
export async function crearUsuario(datos: { correo: string; nombre: string; rol: Rol }, creadoPor: string): Promise<{ usuario: Usuario; claveTemporal: string }> {
  const correo = String(datos.correo || "").trim().toLowerCase();
  if (!correoValido(correo)) throw new Error("Correo no válido.");
  if (await obtenerUsuario(correo)) throw new Error("Ya existe un usuario con ese correo.");
  const clave = claveTemporal();
  const usuario: Usuario = { correo, nombre: String(datos.nombre || "").trim().slice(0, 80), rol: datos.rol === "admin" ? "admin" : "analista", activo: true, debeCambiar: true, creado: new Date().toISOString(), creadoPor };
  await escribirDoc(`usuarios/${idUsuario(correo)}`, { ...usuario, hash: cifrar(clave) });
  return { usuario, claveTemporal: clave };
}
export async function actualizarUsuario(correo: string, cambios: { activo?: boolean; rol?: Rol; nombre?: string }): Promise<void> {
  if (!(await obtenerUsuario(correo))) throw new Error("Usuario no encontrado.");
  const c: any = {};
  if (typeof cambios.activo === "boolean") c.activo = cambios.activo;
  if (cambios.rol === "admin" || cambios.rol === "analista") c.rol = cambios.rol;
  if (typeof cambios.nombre === "string") c.nombre = cambios.nombre.trim().slice(0, 80);
  if (Object.keys(c).length) await escribirDoc(`usuarios/${idUsuario(correo)}`, c);
}
export async function restablecerClave(correo: string): Promise<string> {
  if (!(await obtenerUsuario(correo))) throw new Error("Usuario no encontrado.");
  const clave = claveTemporal();
  await escribirDoc(`usuarios/${idUsuario(correo)}`, { hash: cifrar(clave), debeCambiar: true });
  return clave;
}
export async function cambiarClave(correo: string, actual: string, nueva: string): Promise<void> {
  const u = await obtenerUsuario(correo);
  if (!u || !verificar(actual, u.hash)) throw new Error("La contraseña actual no es correcta.");
  if (!claveSegura(nueva)) throw new Error("La nueva contraseña debe tener al menos 10 caracteres, con letras y números.");
  if (actual === nueva) throw new Error("La nueva contraseña debe ser distinta de la actual.");
  await escribirDoc(`usuarios/${idUsuario(correo)}`, { hash: cifrar(nueva), debeCambiar: false });
}

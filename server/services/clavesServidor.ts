/** Claves compartidas con la extensión y con los programadores, y dirección pública de la app. */
import { createHash, timingSafeEqual } from "crypto";

const resumen = (s: string) => createHash("sha256").update(s).digest();
/** Compara dos claves sin revelar por el tiempo de respuesta en qué carácter difieren. */
export const claveIgual = (a: string, b: string): boolean => timingSafeEqual(resumen(String(a)), resumen(String(b)));

/** Revisa la clave de los envíos de la extensión. Sin clave configurada, la importación queda cerrada. */
export function revisarClaveImportacion(recibida: unknown, esperada = String(process.env.CITACIONES_IMPORT_TOKEN || "").trim()): { status: number; error: string } | null {
  if (!esperada) return { status: 503, error: "Falta CITACIONES_IMPORT_TOKEN en Vercel." };
  if (typeof recibida !== "string" || !claveIgual(recibida.trim(), esperada)) return { status: 401, error: "Token de importación inválido." };
  return null;
}

/**
 * Dirección pública de la app, a la que se envía CRON_SECRET para pedir el paso siguiente. En producción la fija
 * Vercel; nunca se toma de un documento de la base, que otros usuarios pueden modificar.
 */
export function basePublica(hostPeticion: string, env: Record<string, string | undefined> = process.env): string {
  if (env.VERCEL_ENV === "production" && env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  const host = String(hostPeticion || "").split(",")[0].trim();
  return host ? `https://${host}` : "";
}

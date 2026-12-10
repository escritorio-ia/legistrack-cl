/**
 * Conteo de lecturas y escrituras de Firestore hechas por el servidor, por ruta de la API, acumulado por día en
 * `uso_firestore/<AAAA-MM-DD>`. Sirve para saber qué gasta la cuota gratuita (50.000 lecturas al día) y para frenar
 * los trabajos de fondo antes de agotarla.
 */
import { AsyncLocalStorage } from "node:async_hooks";

export const contextoRuta = new AsyncLocalStorage<string>();
export const LIMITE_FONDO = 30000; // sobre esto, los trabajos de fondo (no los usuarios) se pausan hasta el día siguiente

const hoyChile = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); // la cuota se renueva a medianoche del Pacífico
const slug = (r: string) => (r || "otro").replace(/^\/api\//, "").replace(/\/[0-9][^/]*/g, "/x").replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "").slice(0, 60).toLowerCase() || "otro";

let pendiente = { dia: hoyChile(), lecturas: 0, escrituras: 0, rutas: {} as Record<string, number> };
let ultimoEnvio = Date.now();
let acumuladoHoy = { dia: "", lecturas: 0, leidoEn: 0 };

export function contar(lecturas: number, escrituras: number, enviar: () => Promise<void>) {
  const dia = hoyChile();
  if (pendiente.dia !== dia) pendiente = { dia, lecturas: 0, escrituras: 0, rutas: {} };
  pendiente.lecturas += lecturas; pendiente.escrituras += escrituras;
  const r = slug(contextoRuta.getStore() || "fondo");
  if (lecturas) pendiente.rutas[r] = (pendiente.rutas[r] || 0) + lecturas;
  if (pendiente.lecturas + pendiente.escrituras >= 200 || Date.now() - ultimoEnvio > 60000) { ultimoEnvio = Date.now(); enviar().catch(() => undefined); }
}

/** Toma lo acumulado y lo deja en cero (para enviarlo). */
export function tomarPendiente() {
  const p = pendiente;
  pendiente = { dia: p.dia, lecturas: 0, escrituras: 0, rutas: {} };
  return p;
}
export function devolverPendiente(p: typeof pendiente) {
  if (p.dia !== pendiente.dia) return;
  pendiente.lecturas += p.lecturas; pendiente.escrituras += p.escrituras;
  for (const [k, v] of Object.entries(p.rutas)) pendiente.rutas[k] = (pendiente.rutas[k] || 0) + v;
}
export const diaCuota = hoyChile;
export function registrarLecturasHoy(dia: string, n: number) { acumuladoHoy = { dia, lecturas: n, leidoEn: Date.now() }; }
export function lecturasHoyEnMemoria() { return acumuladoHoy.dia === hoyChile() ? acumuladoHoy : null; }
export const lecturasPendientes = () => pendiente.lecturas;

/** ¿Se pasó el límite de lecturas del día para trabajos de fondo? Lee 1 documento cada 5 minutos como máximo. */
export async function fondoSinPresupuesto(leer: (ruta: string) => Promise<any>): Promise<boolean> {
  const dia = hoyChile();
  let m = lecturasHoyEnMemoria();
  if (!m || Date.now() - m.leidoEn > 5 * 60 * 1000) {
    const d = await leer(`uso_firestore/${dia}`).catch(() => null);
    registrarLecturasHoy(dia, Number(d?.lecturas || 0));
    m = lecturasHoyEnMemoria();
  }
  return (m?.lecturas || 0) + lecturasPendientes() > LIMITE_FONDO;
}

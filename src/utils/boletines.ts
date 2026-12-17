import { parseFechaFlexible } from "./tramitacion";

/** Boletín en forma única para indexar: "16.621-13" -> "16621-13". Devuelve "" si no tiene forma de boletín. */
export function normalizarBoletin(b: string): string {
  if (/^\s*S[\s.°º-]*\d/.test(String(b || ""))) return ""; // asunto «S» del Senado: no es un proyecto de ley
  const m = String(b || "").replace(/\./g, "").match(/(\d{3,6})(?:-(\d{1,2}))?/);
  return m ? (m[2] ? `${m[1]}-${m[2].padStart(2, "0")}` : m[1]) : "";
}

/**
 * Números con forma de boletín en un texto, tal como están escritos. El Senado numera aparte sus asuntos propios
 * ("Bol.N°S 2785-05": nombramientos, permisos): tienen 4 dígitos y una "S" delante, y existe otro proyecto de ley
 * con ese mismo número, así que se separan.
 */
function numerosEnTexto(texto: string): { proyectos: string[]; asuntosS: string[] } {
  const t = String(texto || "");
  const proyectos: string[] = [], asuntosS: string[] = [];
  for (const m of t.matchAll(/\b\d{1,2}\.?\d{3}-\d{1,2}\b/g)) {
    const esS = /^\d\.?\d{3}-/.test(m[0]) && /(^|[^\p{L}])S[\s.°º-]*$/u.test(t.slice(Math.max(0, m.index! - 12), m.index));
    (esS ? asuntosS : proyectos).push(m[0]);
  }
  return { proyectos, asuntosS };
}

/** Boletines mencionados en un texto (tabla o materia de una citación), normalizados y sin repetir. */
export function boletinesEnTexto(texto: string): string[] {
  return Array.from(new Set(numerosEnTexto(texto).proyectos.map(normalizarBoletin).filter(Boolean)));
}

/** Asuntos «S» del Senado mencionados en un texto, normalizados (no son proyectos de ley). */
export function asuntosSEnTexto(texto: string): string[] {
  return Array.from(new Set(numerosEnTexto(texto).asuntosS.map(normalizarBoletin).filter(Boolean)));
}

/** Primer boletín mencionado en un texto, tal como está escrito; "" si no hay. */
export const primerBoletin = (texto?: string): string => numerosEnTexto(texto || "").proyectos[0] || "";

/** ¿El texto cita este proyecto? Compara el número completo, no un trozo. */
export function citaElBoletin(texto: string, proyectoId: string): boolean {
  const num = normalizarBoletin(proyectoId).split("-")[0];
  return !!num && boletinesEnTexto(texto).some((b) => b.split("-")[0] === num);
}

const MESES: Record<string, number> = { enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5, julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9, noviembre: 10, diciembre: 11 };
/** Fecha de la sesión para ordenar (acepta "2026-09-07", "07/09/2026" o "lunes 7 de septiembre de 2026"); 0 si no se puede leer. */
export function tiempoDeSesion(fecha?: string): number {
  const d = parseFechaFlexible(fecha);
  if (d) return d.getTime();
  const m = String(fecha || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").match(/(\d{1,2})\s+de\s+([a-z]+)\s+de\s+(\d{4})/);
  return m && m[2] in MESES ? new Date(Number(m[3]), MESES[m[2]], Number(m[1])).getTime() : 0;
}

/**
 * Boletín citado en el texto de una sesión que tiene el mismo número que el proyecto pero OTRO sufijo de comisión
 * (p. ej. la citación dice "18574-17" y el proyecto es "18.574-25"). Indica un posible error en la citación oficial:
 * la sesión puede corresponder a otro proyecto. Devuelve "" si no hay discrepancia.
 */
export function boletinDiscrepante(textoSesion: string, proyectoId: string): string {
  const proy = normalizarBoletin(proyectoId);
  const [num, suf] = proy.split("-");
  if (!num || !suf) return "";
  const mismos = boletinesEnTexto(textoSesion).filter((b) => b.split("-")[0] === num);
  if (mismos.length === 0 || mismos.includes(proy)) return "";
  return mismos[0];
}

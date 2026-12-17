import { parseFechaSesion } from "./dateUtils";

/**
 * La Cámara publica una sesión suspendida agregando la palabra al nombre de la comisión ("Cultura Suspendida").
 * Es el estado de la citación, no parte del nombre: se separa para no contarla como sesión vigente.
 */
const MARCA = /[\s\-–(]*\b(suspendid[ao]|cancelad[ao]|(?:dejada\s+)?sin\s+efecto)\b[\s.)]*$/i;

/** Citación con el nombre limpio y `suspendida: true` si lo está. Sirve también para las guardadas antes de separarlo. */
export function conSuspension<T extends { comisionNombre?: string; comision?: string; suspendida?: boolean }>(c: T): T & { suspendida?: boolean } {
  const nombre = String(c.comisionNombre || "");
  return MARCA.test(nombre) ? { ...c, comisionNombre: nombre.replace(MARCA, "").trim(), suspendida: true } : c;
}

/** Citaciones que siguen en pie. */
export const citacionesVigentes = <T extends { suspendida?: boolean }>(lista: T[]): T[] => (lista || []).map((c) => conSuspension(c as any) as T).filter((c) => !c.suspendida);

/** Fecha de una citación: la Cámara la publica como "JUEVES, 17 DE DICIEMBRE DE 2026" y el Senado como dd/mm/aaaa. */
export const fechaCitacion = (f?: string): Date | null => parseFechaSesion(String(f || "").replace(/^[^,]*,\s*/, "")) || parseFechaSesion(f);

const inicioDelDia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** Cifras del Inicio: hoy, por venir (hoy incluido; una fecha no informada no se descarta) y anteriores. Las suspendidas van aparte. */
export function resumenCitaciones(camara: any[], senado: any[], ahora: Date = new Date()) {
  const hoy = inicioDelDia(ahora);
  const dia = (c: any) => { const f = fechaCitacion(c.fecha); return f ? inicioDelDia(f) : null; };
  const enPie = (l: any[]) => citacionesVigentes<any>(l).map(dia);
  const c = enPie(camara), s = enPie(senado);
  const deHoy = (l: (number | null)[]) => l.filter((d) => d === hoy).length;
  const porVenir = (l: (number | null)[]) => l.filter((d) => d === null || d >= hoy).length;
  return {
    hoyC: deHoy(c), hoyS: deHoy(s), suspHoy: deHoy([...(camara || []), ...(senado || [])].map(dia)) - deHoy(c) - deHoy(s),
    proxC: porVenir(c), proxS: porVenir(s), anteriores: c.length + s.length - porVenir(c) - porVenir(s),
  };
}

const MARGEN_SIN_TERMINO = 4 * 60; // minutos que se esperan si la citación no informa hora de término

/** La hora de término citada ya pasó. Sirve para no destacar sesiones terminadas; no afirma que la sesión se realizó. */
export function yaTermino(c: { fecha: Date | null; hora?: string }, ahora: Date = new Date()): boolean {
  if (!c.fecha) return false;
  const dia = inicioDelDia(c.fecha), hoy = inicioDelDia(ahora);
  if (dia !== hoy) return dia < hoy;
  const [inicio, fin] = [...String(c.hora || "").matchAll(/(\d{1,2})[:.](\d{2})/g)].map((m) => Number(m[1]) * 60 + Number(m[2]));
  if (inicio === undefined) return false;
  return ahora.getHours() * 60 + ahora.getMinutes() > (fin > inicio ? fin : inicio + MARGEN_SIN_TERMINO);
}

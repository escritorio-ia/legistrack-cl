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

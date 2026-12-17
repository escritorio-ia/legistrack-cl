/**
 * Reglas para no perder lo ya guardado cuando una fuente oficial responde incompleta: lo que ahora viene vacío no
 * borra lo que antes venía con contenido. Funciones puras, sin red.
 */
const vacio = (v: any) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);

/** Solo los campos con contenido (para escribir con máscara sin vaciar los demás). */
export function soloConContenido<T extends Record<string, any>>(datos: T): Partial<T> {
  return Object.fromEntries(Object.entries(datos).filter(([, v]) => !vacio(v))) as Partial<T>;
}

/** Datos nuevos, completados con los guardados donde los nuevos vienen vacíos. Los boletines se suman. */
export function completarCon<T extends Record<string, any>>(nuevo: T, previo: Partial<T> | null | undefined): T {
  if (!previo) return nuevo;
  const r: any = { ...nuevo };
  for (const [k, v] of Object.entries(previo)) if (vacio(r[k]) && !vacio(v)) r[k] = v;
  if (Array.isArray(nuevo.boletines) && Array.isArray(previo.boletines)) r.boletines = Array.from(new Set([...nuevo.boletines, ...previo.boletines]));
  return r;
}

/** Puntos de una sesión: si ahora un punto viene sin resultado o invitados y antes los tenía, se conservan. */
export function unirPuntos(previos: any[] | undefined, nuevos: any[]): any[] {
  if (!nuevos.length) return previos || [];
  return nuevos.map((p) => completarCon(p, (previos || []).find((x) => x?.texto && x.texto === p.texto)));
}

/** Video de la sesión: con su fecha en el título y que no esté ya asignado a otra sesión. */
export function elegirVideo<T extends { id: string; title: string }>(videos: T[], conFecha: (titulo: string) => boolean, usados: Set<string>): T | null {
  return videos.find((v) => conFecha(v.title) && !usados.has(v.id)) || null;
}

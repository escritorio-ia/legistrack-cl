/**
 * Fichas oficiales de tramitación del Senado (wspublico/tramitacion.php), traídas por la extensión de Chrome
 * porque el Senado no responde a los servidores de Vercel. Se guardan en `fichas_proyecto/{boletín}` y completan
 * el estado, la etapa, la urgencia, los autores y la tramitación de los proyectos. Nada se supone: si no hay
 * ficha guardada, el proyecto sigue mostrando "No informado".
 */
import { leerDoc, escribirDoc, consultar, camposAObjeto } from "./firestoreRest";
import { proyectoDesdeXmlSenado } from "./senadoService";
import type { Proyecto } from "../../src/types";

const INDICE = "fichas_proyecto_indice/estado";
const INICIO_PERIODO = "2026-03-11";
const DIAS_VIGENCIA = 7;

/** "16.962-1" / "16962-01" → "16962-01" (formato del registro de sesiones). */
export function boletinNormal(b: string): string {
  const m = String(b || "").replace(/\./g, "").match(/(\d{3,6})\s*-\s*(\d{1,2})/);
  return m ? `${m[1]}-${m[2].padStart(2, "0")}` : "";
}

type Indice = { mapa: Record<string, string>; solicitudes: string[]; fallidos: Record<string, string>; resumen: Record<string, Record<string, string>> };
async function leerIndice(): Promise<Indice> {
  // Si la lectura falla (p. ej. cuota de Firestore agotada) se lanza el error: devolver un índice vacío haría que
  // la siguiente escritura borrara el bueno.
  const d: any = await leerDoc(INDICE);
  const json = (t: any, def: any) => { try { return t ? JSON.parse(t) : def; } catch { return def; } };
  return { mapa: json(d?.mapa, {}), solicitudes: json(d?.solicitudes, []), fallidos: json(d?.fallidos, {}), resumen: json(d?.resumen, {}) };
}
async function guardarIndice(i: Indice) {
  await escribirDoc(INDICE, { mapa: JSON.stringify(i.mapa), solicitudes: JSON.stringify(i.solicitudes.slice(0, 300)), fallidos: JSON.stringify(i.fallidos), resumen: JSON.stringify(i.resumen), actualizado: new Date().toISOString() });
}

export async function fichaGuardada(boletin: string): Promise<{ proyecto: Proyecto; actualizado: string } | null> {
  const b = boletinNormal(boletin);
  if (!b) return null;
  const d: any = await leerDoc(`fichas_proyecto/${b}`).catch(() => null);
  if (!d?.proyecto) return null;
  try { return { proyecto: JSON.parse(d.proyecto), actualizado: String(d.actualizado || "") }; } catch { return null; }
}

/** Un proyecto abierto en la app sin ficha: queda primero en la lista de la extensión. */
export async function solicitarFicha(boletin: string): Promise<void> {
  const b = boletinNormal(boletin);
  if (!b) return;
  const i = await leerIndice().catch(() => null);
  if (!i || i.solicitudes.includes(b)) return;
  const f = i.mapa[b];
  if (f && Date.now() - Date.parse(f) < 86400000) return;
  i.solicitudes.unshift(b);
  await guardarIndice(i);
}

/** Boletines a pedir: primero los solicitados desde la app, luego los tratados en comisión desde el inicio del período (más recientes primero). */
export async function boletinesPendientes(n = 60): Promise<{ boletines: string[]; conFicha: number; candidatos: number }> {
  const i = await leerIndice();
  if (!Object.keys(i.mapa).length) {
    // Índice vacío (o perdido): se rehace desde las fichas guardadas, para no volver a pedirlas todas.
    const filas = await consultar({ from: [{ collectionId: "fichas_proyecto" }], select: { fields: [{ fieldPath: "actualizado" }] }, limit: 20000 });
    for (const f of filas) { const a = String(camposAObjeto(f.datos).actualizado || ""); if (a) i.mapa[f.id] = a; }
    if (Object.keys(i.mapa).length) await guardarIndice(i);
  }
  // Mismo cálculo (y misma caché) que "última sesión": evita leer el registro completo en cada pedido.
  const ultima = await actividadReciente(true);
  const delRegistro = Array.from(ultima.entries()).sort((a, b) => b[1].localeCompare(a[1])).map(([b]) => b);
  // Una ficha que el Senado no entregó se vuelve a intentar a los 3 días (no tapa la fila).
  const vencida = (b: string, dias: number) => { const f = i.mapa[b], x = i.fallidos[b]; if (x && Date.now() - Date.parse(x) < 3 * 86400000) return false; return !f || Date.now() - Date.parse(f) > dias * 86400000; };
  const lista = Array.from(new Set([...i.solicitudes.filter((b) => vencida(b, 1)), ...delRegistro.filter((b) => vencida(b, DIAS_VIGENCIA))]));
  return { boletines: lista.slice(0, Math.max(1, Math.min(n, 150))), conFicha: Object.keys(i.mapa).length, candidatos: new Set([...i.solicitudes, ...delRegistro]).size };
}

const CAMPOS = ["titulo", "estado", "etapa", "subetapa", "urgencia", "autores", "comisionActual"] as const;
const camposResumen = (p: Proyecto) => Object.fromEntries(CAMPOS.map((k) => [k, String((p as any)[k] || "").slice(0, 160)]));
let cacheResumen: { en: number; mapa: Map<string, Record<string, string>> } | null = null;

/** Estado, etapa, urgencia, autores y comisión de todas las fichas guardadas (para el listado y sus filtros). */
export async function resumenesFichas(): Promise<Map<string, Record<string, string>>> {
  if (cacheResumen && Date.now() - cacheResumen.en < 15 * 60 * 1000) return cacheResumen.mapa;
  // Un solo documento (el índice) en vez de leer todas las fichas: cuida la cuota diaria de Firestore.
  const i = await leerIndice().catch(() => null);
  if (!i) return cacheResumen?.mapa || new Map();
  const faltan = Object.keys(i.mapa).filter((b) => !i.resumen[b]).length;
  if (faltan > 5) {
    // Fichas guardadas antes de que el índice llevara resumen: se completa una vez desde las fichas y se guarda.
    const filas = await consultar({ from: [{ collectionId: "fichas_proyecto" }], select: { fields: [...CAMPOS].map((f) => ({ fieldPath: f })) }, limit: 20000 }).catch(() => []);
    for (const f of filas) i.resumen[f.id] = Object.fromEntries(Object.entries(camposAObjeto(f.datos)).map(([k, v]) => [k, String(v || "").slice(0, 160)]));
    if (filas.length) await guardarIndice(i).catch(() => undefined);
  }
  const mapa = new Map<string, Record<string, string>>(Object.entries(i.resumen));
  cacheResumen = { en: Date.now(), mapa };
  return mapa;
}

/** Guarda la ficha que envía la extensión. Un cambio de etapa, subetapa o urgencia queda como evento para las alertas. */
export async function importarFicha(boletin: string, xml: string): Promise<{ ok: boolean; motivo?: string; cambio?: boolean }> {
  const b = boletinNormal(boletin);
  if (!b) return { ok: false, motivo: "Boletín no válido." };
  const p = proyectoDesdeXmlSenado(String(xml || ""), b.split("-")[0]);
  const fallo = async (motivo: string) => { const i = await leerIndice(); i.fallidos[b] = new Date().toISOString(); i.solicitudes = i.solicitudes.filter((x) => x !== b); await guardarIndice(i); return { ok: false, motivo }; };
  if (!p || !p.titulo) return fallo("La ficha del Senado no trae datos legibles.");
  if (boletinNormal(p.id) !== b) return fallo(`La ficha recibida es de otro boletín (${p.id}).`);
  const ahora = new Date().toISOString();
  const previa = await fichaGuardada(b);
  let cambio = false;
  if (previa) {
    const resumen = (x: Proyecto) => [x.etapa, (x as any).subetapa || "", x.urgencia].join(" · ");
    const antes = resumen(previa.proyecto), despues = resumen(p);
    if (antes !== despues) {
      cambio = true;
      const fA = faseOficial(previa.proyecto.etapa, (previa.proyecto as any).subetapa), fD = faseOficial(p.etapa, (p as any).subetapa);
      const urgencia = previa.proyecto.urgencia !== p.urgencia ? p.urgencia : "";
      await escribirDoc(`eventos_proyectos/ficha_${b}_${ahora.slice(0, 10)}`, { boletin: b, comisionId: "", comision: "la tramitación oficial", tipo: "tramite", antes, despues, fase: fA !== fD ? fD : "", urgencia, fecha: ahora }).catch(() => undefined);
    }
  }
  await escribirDoc(`fichas_proyecto/${b}`, { proyecto: JSON.stringify(p), actualizado: ahora, ...camposResumen(p) });
  cacheResumen = null;
  const i = await leerIndice();
  i.mapa[b] = ahora;
  i.resumen[b] = camposResumen(p);
  i.solicitudes = i.solicitudes.filter((x) => x !== b);
  delete i.fallidos[b];
  await guardarIndice(i);
  return { ok: true, cambio };
}

let cacheActividad: { en: number; mapa: Map<string, string>; conFuturas: Map<string, string> } | null = null;
/** Última sesión de comisión ya realizada (registro oficial) por boletín, desde el inicio del período.
 *  Con `conFuturas` incluye también las citadas a futuro. Se guarda 30 minutos para no gastar lecturas. */
export async function actividadReciente(conFuturas = false): Promise<Map<string, string>> {
  if (cacheActividad && Date.now() - cacheActividad.en < 30 * 60 * 1000) return conFuturas ? cacheActividad.conFuturas : cacheActividad.mapa;
  // Resultado guardado (1 lectura) si tiene menos de 6 horas; recalcularlo lee todo el registro del período.
  const guardado: any = await leerDoc("registro_indice/actividad_boletines").catch(() => null);
  if (guardado?.generado && Date.now() - Date.parse(guardado.generado) < 6 * 3600 * 1000) {
    try {
      const mapaG = new Map<string, string>(Object.entries(JSON.parse(guardado.mapa || "{}")));
      const todasG = new Map<string, string>(Object.entries(JSON.parse(guardado.todas || "{}")));
      cacheActividad = { en: Date.now(), mapa: mapaG, conFuturas: todasG };
      return conFuturas ? todasG : mapaG;
    } catch { /* se recalcula */ }
  }
  const d = new Date(); const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const filas = await consultar({
    from: [{ collectionId: "registro_sesiones" }],
    select: { fields: [{ fieldPath: "boletines" }, { fieldPath: "fecha" }] },
    where: { fieldFilter: { field: { fieldPath: "fecha" }, op: "GREATER_THAN_OR_EQUAL", value: { stringValue: INICIO_PERIODO } } },
    limit: 6000,
  }).catch(() => null);
  if (!filas) { if (cacheActividad) return conFuturas ? cacheActividad.conFuturas : cacheActividad.mapa; throw new Error("No se pudo leer el registro de sesiones."); }
  const mapa = new Map<string, string>(), todas = new Map<string, string>();
  for (const f of filas) {
    const x: any = camposAObjeto(f.datos);
    const fecha = String(x.fecha || "");
    if (!fecha) continue;
    for (const b0 of Array.isArray(x.boletines) ? x.boletines : []) {
      const b = boletinNormal(b0);
      if (!b) continue;
      if (fecha > (todas.get(b) || "")) todas.set(b, fecha);
      if (fecha <= hoy && fecha > (mapa.get(b) || "")) mapa.set(b, fecha);
    }
  }
  cacheActividad = { en: Date.now(), mapa, conFuturas: todas };
  await escribirDoc("registro_indice/actividad_boletines", { generado: new Date().toISOString(), mapa: JSON.stringify(Object.fromEntries(mapa)), todas: JSON.stringify(Object.fromEntries(todas)) }).catch(() => undefined);
  return conFuturas ? todas : mapa;
}

/** Fase oficial a partir de la etapa y subetapa de la ficha del Senado (texto oficial, sin suponer). */
export const FASES_OFICIALES = ["Primer informe de comisión", "Segundo informe de comisión", "Discusión en Sala", "Comisión Mixta", "Trámite final (veto, TC, promulgación)", "Terminado"] as const;
export function faseOficial(etapa?: string, subetapa?: string): string {
  const e = String(etapa || "").toLowerCase(), s = String(subetapa || "").toLowerCase();
  if (!e && !s || /^no informad/.test(e) && !s) return "";
  if (/terminad|archiv|retirad|rechazad|publicad/.test(e)) return "Terminado";
  if (/mixta/.test(`${e} ${s}`)) return "Comisión Mixta";
  if (/tribunal constitucional|veto|observaciones|promulgaci|aprobaci[oó]n presidencial|oficio de ley/.test(`${e} ${s}`)) return "Trámite final (veto, TC, promulgación)";
  if (/segundo informe/.test(s)) return "Segundo informe de comisión";
  if (/primer informe|informe de comisi/.test(s)) return "Primer informe de comisión";
  if (/sala|discusi[oó]n (general|particular)|cuenta/.test(s)) return "Discusión en Sala";
  return "";
}

/**
 * Recorrido de un proyecto a partir de su ficha oficial (trámites con fecha y etapa, votaciones) y del registro de
 * sesiones de comisión. Todo se calcula sobre datos oficiales; lo que falta queda en null ("No informado").
 */
export interface TramoRecorrido { nombre: string; desde: number; hasta: number; dias: number; estado: "listo" | "rechazo" | "en_curso"; resultado: string; comisiones: string[]; voto?: { si: number; no: number; abst: number; fecha: string } }
export interface Hito { t: number; fecha: string; texto: string }
export interface Recorrido {
  inicio: number; fin: number; enCurso: boolean; diasTotal: number;
  tramos: TramoRecorrido[]; hitos: Hito[]; sesiones: number[];
  silencios: { desde: number; hasta: number; dias: number; donde: string }[];
  urgencias: { desde: number; hasta: number }[]; mensajesUrgencia: number; urgenciaActual: string;
}
const DIA = 86400000;
export const aTiempo = (f?: string | null): number | null => {
  const s = String(f || "").trim();
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); if (m) return Date.UTC(+m[3], +m[2] - 1, +m[1]);
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return null;
};
export const fechaCorta = (t: number) => { const d = new Date(t); return `${String(d.getUTCDate()).padStart(2, "0")}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${d.getUTCFullYear()}`; };
const hoyUTC = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
const limpiar = (s: string) => String(s || "").replace(/\s+\./g, ".").replace(/\s+/g, " ").trim();

export function construirRecorrido(proyecto: any, sesionesComision: string[] = [], votosExtra: any[] = []): Recorrido | null {
  const hitos: Hito[] = (proyecto?.timeline || []).map((x: any) => ({ t: aTiempo(x.fecha), fecha: x.fecha, texto: limpiar(x.descripcion || x.titulo), etapa: limpiar(x.titulo) }))
    .filter((x: any) => x.t != null).sort((a: any, b: any) => a.t - b.t);
  const ingreso = aTiempo(proyecto?.fechaIngreso) ?? (hitos[0]?.t ?? null);
  if (ingreso == null) return null;
  const terminado = /publicad|terminad|archiv|retirad|rechazad/i.test(`${proyecto?.estado || ""} ${proyecto?.etapa || ""}`);
  const ultimo = hitos.length ? hitos[hitos.length - 1].t : ingreso;
  const fin = terminado ? ultimo : Math.max(hoyUTC(), ultimo);
  const sesiones = sesionesComision.map(aTiempo).filter((t): t is number => t != null && t >= ingreso).sort((a, b) => a - b);

  // Tramos: la etapa oficial de cada trámite, en el orden en que aparece.
  const porEtapa = new Map<string, Hito[]>();
  for (const h of hitos as any[]) { const e = h.etapa || "Trámite"; if (!porEtapa.has(e)) porEtapa.set(e, []); porEtapa.get(e)!.push(h); }
  const etapas = Array.from(porEtapa.keys());
  const etapaActual = String(proyecto?.etapa || "").toLowerCase();
  // Votaciones con conteo: las de la ficha del Senado y las de los datos abiertos de la Cámara.
  const votos = [...(proyecto?.votaciones || []), ...votosExtra.map((v: any) => ({ fecha: v.fecha, si: v.si, no: v.no, abstencios: v.abstencion ?? v.abstenciones ?? v.abst ?? 0 }))]
    .map((v: any) => ({ ...v, t: aTiempo(v.fecha) })).filter((v: any) => v.t != null && v.conteoInformado !== false && (v.si || v.no));
  const tramos: TramoRecorrido[] = etapas.map((e, k) => {
    const hs = porEtapa.get(e)!;
    const desde = k === 0 ? Math.min(ingreso, hs[0].t) : hs[0].t;
    const ultimoTramo = k === etapas.length - 1;
    const esActual = ultimoTramo && !terminado && (etapaActual.includes(e.toLowerCase().slice(0, 14)) || !etapaActual || /no informad/.test(etapaActual));
    // Un trámite terminado dura hasta su último hito (el traslado a la otra cámara no se le suma).
    const hasta = esActual ? fin : hs[hs.length - 1].t;
    const textos = hs.map((h) => h.texto).join(" | ");
    const rechazo = /rechaz/i.test(textos) && !/aprob/i.test(textos.split("|").slice(-3).join(" "));
    const aprob = hs.slice().reverse().find((h) => /aprobad[oa]/i.test(h.texto)) || hs.slice().reverse().find((h) => /despach|oficio de ley/i.test(h.texto));
    const comisiones = Array.from(new Set(hs.flatMap((h) => Array.from(h.texto.matchAll(/(?:pasa a|a la) Comisi[oó]n de ([^.,;|(]+?)(?=[.,;|(]| y a la| y a | queda|$)/gi)).map((m) => m[1].trim()))));
    const v = votos.filter((x: any) => x.t >= desde && x.t <= hasta).sort((a: any, b: any) => b.t - a.t)[0];
    return {
      nombre: e, desde, hasta, dias: Math.max(0, Math.round((hasta - desde) / DIA)),
      estado: esActual ? "en_curso" : rechazo ? "rechazo" : "listo",
      resultado: esActual ? (proyecto?.subetapa ? `En ${proyecto.subetapa}` : "En curso") : rechazo ? "Rechazo (ver hitos)" : aprob ? aprob.texto.slice(0, 140) : "Terminado (sin detalle en la ficha)",
      comisiones, voto: v ? { si: +v.si || 0, no: +v.no || 0, abst: +(v.abstencios ?? v.abstenciones ?? 0) || 0, fecha: v.fecha } : undefined,
    };
  });

  // Urgencias: "hace presente" abre (o renueva), "retira" sin "hace presente" cierra.
  const urgencias: { desde: number; hasta: number }[] = [];
  let abierta: number | null = null, mensajesUrgencia = 0, urgenciaActual = "";
  for (const h of hitos) {
    if (!/urgencia/i.test(h.texto)) continue;
    const presente = /hace presente la urgencia/i.test(h.texto), retira = /retira/i.test(h.texto);
    if (presente) { mensajesUrgencia++; urgenciaActual = (h.texto.match(/urgencia\s+(Discusi[oó]n inmediata|Suma|Simple)/i) || [])[1] || urgenciaActual; if (abierta == null) abierta = h.t; }
    else if (retira && abierta != null) { urgencias.push({ desde: abierta, hasta: h.t }); abierta = null; urgenciaActual = ""; }
  }
  if (abierta != null) urgencias.push({ desde: abierta, hasta: fin });

  // Tramos sin movimiento: sin hitos de urgencia ni de trámite, ni sesiones de comisión (más de 120 días).
  const actividad = Array.from(new Set([...hitos.filter((h) => !/urgencia/i.test(h.texto)).map((h) => h.t), ...sesiones, ingreso])).sort((a, b) => a - b);
  if (!terminado) actividad.push(fin);
  const silencios: Recorrido["silencios"] = [];
  for (let i = 0; i < actividad.length - 1; i++) {
    const dias = Math.round((actividad[i + 1] - actividad[i]) / DIA);
    if (dias < 120) continue;
    const previo = hitos.filter((h) => h.t <= actividad[i]).reverse().find((h) => /Comisi[oó]n de/i.test(h.texto));
    const com = previo ? (previo.texto.match(/Comisi[oó]n de ([^.,;(]+)/i) || [])[1] : "";
    silencios.push({ desde: actividad[i], hasta: actividad[i + 1], dias, donde: com ? `en la Comisión de ${com.trim()}` : "" });
  }
  return { inicio: ingreso, fin, enCurso: !terminado, diasTotal: Math.round((fin - ingreso) / DIA), tramos, hitos, sesiones, silencios, urgencias, mensajesUrgencia, urgenciaActual };
}

export function duracionLarga(dias: number): string {
  const a = Math.floor(dias / 365), m = Math.floor((dias % 365) / 30.4);
  if (a && m) return `${a} año${a > 1 ? "s" : ""} y ${m} mes${m > 1 ? "es" : ""}`;
  if (a) return `${a} año${a > 1 ? "s" : ""}`;
  if (m) return `${m} mes${m > 1 ? "es" : ""}`;
  return `${dias} días`;
}

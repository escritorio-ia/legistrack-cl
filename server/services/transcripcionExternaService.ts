/**
 * Transcripciones externas en Google Drive (carpeta compartida, formato acordado):
 *   Corporación / Comisión / Fecha (AAAA-MM-DD) / Video / Duración / "Tipo: transcripción literal"
 *   [HH:MM:SS] Nombre: texto
 * Se leen desde Drive, se asocian a la sesión del registro oficial (cámara, comisión y fecha) y se redacta el
 * informe de sesión con OpenAI, con la misma validación que las transcripciones propias. Quedan marcadas como
 * "transcripción externa": no se presentan como revisadas.
 */
import { leerDoc, escribirDoc, consultar } from "./firestoreRest";
import { combinarSesion, unirSesionesLeidas, type SesionRegistrada } from "./registroSesionesService";

export const CARPETA_DRIVE = process.env.DRIVE_TRANSCRIPCIONES_ID || "1nkJzqZaod8qE8Xi_PiDNEzmJbY5jQ09p";
const ESTADO = "registro_indice/drive_externo";
const UA = { "User-Agent": "Mozilla/5.0 (compatible; LegislacionPP/1.0)" };

export interface DocDrive { id: string; titulo: string; carpeta: string; modificado: string }
export interface EstadoDoc { estado: "listo" | "sin_sesion" | "error" | "formato"; detalle?: string; videoId?: string; sesionId?: string; fecha?: string; comision?: string; camara?: string; intervenciones?: number; en: string }
/** Informes redactados antes de la corrección de minutos (sin conteo de intervenciones): se rehacen. */
export const debeRehacerse = (e?: EstadoDoc) => !!e && e.estado === "listo" && e.intervenciones == null;

/** Lista los documentos de la carpeta y sus subcarpetas (vista pública de Drive). */
export async function listarDrive(raiz = CARPETA_DRIVE): Promise<DocDrive[]> {
  const out: DocDrive[] = [];
  const cola: [string, string][] = [[raiz, ""]];
  for (let n = 0; cola.length && n < 60; n++) {
    const [id, ruta] = cola.shift()!;
    const r = await fetch(`https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(id)}`, { headers: UA, signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`Drive respondió HTTP ${r.status} al listar la carpeta.`);
    const h = await r.text();
    const re = /<div class="flip-entry" id="entry-([^"]+)"[\s\S]*?<a href="([^"]*)"[\s\S]*?<div class="flip-entry-title">([^<]*)<\/div>[\s\S]*?<div class="flip-entry-last-modified"><div>([^<]*)</g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(h))) {
      const [, eid, href, titulo, mod] = m;
      if (/folders/.test(href)) cola.push([eid, ruta ? `${ruta}/${titulo}` : titulo]);
      else if (/document/.test(href)) out.push({ id: eid, titulo: titulo.trim(), carpeta: ruta, modificado: mod.trim() });
    }
  }
  return out;
}

const aSeg = (hms: string) => { const [h, m, s] = hms.split(":").map(Number); return h * 3600 + m * 60 + s; };
export function parsearTranscripcion(txt: string) {
  const lineas = String(txt || "").replace(/^﻿/, "").split(/\r?\n/);
  const cab: Record<string, string> = {};
  const segmentos: { segundos: number; orador: string; texto: string }[] = [];
  for (const l0 of lineas) {
    const l = l0.trim();
    if (!l) continue;
    const s = l.match(/^\[(\d{1,2}:\d{2}:\d{2})(?:\s*-\s*\d{1,2}:\d{2}:\d{2})?\]\s*([^:]{1,90}):\s*(.*)$/);
    if (s) { segmentos.push({ segundos: aSeg(s[1]), orador: s[2].trim(), texto: s[3].trim() }); continue; }
    const c = !segmentos.length && l.match(/^(Corporaci[oó]n|Comisi[oó]n|Fecha|Video|Enlace|Duraci[oó]n|Tipo):\s*(.+)$/i);
    if (c) { cab[c[1].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")] = c[2].trim(); continue; }
    if (segmentos.length) segmentos[segmentos.length - 1].texto += ` ${l}`; // párrafo que siguió en otra línea
  }
  const fecha = (cab.fecha || "").match(/\d{4}-\d{2}-\d{2}/)?.[0] || "";
  const url = cab.video || cab.enlace || "";
  const videoId = url.match(/(?:v=|youtu\.be\/|\/live\/)([\w-]{11})/)?.[1] || "";
  const camara = /senado/i.test(cab.corporacion || "") ? "Senado" : /c[aá]mara|diputad/i.test(cab.corporacion || "") ? "Cámara" : "";
  return { comision: cab.comision || "", fecha, camara, videoId, url, literal: /literal/i.test(cab.tipo || ""), segmentos };
}

const norm = (x: string) => String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\b(comision|especial|de|del|la|las|los|el|y|e|pm|am)\b/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
async function sesionDelRegistro(camara: string, comision: string, fecha: string): Promise<SesionRegistrada | null> {
  const filas = await consultar({ from: [{ collectionId: "registro_sesiones" }], where: { fieldFilter: { field: { fieldPath: "fecha" }, op: "EQUAL", value: { stringValue: fecha } } }, limit: 300 });
  const ses = unirSesionesLeidas(filas.map((f) => combinarSesion(f.id, f.datos))).filter((x) => !camara || x.camara === camara);
  const q = norm(comision).split(" ").filter((w) => w.length > 3);
  const puntaje = (x: SesionRegistrada) => { const n = norm(x.comisionNombre); return q.filter((w) => n.includes(w)).length / Math.max(1, q.length); };
  const mejor = ses.map((x) => ({ x, p: puntaje(x) })).filter((y) => y.p >= 0.6).sort((a, b) => b.p - a.p);
  return mejor.length && (mejor.length === 1 || mejor[0].p > mejor[1].p) ? mejor[0].x : null;
}

export async function leerEstado(): Promise<Record<string, EstadoDoc>> {
  const d: any = await leerDoc(ESTADO);
  try { return JSON.parse(d?.docs || "{}"); } catch { return {}; }
}
async function guardarEstado(id: string, e: EstadoDoc) {
  const todos = await leerEstado();
  todos[id] = e;
  await escribirDoc(ESTADO, { docs: JSON.stringify(todos), actualizado: new Date().toISOString() });
}

/** Procesa un documento: lo lee, lo asocia a la sesión, guarda la transcripción y redacta el informe con OpenAI. */
export async function procesarDocumento(doc: DocDrive): Promise<EstadoDoc> {
  const en = new Date().toISOString();
  const r = await fetch(`https://docs.google.com/document/d/${encodeURIComponent(doc.id)}/export?format=txt`, { headers: UA, signal: AbortSignal.timeout(30000) });
  if (!r.ok) { const e: EstadoDoc = { estado: "error", detalle: `Drive respondió HTTP ${r.status}`, en }; await guardarEstado(doc.id, e); return e; }
  const t = parsearTranscripcion(await r.text());
  if (!t.fecha || !t.comision || t.segmentos.length < 5) {
    const e: EstadoDoc = { estado: "formato", detalle: "No sigue el formato acordado (encabezado con Comisión y Fecha, y líneas [HH:MM:SS] Nombre: texto).", en };
    await guardarEstado(doc.id, e); return e;
  }
  const ses = await sesionDelRegistro(t.camara, t.comision, t.fecha);
  if (!ses) { const e: EstadoDoc = { estado: "sin_sesion", detalle: `No hay una sesión de "${t.comision}" el ${t.fecha} en el registro oficial.`, fecha: t.fecha, comision: t.comision, camara: t.camara, en }; await guardarEstado(doc.id, e); return e; }
  const videoId = t.videoId || `drive-${doc.id.slice(0, 20)}`;
  const tabla = (ses.puntos || []).map((p: any) => String(p.texto || "")).filter(Boolean);
  const boletines = Array.from(new Set([...(ses.boletines || [])]));
  const base = { videoId, comision: ses.comisionNombre, comisionId: ses.comisionId || "", fecha: ses.fecha, tabla, boletines, fuente: "externa", fuenteDetalle: "Transcripción externa (Google Drive), no revisada", docDrive: `https://docs.google.com/document/d/${doc.id}`, updatedAt: en };
  await escribirDoc(`analisis_videos_sesion/${videoId}__t`, { ...base, tipo: "transcripcion", completo: true, partes: [{ parte: 0, disponible: true, segmentos: t.segmentos }] });
  const { generarInformeSesionSoloOpenAI } = await import("./informeSesionService");
  const inf = await generarInformeSesionSoloOpenAI({ segmentos: t.segmentos, tabla, boletines, comision: ses.comisionNombre, fecha: ses.fecha, camara: ses.camara, hora: ses.hora, parcial: false });
  if (inf.disponible === false) {
    const e: EstadoDoc = { estado: "error", detalle: `Transcripción guardada, pero el informe no se pudo redactar: ${(inf as any).motivo}`, videoId, sesionId: ses.id, fecha: ses.fecha, comision: ses.comisionNombre, camara: ses.camara, en };
    await guardarEstado(doc.id, e); return e;
  }
  await escribirDoc(`analisis_videos_sesion/${videoId}__i`, { ...base, tipo: "informe", informe: { ...(inf as any).informe, fuenteTranscripcion: "externa" } });
  // La sesión queda como lista en la cola: la transcripción automática no la vuelve a tomar.
  await escribirDoc(`cola_transcripcion/${ses.id}`, { id: ses.id, estado: "informe_listo", camara: ses.camara, comision: ses.comisionNombre, comisionId: ses.comisionId || "", fecha: ses.fecha, videoId, boletines, tabla, fuente: "externa", intentos: 0, error: "", actualizado: en });
  const pend = await leerDoc("cola_transcripcion/_historial_pendiente").catch(() => null);
  await escribirDoc("cola_transcripcion/_historial_pendiente", { boletines: Array.from(new Set([...(pend?.boletines || []), ...boletines])) }).catch(() => undefined);
  const e: EstadoDoc = { estado: "listo", intervenciones: ((inf as any).informe?.puntos || []).reduce((n: number, p: any) => n + (p.intervenciones?.length || 0), 0), videoId, sesionId: ses.id, fecha: ses.fecha, comision: ses.comisionNombre, camara: ses.camara, en };
  await guardarEstado(doc.id, e);
  return e;
}

/** Siguiente documento sin procesar (o con error de hace más de 1 hora) y lo procesa. */
export async function procesarSiguiente(rehacer?: string): Promise<{ hecho?: DocDrive & { resultado: EstadoDoc }; quedan: number; total: number }> {
  const [docs, estado] = await Promise.all([listarDrive(), leerEstado()]);
  if (rehacer) {
    const doc = docs.find((d) => d.id === rehacer);
    if (!doc) throw new Error("Ese documento no está en la carpeta de Drive.");
    const resultado = await procesarDocumento(doc);
    return { hecho: { ...doc, resultado }, quedan: docs.filter((d) => !estado[d.id]).length, total: docs.length };
  }
  const pendientes = docs.filter((d) => { const e = estado[d.id]; return !e || debeRehacerse(e) || (e.estado === "error" && Date.now() - Date.parse(e.en) > 3600_000); })
    .sort((a, b) => b.titulo.localeCompare(a.titulo)); // más recientes primero (el título empieza con la fecha)
  if (!pendientes.length) return { quedan: 0, total: docs.length };
  const doc = pendientes[0];
  const resultado = await procesarDocumento(doc);
  return { hecho: { ...doc, resultado }, quedan: pendientes.length - 1, total: docs.length };
}

import React, { useState, useEffect, useRef, useMemo } from "react";
import { arrayUnion } from "firebase/firestore";
import {
  Quote,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  Tv,
  Search,
  AlertTriangle,
  Loader2,
  RefreshCw,
  X,
  Users,
  Gavel,
  Pencil
} from "lucide-react";
import { getAnalisisVideoFromFirestore, saveAnalisisVideoToFirestore, getTranscripcionVideoFromFirestore, saveTranscripcionVideoToFirestore, getInformeSesion, saveInformeSesion, boletinesEnTexto, normalizarBoletin } from "../services/firebaseService";
import { type InformeSesion, informeSesionATexto, normalizarInforme } from "../utils/informeSesion";
import InformeSesionHoja from "./InformeSesionHoja";

export interface TranscriptSnippet {
  seconds: number;
  timeFormatted: string;
  text: string;
}

export interface YouTubeTranscriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoTitle: string;
  videoUrl: string;
  videoId?: string;
  comisionNombre: string;
  sesionFecha: string;
  /** Hora y cámara de la sesión: distinguen comisiones del mismo nombre y dos sesiones del mismo día. */
  sesionHora?: string | null;
  camara?: "Cámara" | "Senado";
  materia?: string;
  /** Tabla oficial de la citación (puntos a tratar). De ella salen los boletines con que se ordena la sesión. */
  tabla?: string[];
  /** Boletines adicionales conocidos (p. ej. el del proyecto desde el que se abrió el video). */
  boletines?: string[];
  /** Sesión del Senado: permite leer la tabla oficial (puntos con su boletín) del registro de senado.cl. */
  senado?: { comisionId: string; sesionId: string };
  /** Pestaña con que se abre la ventana. */
  vistaInicial?: "cedula" | "informe" | "transcripcion";
  /** Cédula oficial de la sesión (citación, tabla, asistencia, cuenta, acta): solo lectura. */
  cedula?: React.ReactNode;
  /** Notas del analista (lo que antes iba en Bitácora y "Editar Acta"). */
  notas?: NotasAnalista;
  onGuardarNotas?: (n: NotasAnalista) => Promise<void> | void;
}
export interface NotasAnalista { texto: string; acuerdos: string; invitados: string }

interface SegmentoT { segundos: number; orador: string; texto: string }
interface ParteTranscripcion { disponible: boolean; motivo?: string; parte: number; desde: number; hasta: number | null; segmentos?: SegmentoT[]; aviso?: string }

/** Texto plano de la transcripción (para copiar). */
export function transcripcionATexto(partes: ParteTranscripcion[]): string {
  return partes.filter(p => p.disponible).flatMap(p => p.segmentos || []).map(g => `[${formatoMinuto(g.segundos)}] ${g.orador || "Orador no identificado"}: ${g.texto}`).join("\n");
}

interface Intervencion { segundos: number; orador: string; cargo: string; resumen: string; cita?: string }
interface ParteAnalisis {
  disponible: boolean;
  motivo?: string;
  parte: number;
  desde: number;
  hasta: number | null;
  resumen?: string;
  temas?: string[];
  intervenciones?: Intervencion[];
  acuerdos?: string[];
  votaciones?: string[];
  modelo?: string;
}

export function formatoMinuto(seg: number): string {
  const s = Math.max(0, Math.round(seg));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${m}:${String(r).padStart(2, "0")}`;
}

/** Texto plano del análisis (para informes y para copiar). */
export function analisisATexto(partes: ParteAnalisis[]): string {
  return partes.filter(p => p.disponible).map(p => {
    const lineas = [
      p.resumen ? `Resumen (${formatoMinuto(p.desde)}${p.hasta ? `–${formatoMinuto(p.hasta)}` : ""}): ${p.resumen}` : "",
      ...(p.intervenciones || []).map(i => `[${formatoMinuto(i.segundos)}] ${i.orador}${i.cargo ? ` (${i.cargo})` : ""}: ${i.resumen}${i.cita ? ` «${i.cita}»` : ""}`),
      ...(p.acuerdos || []).map(a => `Acuerdo: ${a}`),
      ...(p.votaciones || []).map(v => `Votación: ${v}`)
    ];
    return lineas.filter(Boolean).join("\n");
  }).join("\n\n");
}

/**
 * Devuelve el análisis (texto) del video de una sesión. Si ya está guardado en Firestore lo usa;
 * si no, lo genera con Gemini por tramos de 30 min, lo guarda y lo devuelve. Si no se pudo analizar
 * nada, devuelve "" (el informe se redactará solo con el acta oficial, sin inventar).
 */
export async function obtenerAnalisisVideo(
  id: string,
  meta: { titulo?: string; comision?: string; fecha?: string; materia?: string },
  onProgreso?: (msg: string) => void
): Promise<string> {
  if (!id) return "";
  try {
    const guardado = await getAnalisisVideoFromFirestore(id);
    if (Array.isArray(guardado?.partes) && guardado.partes.some((p: ParteAnalisis) => p.disponible) && guardado.completo) {
      return analisisATexto(guardado.partes);
    }
  } catch { /* se analiza de nuevo */ }

  const det: any = await fetch(`/api/videos/${id}/detalle`).then(r => r.json()).catch(() => null);
  // Sin duración no se sabe cuántas partes tiene el video: no se analiza solo el comienzo como si fuera todo.
  if (!det?.segundos || !det.partes) return "";
  const total = det.partes;
  const duracion = det?.segundos || null;
  const acumuladas: ParteAnalisis[] = [];
  for (let parte = 0; parte < total; parte++) {
    onProgreso?.(total > 1 ? `Analizando el video con IA: parte ${parte + 1} de ${total}…` : "Analizando el video con IA…");
    const qs = new URLSearchParams({
      parte: String(parte),
      ...(duracion ? { duracion: String(duracion) } : {}),
      comision: meta.comision || "", fecha: meta.fecha || "", materia: meta.materia || ""
    });
    let r: ParteAnalisis;
    try { r = await fetch(`/api/videos/${id}/analisis?${qs}`).then(x => x.json()); }
    catch { r = { disponible: false, parte, desde: parte * 1800, hasta: null }; }
    if (!r.disponible) break;
    acumuladas.push(r);
  }
  if (acumuladas.length === 0) return "";
  saveAnalisisVideoToFirestore(id, {
    partes: acumuladas, completo: acumuladas.length >= total,
    titulo: meta.titulo, comision: meta.comision, fecha: meta.fecha, duracion
  }).catch(() => {});
  return analisisATexto(acumuladas);
}

export default function YouTubeTranscriptModal({
  isOpen,
  onClose,
  videoTitle,
  videoUrl,
  videoId,
  comisionNombre,
  sesionFecha,
  sesionHora,
  camara,
  materia,
  tabla,
  boletines,
  senado,
  vistaInicial = "informe",
  cedula,
  notas,
  onGuardarNotas
}: YouTubeTranscriptModalProps) {
  const cancelado = useRef(false);

  // Tabla oficial del Senado (puntos con boletín), si la sesión es del Senado y su detalle está sincronizado.
  const [tablaSenado, setTablaSenado] = useState<string[] | null>(null);
  useEffect(() => {
    setTablaSenado(null);
    if (!isOpen || !senado?.comisionId || !senado?.sesionId) return;
    let vigente = true;
    fetch(`/api/senado/sesion/${encodeURIComponent(senado.comisionId)}/${encodeURIComponent(senado.sesionId)}/resumen`)
      .then(r => r.json())
      .then(d => {
        if (!vigente || !d?.disponible || !Array.isArray(d.puntos) || d.puntos.length === 0) return;
        setTablaSenado(d.puntos.map((p: any) => `${p.boletin ? `Boletín ${p.boletin}: ` : ""}${p.tema}`));
      })
      .catch(() => { /* se usa la tabla recibida */ });
    return () => { vigente = false; };
  }, [isOpen, senado?.comisionId, senado?.sesionId]);
  // Relación sesión -> tabla -> boletines: los boletines se toman de la tabla oficial (y de la materia citada).
  const puntosTabla = useMemo(() => (tablaSenado || tabla || []).map(t => String(t || "").trim()).filter(Boolean), [tablaSenado, tabla]);
  const boletinesSesion = useMemo(
    () => Array.from(new Set([...(boletines || []).map(normalizarBoletin), ...boletinesEnTexto(`${puntosTabla.join(" ")} ${materia || ""}`)].filter(Boolean))),
    [boletines, puntosTabla, materia]
  );
  const indice = useMemo(() => ({ boletines: boletinesSesion, ...(puntosTabla.length ? { tabla: puntosTabla } : {}) }), [boletinesSesion, puntosTabla]);

  const [vista, setVista] = useState<"cedula" | "informe" | "transcripcion">(vistaInicial);
  // Notas del analista y edición del informe (lo editado se marca y el original generado se conserva).
  const [notasLocal, setNotasLocal] = useState<NotasAnalista>(notas || { texto: "", acuerdos: "", invitados: "" });
  const [editandoNotas, setEditandoNotas] = useState(false);
  const [guardandoNotas, setGuardandoNotas] = useState(false);
  const [textoEditado, setTextoEditado] = useState<string | null>(null);
  const [edicionMeta, setEdicionMeta] = useState<{ editadoEn?: string; editadoPor?: string } | null>(null);
  const [editandoInforme, setEditandoInforme] = useState(false);
  const [borrador, setBorrador] = useState("");
  const [verOriginal, setVerOriginal] = useState(false);
  useEffect(() => { setNotasLocal(notas || { texto: "", acuerdos: "", invitados: "" }); }, [notas?.texto, notas?.acuerdos, notas?.invitados]);
  const [partesT, setPartesT] = useState<ParteTranscripcion[]>([]);
  const [totalPartesT, setTotalPartesT] = useState<number | null>(null);
  const [estadoT, setEstadoT] = useState<"cargando" | "sin" | "transcribiendo" | "listo" | "error">("cargando");
  const [mensajeT, setMensajeT] = useState("");
  const [informe, setInforme] = useState<InformeSesion | null>(null);
  const [estadoI, setEstadoI] = useState<"sin" | "generando" | "listo" | "error">("sin");
  const [mensajeI, setMensajeI] = useState("");
  const [avisoGuardado, setAvisoGuardado] = useState("");
  // Avance del informe: Gemini no informa progreso, así que se estima por el tiempo transcurrido frente al
  // tiempo esperado según el largo de la transcripción. Nunca pasa de 95 % hasta que llega la respuesta.
  const [avanceI, setAvanceI] = useState<{ inicio: number; esperado: number } | null>(null);
  const [, setTic] = useState(0);
  useEffect(() => {
    if (!avanceI) return;
    const t = setInterval(() => setTic(x => x + 1), 1000);
    return () => clearInterval(t);
  }, [avanceI]);
  const [duracion, setDuracion] = useState<number | null>(null);
  const [inicio, setInicio] = useState(0);
  const [filtro, setFiltro] = useState("");
  const [copiado, setCopiado] = useState<string | null>(null);

  const id = videoId || (videoUrl.match(/(?:v=|\/embed\/|youtu\.be\/|\/live\/)([\w-]{11})/) || [])[1] || "";

  // Clave con que se guarda el informe: el video si lo hay; si no, la sesión (informe desde el acta oficial).
  const claveInforme = id || (comisionNombre && sesionFecha ? `acta-${comisionNombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80)}-${sesionFecha.replace(/[^0-9a-z-]/gi, "-")}` : "");
  // Sin video: solo se busca el informe guardado (hecho desde el acta).
  useEffect(() => {
    if (!isOpen || id || !claveInforme) return;
    let vigente = true;
    getInformeSesion(claveInforme).then((g) => {
      if (!vigente) return;
      setEstadoT("sin");
      setTextoEditado(g?.textoEditado || null);
      setEdicionMeta(g?.textoEditado ? { editadoEn: g.editadoEn, editadoPor: g.editadoPor } : null);
      if (g?.notasAnalista && !(notas?.texto || notas?.acuerdos || notas?.invitados)) setNotasLocal(g.notasAnalista);
      if (g?.informe) { setInforme(normalizarInforme(g.informe)); setEstadoI("listo"); } else { setInforme(null); setEstadoI("sin"); }
    });
    return () => { vigente = false; };
  }, [isOpen, id, claveInforme]);

  // Transcripción e informe guardados, y duración del video.
  useEffect(() => {
    if (!isOpen || !id) return;
    cancelado.current = false;
    setEstadoT("cargando");
    (async () => {
      const [det, guardadoT, guardadoI] = await Promise.all([
        fetch(`/api/videos/${id}/detalle`).then(r => r.json()).catch(() => null),
        getTranscripcionVideoFromFirestore(id),
        getInformeSesion(id)
      ]);
      if (cancelado.current) return;
      if (det?.segundos) setDuracion(det.segundos);
      const previasT: ParteTranscripcion[] = Array.isArray(guardadoT?.partes) ? guardadoT.partes : [];
      setTotalPartesT(guardadoT?.completo ? previasT.length : det?.segundos ? det.partesTranscripcion ?? null : null);
      setPartesT(previasT);
      setEstadoT(previasT.some(p => p.disponible) ? "listo" : "sin");
      setMensajeT(previasT.length && !guardadoT?.completo ? "La transcripción guardada está incompleta; puede continuarla." : "");
      setTextoEditado(guardadoI?.textoEditado || null);
      setEdicionMeta(guardadoI?.textoEditado ? { editadoEn: guardadoI.editadoEn, editadoPor: guardadoI.editadoPor } : null);
      if (guardadoI?.notasAnalista && !(notas?.texto || notas?.acuerdos || notas?.invitados)) setNotasLocal(guardadoI.notasAnalista);
      if (guardadoI?.informe) { setInforme(normalizarInforme(guardadoI.informe)); setEstadoI("listo"); }
      else { setInforme(null); setEstadoI("sin"); }
    })();
    return () => { cancelado.current = true; };
  }, [isOpen, id]);

  const hayTranscripcion = partesT.some(p => p.disponible);
  const claveIndice = `${indice.boletines.join(",")}|${puntosTabla.length}`;
  useEffect(() => {
    if (!isOpen || !id || indice.boletines.length === 0 || !hayTranscripcion) return;
    saveTranscripcionVideoToFirestore(id, { ...indice, boletines: arrayUnion(...indice.boletines) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, id, claveIndice, hayTranscripcion]);

  const metaGuardado = () => ({ titulo: videoTitle, comision: comisionNombre, fecha: sesionFecha, ...(sesionHora ? { hora: sesionHora } : {}), ...(camara ? { camara } : {}), duracion, ...indice, ...(indice.boletines.length ? { boletines: arrayUnion(...indice.boletines) } : {}) });

  // Paso 1: transcripción automática por tramos de 10 minutos (se guarda a medida que avanza).
  const transcribir = async (): Promise<{ partes: ParteTranscripcion[]; completa: boolean } | null> => {
    if (!id) return null;
    setEstadoT("transcribiendo");
    // Sin la duración no se sabe cuántos tramos hay: se pregunta de nuevo y, si no se obtiene, no se transcribe a medias.
    let total = totalPartesT, segundos = duracion;
    if (!total) {
      const det = await fetch(`/api/videos/${id}/detalle`).then(r => r.json()).catch(() => null);
      if (det?.segundos && det.partesTranscripcion) { total = det.partesTranscripcion; segundos = det.segundos; setTotalPartesT(total); setDuracion(segundos); }
    }
    if (!total) {
      setEstadoT(partesT.some(p => p.disponible) ? "listo" : "error");
      setMensajeT("No se pudo obtener la duración del video, así que no se sabe cuántos tramos transcribir. Intente de nuevo en unos minutos.");
      return null;
    }
    const acumuladas: ParteTranscripcion[] = partesT.filter(p => p.disponible);
    // Además de los boletines de la tabla, se guardan los que se mencionan en lo dicho: así la transcripción
    // aparece en todo proyecto del que se habló en la sesión.
    const guardar = (completo: boolean) => {
      const mencionados = boletinesEnTexto(acumuladas.flatMap(p => p.segmentos || []).map(g => g.texto).join(" "));
      const todos = Array.from(new Set([...indice.boletines, ...mencionados]));
      return saveTranscripcionVideoToFirestore(id, { partes: acumuladas, completo, ...metaGuardado(), ...(todos.length ? { boletines: arrayUnion(...todos) } : {}) });
    };
    for (let parte = 0; parte < total; parte++) {
      if (cancelado.current) return null;
      if (acumuladas.some(p => p.parte === parte)) continue;
      setMensajeT(`Transcribiendo tramo ${parte + 1} de ${total} (10 minutos de video cada uno)…`);
      const qs = new URLSearchParams({ modo: "transcripcion", parte: String(parte), ...(segundos ? { duracion: String(segundos) } : {}), comision: comisionNombre || "", fecha: sesionFecha || "", materia: materia || "" });
      let r: ParteTranscripcion;
      try { r = await fetch(`/api/videos/${id}/analisis?${qs}`).then(x => x.json()); }
      catch { r = { disponible: false, motivo: "No se pudo conectar con el servidor.", parte, desde: parte * 600, hasta: null }; }
      if (cancelado.current) return null;
      if (!r.disponible) {
        setMensajeT(r.motivo || "No se pudo transcribir este tramo.");
        setEstadoT(acumuladas.length ? "listo" : "error");
        setPartesT([...acumuladas]);
        if (acumuladas.length) guardar(false);
        return { partes: acumuladas, completa: false };
      }
      acumuladas.push(r);
      acumuladas.sort((a, b) => a.parte - b.parte);
      setPartesT([...acumuladas]);
      if (acumuladas.length % 3 === 0) guardar(false);
    }
    setEstadoT("listo");
    setMensajeT((await guardar(true)) ? "" : "La transcripción está en pantalla, pero no se pudo guardar. No cierre esta ventana sin copiarla.");
    return { partes: acumuladas, completa: true };
  };

  // Paso 2: informe redactado solo con la transcripción (el servidor descarta lo que no puede ubicar en ella).
  const generarInforme = async (partes: ParteTranscripcion[], completa: boolean) => {
    const segs = partes.filter(p => p.disponible).flatMap(p => p.segmentos || []);
    if (segs.length === 0) { setEstadoI("error"); setMensajeI("No hay transcripción con texto para redactar el informe."); return; }
    setEstadoI("generando");
    setMensajeI("Redactando el informe a partir de la transcripción…"); setAvisoGuardado("");
    const caracteres = segs.reduce((n, g) => n + String(g.texto || "").length, 0);
    setAvanceI({ inicio: Date.now(), esperado: Math.min(200, Math.max(35, 25 + caracteres / 2500)) * 1000 });
    try {
      const r = await fetch("/api/sesion/informe", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ segmentos: segs, tabla: puntosTabla, boletines: boletinesSesion, comision: comisionNombre, fecha: sesionFecha, hora: sesionHora || undefined, camara, parcial: !completa })
      }).then(x => x.json());
      if (cancelado.current) return;
      if (!r?.disponible) { setEstadoI("error"); setMensajeI(r?.motivo || "No se pudo generar el informe."); return; }
      setInforme(normalizarInforme(r.informe)); setEstadoI("listo"); setMensajeI("");
      if (!(await saveInformeSesion(id, { informe: r.informe, ...metaGuardado() }))) setAvisoGuardado("El informe está en pantalla, pero no se pudo guardar. Cópielo antes de cerrar esta ventana.");
    } catch {
      if (!cancelado.current) { setEstadoI("error"); setMensajeI("No se pudo conectar con el servidor."); }
    } finally {
      setAvanceI(null);
    }
  };

  const transcripcionIncompleta = partesT.filter(p => p.disponible).length < (totalPartesT ?? Infinity);
  // Informe desde el acta oficial (sin transcripción): mismo formato, sin minutos, verificado contra el acta.
  const [mensajeActa, setMensajeActa] = useState("");
  const crearInformeActa = async () => {
    setEstadoI("generando"); setMensajeActa(""); setMensajeI("");
    setAvanceI({ inicio: Date.now(), esperado: 60_000 });
    try {
      const r = await fetch("/api/sesion/informe-acta", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ comision: comisionNombre, fecha: sesionFecha, hora: sesionHora || undefined, camara, tabla: puntosTabla, boletines: indice.boletines }) }).then(x => x.json());
      if (!r?.disponible) { setEstadoI(informe ? "listo" : "error"); setMensajeActa(r?.motivo || "No se pudo generar el informe desde el acta."); return; }
      setInforme(normalizarInforme(r.informe)); setEstadoI("listo");
      if (!(await saveInformeSesion(claveInforme, { informe: r.informe, ...metaGuardado() }))) setMensajeActa("El informe está en pantalla, pero no se pudo guardar.");
    } catch { setEstadoI(informe ? "listo" : "error"); setMensajeActa("No fue posible consultar el servidor."); }
    finally { setAvanceI(null); }
  };

  const crearInforme = async () => {
    if (!transcripcionIncompleta) return generarInforme(partesT, true);
    const r = await transcribir();
    if (r && r.partes.length) await generarInforme(r.partes, r.completa);
  };

  const segmentos = useMemo(() => {
    const todos = partesT.filter(p => p.disponible).flatMap(p => p.segmentos || []);
    const f = filtro.trim().toLowerCase();
    return f ? todos.filter(g => `${g.orador} ${g.texto}`.toLowerCase().includes(f)) : todos;
  }, [partesT, filtro]);

  // Quiénes hablaron: desde la transcripción (primer minuto y número de intervenciones).
  const oradores = useMemo(() => {
    const m = new Map<string, { orador: string; primera: number; veces: number }>();
    for (const g of partesT.filter(p => p.disponible).flatMap(p => p.segmentos || [])) {
      const n = String(g.orador || "").trim();
      if (!n || /no identificad/i.test(n)) continue;
      const k = n.toLowerCase();
      const e = m.get(k);
      if (e) e.veces++; else m.set(k, { orador: n, primera: g.segundos, veces: 1 });
    }
    return Array.from(m.values()).sort((a, b) => a.primera - b.primera);
  }, [partesT]);

  const copiarTexto = (clave: string, texto: string) => {
    navigator.clipboard.writeText(texto).catch(() => {});
    setCopiado(clave);
    setTimeout(() => setCopiado(null), 2000);
  };
  const Minuto = ({ s }: { s: number }) => (
    <button onClick={() => setInicio(s)} className="font-mono text-[11px] font-bold text-rose-300 hover:text-rose-200 cursor-pointer shrink-0" title="Ir a este minuto del video">{formatoMinuto(s)}</button>
  );
  const ocupado = estadoT === "transcribiendo" || estadoI === "generando";
  const pctT = Math.round((partesT.filter(p => p.disponible).length / Math.max(1, totalPartesT || 1)) * 100);
  const pctI = avanceI ? Math.min(95, Math.round(95 * (1 - Math.exp(-2.2 * (Date.now() - avanceI.inicio) / avanceI.esperado)))) : 0;
  const Barra = ({ pct, color }: { pct: number; color: string }) => (
    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1"><div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} /></div>
  );

  const textoGenerado = informe ? informeSesionATexto(informe, { comision: comisionNombre, fecha: sesionFecha, videoId: id }) : "";
  const notasTexto = [
    notasLocal.texto.trim() && notasLocal.texto.trim(),
    notasLocal.acuerdos.trim() && `Acuerdos anotados por el analista:\n${notasLocal.acuerdos.trim()}`,
    notasLocal.invitados.trim() && `Invitados / expositores anotados: ${notasLocal.invitados.trim()}`,
  ].filter(Boolean).join("\n\n");
  const informeParaCopiar = () => [textoEditado || textoGenerado, notasTexto && `\nNOTAS DEL ANALISTA\n${notasTexto}`].filter(Boolean).join("\n");
  const guardarNotas = async () => {
    setGuardandoNotas(true);
    try {
      await onGuardarNotas?.(notasLocal);
      if (claveInforme && !(await saveInformeSesion(claveInforme, { notasAnalista: notasLocal, comision: comisionNombre, fecha: sesionFecha }))) throw new Error("No se pudieron guardar las notas. Siguen en pantalla: intente de nuevo.");
      setEditandoNotas(false);
    } catch (e: any) { alert(e?.message || "No se pudieron guardar las notas."); }
    finally { setGuardandoNotas(false); }
  };
  const quienEdita = async () => { try { const a = await fetch("/api/auth/estado").then(r => r.json()); return a?.usuario || "analista"; } catch { return "analista"; } };
  const guardarEdicion = async () => {
    const meta = { editadoEn: new Date().toISOString(), editadoPor: await quienEdita() };
    if (!(await saveInformeSesion(claveInforme, { textoEditado: borrador, ...meta }))) { alert("No se pudo guardar la edición. El texto sigue en pantalla: intente de nuevo."); return; }
    setTextoEditado(borrador); setEdicionMeta(meta); setEditandoInforme(false); setVerOriginal(false);
  };
  const descartarEdicion = async () => {
    if (!(await saveInformeSesion(claveInforme, { textoEditado: "", editadoEn: "", editadoPor: "" }))) { alert("No se pudo descartar la edición: intente de nuevo."); return; }
    setTextoEditado(null); setEdicionMeta(null); setVerOriginal(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-3 sm:p-5 backdrop-blur-md font-sans">
      <div className="bg-slate-900 border border-slate-700 text-white rounded-3xl w-full max-w-6xl shadow-2xl flex flex-col overflow-hidden max-h-[94vh]">
        <div className="px-6 py-4 border-b border-slate-700 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center shrink-0"><Tv className="w-5 h-5" /></div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/40 px-2 py-0.5 rounded">Sesión · cédula · informe · transcripción</span>
                <span className="text-[11px] text-slate-400 font-mono font-bold">{sesionFecha}</span>
                {duracion && <span className="text-[11px] text-slate-400 font-mono">Duración {formatoMinuto(duracion)}</span>}
              </div>
              <h2 className="text-base font-extrabold text-white mt-0.5 truncate">{videoTitle || `Sesión - ${comisionNombre}`}</h2>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
          {/* Video, tabla y oradores */}
          <div className="lg:col-span-5 bg-slate-950 p-5 flex flex-col gap-4 border-b lg:border-b-0 lg:border-r border-slate-800 overflow-y-auto">
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-black">
              {id ? (
                <iframe key={inicio} src={`https://www.youtube-nocookie.com/embed/${id}?start=${inicio}${inicio ? "&autoplay=1" : ""}`} title="Sesión oficial" className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-semibold">Video no identificado en el canal oficial</div>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4" id="tabla-sesion">
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-2">Tabla de la sesión</p>
              {puntosTabla.length > 0 ? (
                <ol className="list-decimal ml-4 space-y-1.5 text-xs text-slate-200">{puntosTabla.map((t, i) => <li key={i} className="leading-relaxed">{t}</li>)}</ol>
              ) : <p className="text-xs text-slate-500 italic">Tabla no informada para esta sesión.</p>}
              <p className="text-[11px] text-slate-400 mt-2"><span className="font-bold text-slate-300">Boletines: </span>{boletinesSesion.length ? boletinesSesion.join(", ") : "ninguno identificado"}</p>
              <p className="text-[10px] text-slate-500 mt-1">La transcripción y el informe quedan guardados bajo estos boletines.</p>
            </div>

            {oradores.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Quiénes hablaron (transcripción)</p>
                <ul className="space-y-1.5">
                  {oradores.map(e => (
                    <li key={e.orador} className="text-xs flex items-start gap-2"><Minuto s={e.primera} /><span><span className="font-bold text-white">{e.orador}</span><span className="text-slate-400"> · {e.veces} {e.veces === 1 ? "intervención" : "intervenciones"}</span></span></li>
                  ))}
                </ul>
              </div>
            )}

            {id && (
              <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2.5 rounded-xl">
                <ExternalLink className="w-4 h-4" /> Abrir en YouTube (canal oficial)
              </a>
            )}
          </div>

          {/* Informe y transcripción */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden">
            <div className="px-4 pt-3 flex items-center gap-1.5" role="tablist">
              {((cedula ? ["cedula", "informe", "transcripcion"] : ["informe", "transcripcion"]) as ("cedula" | "informe" | "transcripcion")[]).map(v => (
                <button key={v} role="tab" aria-selected={vista === v} onClick={() => setVista(v)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer ${vista === v ? "bg-rose-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
                  {v === "cedula" ? "Cédula oficial" : v === "informe" ? `Informe${informe ? " ✓" : ""}${textoEditado ? " · editado" : ""}` : `Transcripción${hayTranscripcion ? (transcripcionIncompleta ? " (parcial)" : " ✓") : ""}`}
                </button>
              ))}
              <div className="ml-auto flex gap-1.5">
                {vista === "informe" && informe && !editandoInforme && (
                  <button onClick={() => { setBorrador(textoEditado || textoGenerado); setEditandoInforme(true); }} className="text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer">
                    <Pencil className="w-3.5 h-3.5" /> Editar
                  </button>
                )}
                {vista === "informe" && informe && (
                  <button onClick={() => copiarTexto("i", informeParaCopiar())} className="text-xs font-bold bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer">
                    {copiado === "i" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Copiar informe
                  </button>
                )}
                {vista === "transcripcion" && hayTranscripcion && (
                  <button onClick={() => copiarTexto("t", `${transcripcionATexto(partesT)}\n\n(Transcripción automática, no oficial. ${comisionNombre}, ${sesionFecha}. Video: https://www.youtube.com/watch?v=${id})`)} className="text-xs font-bold bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer">
                    {copiado === "t" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Copiar transcripción
                  </button>
                )}
              </div>
            </div>

            {vista !== "cedula" && avisoGuardado && (
              <p role="alert" className="mx-4 mt-4 text-xs text-amber-300 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {avisoGuardado}</p>
            )}

            {/* Estado del proceso: un solo botón para transcribir y redactar el informe */}
            {vista !== "cedula" && (estadoT !== "cargando") && (!informe || ocupado) && (
              <div className="m-4 bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                <ol className="text-xs space-y-1.5">
                  <li className="flex items-center gap-2">
                    {estadoT === "transcribiendo" ? <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-300" /> : hayTranscripcion && !transcripcionIncompleta ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <span className="w-3.5 text-center text-slate-500">1</span>}
                    <span className="flex-1"><b>Transcripción</b> del video oficial: {partesT.filter(p => p.disponible).length} de {totalPartesT || "?"} tramos de 10 min{totalPartesT ? <b className="text-rose-300"> · {pctT} %</b> : null}
                      {estadoT === "transcribiendo" && totalPartesT ? <Barra pct={pctT} color="bg-rose-500" /> : null}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    {estadoI === "generando" ? <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-300" /> : informe ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <span className="w-3.5 text-center text-slate-500">2</span>}
                    <span className="flex-1"><b>Informe</b> redactado solo con la transcripción, ordenado por la tabla y con el minuto de cada dato.
                      {estadoI === "generando" && <><b className="text-rose-300"> · {pctI} % (aprox.)</b><Barra pct={pctI} color="bg-blue-500" /></>}
                    </span>
                  </li>
                </ol>
                {mensajeActa && <p className="text-xs text-amber-300 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {mensajeActa}</p>}
                {(mensajeT || mensajeI) && <p className="text-xs text-amber-300 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {estadoI === "generando" || estadoI === "error" ? mensajeI : mensajeT}</p>}
                {!ocupado && (
                  <div className="flex flex-wrap gap-2">
                    <button onClick={crearInforme} disabled={!id} className="bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer">
                      <Sparkles className="w-3.5 h-3.5" /> {transcripcionIncompleta ? (hayTranscripcion ? "Continuar transcripción y generar informe" : "Transcribir y generar informe") : "Generar informe"}
                    </button>
                    {hayTranscripcion && transcripcionIncompleta && (
                      <button onClick={() => generarInforme(partesT, false)} className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3 py-2 rounded-xl cursor-pointer">Informe con lo transcrito hasta ahora</button>
                    )}
                    <button onClick={crearInformeActa} className="bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer" title="Sin transcribir el video: usa el acta oficial de la sesión (Cámara), si ya está guardada">
                      <Sparkles className="w-3.5 h-3.5" /> Generar desde el acta oficial
                    </button>
                  </div>
                )}
                <p className="text-[10px] text-slate-500">Se guarda para todos los usuarios y queda ligado a los boletines de la tabla.</p>
              </div>
            )}
            {estadoT === "cargando" && id && <div className="m-4 flex items-center gap-2 text-slate-400 text-sm"><Loader2 className="w-4 h-4 animate-spin" /> Buscando transcripción e informe guardados…</div>}

            {vista === "cedula" && (
              <div className="flex-1 overflow-y-auto px-4 pb-4 pt-3 space-y-3 bg-white text-slate-800" id="panel-cedula">
                <p className="text-[11px] text-slate-500">Datos oficiales de la sesión (citación, tabla, asistencia, cuenta y acta). Solo lectura: no se editan.</p>
                {cedula}
              </div>
            )}

            {vista === "informe" && (
              <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3" id="panel-informe">
                {!informe && estadoT !== "cargando" && !ocupado && (
                  <p className="text-xs text-slate-500">{id ? "Esta sesión aún no tiene informe." : "Sin video identificado en el canal oficial. Puede generar el informe desde el acta oficial (botón de arriba) y dejar sus notas abajo."}</p>
                )}

                {informe && editandoInforme && (
                  <div className="bg-white text-slate-900 rounded-2xl p-4 space-y-2">
                    <p className="text-xs font-bold text-amber-700 flex items-center gap-1.5"><Pencil className="w-3.5 h-3.5" /> Editando el informe. El original generado se conserva y se podrá volver a ver.</p>
                    <textarea value={borrador} onChange={e => setBorrador(e.target.value)} className="w-full min-h-[420px] text-xs leading-relaxed font-mono border border-slate-300 rounded-xl p-3 outline-none focus:border-amber-500" />
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditandoInforme(false)} className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 cursor-pointer">Cancelar</button>
                      <button onClick={guardarEdicion} className="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer">Guardar edición</button>
                    </div>
                  </div>
                )}

                {informe && !editandoInforme && textoEditado && !verOriginal && (
                  <div className="bg-white text-slate-900 rounded-2xl p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300 rounded px-2 py-0.5">Editado por el analista{edicionMeta?.editadoPor ? ` (${edicionMeta.editadoPor})` : ""}{edicionMeta?.editadoEn ? ` · ${new Date(edicionMeta.editadoEn).toLocaleString("es-CL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : ""}</span>
                      <div className="flex gap-3 text-[11px] font-bold">
                        <button onClick={() => setVerOriginal(true)} className="text-blue-700 hover:underline cursor-pointer">Ver original generado</button>
                        <button onClick={descartarEdicion} className="text-red-700 hover:underline cursor-pointer">Descartar edición</button>
                      </div>
                    </div>
                    <div className="text-xs leading-relaxed whitespace-pre-wrap">{textoEditado}</div>
                  </div>
                )}

                {informe && !editandoInforme && (!textoEditado || verOriginal) && (
                  <>
                    {textoEditado && (
                      <div className="flex items-center justify-between text-[11px] bg-slate-800 rounded-lg px-3 py-1.5">
                        <span className="text-slate-300">Viendo el <b>original generado</b>. Existe una versión editada por el analista.</span>
                        <button onClick={() => setVerOriginal(false)} className="font-bold text-amber-300 hover:underline cursor-pointer">Ver versión editada</button>
                      </div>
                    )}
                    <InformeSesionHoja informe={informe} comision={comisionNombre} fecha={sesionFecha} videoId={id} duracion={duracion}
                      tramos={{ hechos: partesT.filter(p => p.disponible).length, total: totalPartesT }} onMinuto={setInicio} />
                  </>
                )}

                {/* Notas del analista: lo que antes iba en Bitácora y "Editar Acta", ahora dentro del informe */}
                <div className="bg-white text-slate-900 rounded-2xl p-4 space-y-2 border-l-4 border-amber-400">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-black uppercase tracking-wide text-slate-700">Notas del analista</p>
                    {!editandoNotas && <button onClick={() => setEditandoNotas(true)} className="text-[11px] font-bold text-amber-700 hover:underline flex items-center gap-1 cursor-pointer"><Pencil className="w-3 h-3" /> {notasTexto ? "Editar notas" : "Agregar notas"}</button>}
                  </div>
                  {editandoNotas ? (
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold text-slate-600">Resumen u observaciones
                        <textarea value={notasLocal.texto} onChange={e => setNotasLocal({ ...notasLocal, texto: e.target.value })} className="mt-1 w-full min-h-[110px] text-xs border border-slate-300 rounded-lg p-2 font-normal outline-none focus:border-amber-500" />
                      </label>
                      <label className="block text-[11px] font-bold text-slate-600">Acuerdos (uno por línea)
                        <textarea value={notasLocal.acuerdos} onChange={e => setNotasLocal({ ...notasLocal, acuerdos: e.target.value })} className="mt-1 w-full min-h-[70px] text-xs border border-slate-300 rounded-lg p-2 font-normal outline-none focus:border-amber-500" />
                      </label>
                      <label className="block text-[11px] font-bold text-slate-600">Invitados / expositores
                        <input value={notasLocal.invitados} onChange={e => setNotasLocal({ ...notasLocal, invitados: e.target.value })} className="mt-1 w-full text-xs border border-slate-300 rounded-lg p-2 font-normal outline-none focus:border-amber-500" />
                      </label>
                      <div className="flex justify-end gap-2">
                        <button onClick={() => { setNotasLocal(notas || { texto: "", acuerdos: "", invitados: "" }); setEditandoNotas(false); }} className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 cursor-pointer">Cancelar</button>
                        <button onClick={guardarNotas} disabled={guardandoNotas} className="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer disabled:opacity-50">{guardandoNotas ? "Guardando…" : "Guardar notas"}</button>
                      </div>
                    </div>
                  ) : notasTexto ? (
                    <div className="text-xs leading-relaxed whitespace-pre-wrap text-slate-800">{notasTexto}</div>
                  ) : <p className="text-xs text-slate-400 italic">Sin notas del analista.</p>}
                  <p className="text-[10px] text-slate-400">Escritas por el analista; no son parte del contenido generado ni de los documentos oficiales.</p>
                </div>

                {informe && !ocupado && !editandoInforme && (
                  <div className="flex justify-end">
                    <button onClick={informe.fuenteInforme === "acta" ? crearInformeActa : crearInforme} className="text-[11px] font-bold text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer"><RefreshCw className="w-3 h-3" /> Regenerar informe{informe.fuenteInforme === "acta" ? " desde el acta" : ""}</button>
                  </div>
                )}
              </div>
            )}

            {vista === "transcripcion" && (
              <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3" id="panel-transcripcion">
                {hayTranscripcion && (
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input value={filtro} onChange={e => setFiltro(e.target.value)} placeholder="Buscar orador o palabra…" className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-rose-500" />
                  </div>
                )}
                {segmentos.map((g, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs">
                    <span className="pt-0.5"><Minuto s={g.segundos} /></span>
                    <p className="text-slate-200 leading-relaxed"><span className="font-bold text-white">{g.orador || "Orador no identificado"}: </span>{g.texto}</p>
                  </div>
                ))}
                {hayTranscripcion && <p className="text-[10px] text-slate-500 leading-relaxed pt-2">Transcripción automática generada por IA a partir del video oficial. No es la versión taquigráfica oficial y puede contener errores: verifique en el video.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

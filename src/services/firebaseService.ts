import { normalizarBoletin } from "../utils/boletines";
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getFirestore,
  initializeFirestore,
  runTransaction,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  deleteDoc
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

// Exact Firebase Web Config for project legistrack-d75bc
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAZvd-S6AmPpV05UYEkRRULgDezD7mAkaE",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "legistrack-d75bc.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "legistrack-d75bc",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "legistrack-d75bc.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "830548763203",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:830548763203:web:f0d583c52d97e3248b6af6"
};

export const isFirebaseConfigured = true;

let app: any = null;
let db: any = null;
let storage: any = null;

try {
  if (typeof window !== "undefined") {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    // Los campos sin valor se omiten; si no, Firestore rechaza el documento completo.
    try { db = initializeFirestore(app, { ignoreUndefinedProperties: true }); } catch { db = getFirestore(app); }
    storage = getStorage(app);
  }
} catch (err) {
  console.warn("Firebase initialization warning (falling back gracefully):", err);
}

export { db, app, storage };

/**
 * Entra a Firestore con el pase temporal que entrega el servidor tras el ingreso a la app (reglas cerradas:
 * sin este pase el navegador no puede leer ni escribir). Si el servidor aún no tiene la cuenta de servicio,
 * no hace nada y la app sigue como antes.
 */
export async function conectarFirebase(): Promise<boolean> {
  if (!app) return false;
  try {
    const { getAuth, signInWithCustomToken } = await import("firebase/auth");
    const auth = getAuth(app);
    await auth.authStateReady();
    const r = await fetch("/api/firebase/token", { credentials: "same-origin" });
    if (r.status === 401) { await auth.signOut(); return false; }
    const d = await r.json().catch(() => null);
    if (!d?.disponible || !d.token) return !!auth.currentUser;
    // El navegador recuerda la sesión anterior de Firestore: solo se reutiliza si es de la misma cuenta.
    const uid = JSON.parse(atob(String(d.token).split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).uid;
    if (auth.currentUser?.uid === uid) return true;
    if (auth.currentUser) await auth.signOut();
    await signInWithCustomToken(auth, d.token);
    return true;
  } catch (err) {
    console.warn("No se pudo conectar a Firestore con el pase de la app:", err);
    return false;
  }
}
export async function desconectarFirebase(): Promise<void> {
  if (!app) return;
  try { const { getAuth, signOut } = await import("firebase/auth"); await signOut(getAuth(app)); } catch { /* sin sesión */ }
}

// Firestore Collections definition
export const COLLECTIONS = {
  INFORMES_COMISION: "informes_comisiones",
  SESIONES_COMPLETADAS: "sesiones_completadas",
  CITACIONES_CUSTOM: "citaciones_custom",
  ALERTAS_LEGISLATIVAS: "alertas_legislativas",
  NOTAS_COLABORATIVAS: "notas_colaborativas",
  HISTORIAL_PROYECTOS: "historial_proyectos",
  DERECHO_COMPARADO_INFORMES: "derecho_comparado_informes",
  DATASETS_ESTADISTICOS: "datasets_estadisticos",
  TOPICOS_ALERTAS: "topicos_alertas",
  ANALISIS_VIDEOS: "analisis_videos_sesion"
};

export interface NotaColaborativa {
  id: string;
  targetId: string; // comisionId or boletinId
  targetType: "comision" | "proyecto";
  autor: string;
  autorRol?: string;
  contenido: string;
  categoria: "Estrategia" | "Observación Jurídica" | "Alerta Política" | "Minuta";
  createdAt: string;
}

/**
 * Guarda o actualiza una nota colaborativa en Firestore
 */
export async function saveNotaColaborativaToFirestore(nota: NotaColaborativa): Promise<boolean> {
  if (!db) return false;
  try {
    const docRef = doc(db, COLLECTIONS.NOTAS_COLABORATIVAS, nota.id);
    await setDoc(docRef, nota, { merge: true });
    return true;
  } catch (err) {
    console.warn("Error saving collaborative note to Firestore:", err);
    return false;
  }
}

/**
 * Obtiene las notas colaborativas para una comisión o boletín
 */
export async function getNotasColaborativasFromFirestore(targetId: string): Promise<NotaColaborativa[]> {
  if (!db || !targetId) return [];
  try {
    const colRef = collection(db, COLLECTIONS.NOTAS_COLABORATIVAS);
    const q = query(colRef, where("targetId", "==", targetId));
    const snap = await getDocs(q);
    const notas: NotaColaborativa[] = [];
    snap.forEach((d) => notas.push(d.data() as NotaColaborativa));
    return notas.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (err) {
    console.warn(`Error fetching notes for ${targetId} from Firestore:`, err);
    return [];
  }
}

/**
 * Guarda o actualiza un informe de comisión en Firestore
 */
export async function saveInformeToFirestore(reportData: {
  id: string;
  sesionId: string;
  fecha: string;
  comision: string;
  boletinId?: string;
  videoUrl?: string;
  videoTitle?: string;
  reportContent: string[];
  createdAt: string;
  updatedAt?: string;
  revisadoVideo?: boolean;
  conAnalisisVideo?: boolean;
  editado?: boolean;
}): Promise<boolean> {
  if (!db) return false;
  try {
    const docId = `rep_${reportData.sesionId}`;
    const docRef = doc(db, COLLECTIONS.INFORMES_COMISION, docId);
    await setDoc(docRef, {
      ...JSON.parse(JSON.stringify(reportData)),
      updatedAt: new Date().toISOString()
    }, { merge: true });
    console.log(`[Firebase Cloud] Report saved successfully: ${docId}`);
    return true;
  } catch (err) {
    console.error("Error saving report to Firestore:", err);
    return false;
  }
}

/**
 * Obtiene un informe de comisión por ID de sesión desde Firestore
 */
export async function getInformeFromFirestore(sesionId: string): Promise<any | null> {
  if (!db) return null;
  try {
    const docId = `rep_${sesionId}`;
    const docRef = doc(db, COLLECTIONS.INFORMES_COMISION, docId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (err) {
    console.warn("Error fetching report from Firestore:", err);
    return null;
  }
}

/**
 * Obtiene todos los informes guardados para un Boletín específico desde Firestore
 */
export async function getInformesByBoletinFromFirestore(boletinId: string): Promise<any[]> {
  if (!db || !boletinId) return [];
  try {
    const colRef = collection(db, COLLECTIONS.INFORMES_COMISION);
    const q = query(colRef, where("boletinId", "==", boletinId));
    const snap = await getDocs(q);
    const reports: any[] = [];
    snap.forEach((d) => reports.push(d.data()));
    return reports;
  } catch (err) {
    console.warn(`Error fetching reports for boletin ${boletinId} from Firestore:`, err);
    return [];
  }
}

/**
 * Guarda una sesión completada/editada en Firestore
 */
export async function saveSesionCompletadaToFirestore(comisionId: string, sesionData: any): Promise<boolean> {
  if (!db) return false;
  try {
    const docId = `${comisionId}_${sesionData.id}`;
    const docRef = doc(db, COLLECTIONS.SESIONES_COMPLETADAS, docId);
    await setDoc(docRef, {
      comisionId,
      ...sesionData,
      savedAt: new Date().toISOString()
    }, { merge: true });
    console.log(`[Firebase Cloud] Session saved successfully: ${docId}`);
    return true;
  } catch (err) {
    console.error("Error saving completed session to Firestore:", err);
    return false;
  }
}

/**
 * Carga todas las sesiones concluidas registradas para una comisión
 */
export async function getSesionesCompletadasFromFirestore(comisionId: string): Promise<any[]> {
  if (!db || !comisionId) return [];
  try {
    const colRef = collection(db, COLLECTIONS.SESIONES_COMPLETADAS);
    const q = query(colRef, where("comisionId", "==", comisionId));
    const snap = await getDocs(q);
    const sesiones: any[] = [];
    snap.forEach((d) => sesiones.push(d.data()));
    return sesiones;
  } catch (err) {
    console.warn(`Error fetching completed sessions for ${comisionId} from Firestore:`, err);
    return [];
  }
}

export interface SesionVinculadaProyecto {
  sesionId: string;
  fecha: string;
  comisionId: string;
  comisionNombre: string;
  expositores?: string;
  temasVistos?: string;
  duracionReal?: string; // largo real del video de YouTube, p. ej. "1:46:36"
  videoUrl?: string;
  videoId?: string;
  acuerdos?: string[];
  hora?: string;
  lugar?: string;
  camara?: string;
  /** De dónde salió el registro (p. ej. "Citación oficial, senado.cl"). */
  fuente?: string;
}

/**
 * Vincula una sesión (con su duración real, expositores y temas ya curados) al
 * historial de tramitación de un proyecto de ley, indexado por boletín. Se
 * llama automáticamente cada vez que se genera un informe o se encuentra la
 * transmisión de una sesión — no requiere trabajo manual. Hace merge por
 * sesionId para no duplicar si la misma sesión se vuelve a indexar.
 */
/**
 * Clave única por boletín ("18.478-13", "18478-13" y "Boletín N° 18478-13" → "18478-13"),
 * para que todas las sesiones de un mismo proyecto queden en el mismo registro.
 */
export function claveBoletin(boletinId: string): string {
  const m = String(boletinId || "").replace(/\./g, "").match(/(\d{3,6})(?:\s*-\s*(\d{1,2}))?/);
  if (!m) return String(boletinId || "").trim();
  return m[2] ? `${m[1]}-${m[2].padStart(2, "0")}` : m[1];
}

export async function saveSesionVinculadaAProyecto(boletinId: string, sesion: SesionVinculadaProyecto): Promise<boolean> {
  if (!db || !boletinId || !sesion.sesionId) return false;
  boletinId = claveBoletin(boletinId);
  try {
    const docRef = doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, boletinId);
    // En una transacción: varias sesiones vinculadas a la vez no se pisan entre sí.
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(docRef);
      const existentes: SesionVinculadaProyecto[] = snap.exists() ? ((snap.data() as any).sesionesVinculadas || []) : [];
      const idx = existentes.findIndex(s => s.sesionId === sesion.sesionId);
      // Un dato que ahora no viene no borra el que ya estaba.
      const conValor = Object.fromEntries(Object.entries(sesion).filter(([, v]) => v !== undefined)) as unknown as SesionVinculadaProyecto;
      if (idx >= 0) existentes[idx] = { ...existentes[idx], ...conValor }; else existentes.push(conValor);
      tx.set(docRef, { boletinId, sesionesVinculadas: existentes, updatedAt: new Date().toISOString() }, { merge: true });
    });
    return true;
  } catch (err) {
    console.warn(`Error linking session to proyecto ${boletinId} in Firestore:`, err);
    return false;
  }
}

/**
 * Obtiene las sesiones de comisión vinculadas a un proyecto de ley (boletín),
 * indexadas automáticamente desde las sesiones donde apareció en tabla.
 */
export async function getSesionesVinculadasDeProyecto(boletinId: string): Promise<SesionVinculadaProyecto[]> {
  if (!db || !boletinId) return [];
  try {
    // Se lee la clave normalizada y, por compatibilidad, la clave original con la
    // que se pudo haber guardado antes (p. ej. con puntos).
    const claves = Array.from(new Set([claveBoletin(boletinId), boletinId]));
    const vistos = new Set<string>();
    const todas: SesionVinculadaProyecto[] = [];
    for (const clave of claves) {
      const snap = await getDoc(doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, clave));
      if (!snap.exists()) continue;
      for (const s of (snap.data().sesionesVinculadas || []) as SesionVinculadaProyecto[]) {
        if (vistos.has(s.sesionId)) continue;
        vistos.add(s.sesionId);
        todas.push(s);
      }
    }
    return todas;
  } catch (err) {
    console.warn(`Error fetching linked sessions for proyecto ${boletinId} from Firestore:`, err);
    return [];
  }
}

/** Resúmenes por comisión guardados en el historial del proyecto (clave = nombre de comisión normalizado). */
export function claveComision(nombre: string): string {
  return String(nombre || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 80);
}

export async function getResumenComisionDeProyecto(boletinId: string, comision: string): Promise<any | null> {
  if (!db || !boletinId || !comision) return null;
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, claveBoletin(boletinId)));
    return snap.exists() ? (snap.data().resumenesComision?.[claveComision(comision)] || null) : null;
  } catch (err) {
    console.warn("No se pudo leer el resumen de la comisión:", err);
    return null;
  }
}

export async function saveResumenComisionDeProyecto(boletinId: string, comision: string, resumen: any): Promise<boolean> {
  if (!db || !boletinId || !comision) return false;
  try {
    await setDoc(doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, claveBoletin(boletinId)), {
      boletinId: claveBoletin(boletinId),
      resumenesComision: { [claveComision(comision)]: JSON.parse(JSON.stringify(resumen ?? {})) },
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (err) {
    console.warn("No se pudo guardar el resumen de la comisión:", err);
    return false;
  }
}

/**
 * Resultados ya generados para un proyecto (ficha ejecutiva, quórum, comparados),
 * guardados en su historial para que se muestren al instante y no se regeneren.
 * `ruta` admite un nivel de anidación: "comparados.comision_de_agricultura".
 */
export async function getGuardadoProyecto(boletinId: string, ruta: string): Promise<any | null> {
  if (!db || !boletinId) return null;
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, claveBoletin(boletinId)));
    if (!snap.exists()) return null;
    return ruta.split(".").reduce((o: any, k) => (o ? o[k] : undefined), snap.data()) ?? null;
  } catch {
    return null;
  }
}

export async function saveGuardadoProyecto(boletinId: string, ruta: string, valor: any): Promise<boolean> {
  if (!db || !boletinId) return false;
  const [a, b] = ruta.split(".");
  // Firestore rechaza campos "undefined": se limpian pasando por JSON.
  const dato = { ...JSON.parse(JSON.stringify(valor ?? {})), guardadoEn: new Date().toISOString() };
  try {
    await setDoc(doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, claveBoletin(boletinId)), {
      boletinId: claveBoletin(boletinId),
      ...(b ? { [a]: { [b]: dato } } : { [a]: dato }),
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch {
    return false;
  }
}

/** Resumen consolidado de informes financieros guardado en el historial del proyecto. */
export async function getResumenIFDeProyecto(boletinId: string): Promise<any | null> {
  if (!db || !boletinId) return null;
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, claveBoletin(boletinId)));
    return snap.exists() ? (snap.data().resumenInformesFinancieros || null) : null;
  } catch (err) {
    console.warn("No se pudo leer el resumen de informes financieros:", err);
    return null;
  }
}

export async function saveResumenIFDeProyecto(boletinId: string, resumen: any): Promise<boolean> {
  if (!db || !boletinId) return false;
  try {
    await setDoc(doc(db, COLLECTIONS.HISTORIAL_PROYECTOS, claveBoletin(boletinId)), {
      boletinId: claveBoletin(boletinId),
      resumenInformesFinancieros: JSON.parse(JSON.stringify(resumen ?? {})),
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (err) {
    console.warn("No se pudo guardar el resumen de informes financieros:", err);
    return false;
  }
}

/**
 * Análisis con IA del video oficial de una sesión (por videoId). Se guarda para
 * que nadie tenga que volver a procesar el mismo video.
 */
export async function getAnalisisVideoFromFirestore(videoId: string): Promise<any | null> {
  if (!db || !videoId) return null;
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.ANALISIS_VIDEOS, videoId));
    return snap.exists() ? snap.data() : null;
  } catch (err) {
    console.warn(`No se pudo leer el análisis del video ${videoId}:`, err);
    return null;
  }
}

export async function saveAnalisisVideoToFirestore(videoId: string, data: any): Promise<boolean> {
  if (!db || !videoId) return false;
  try {
    await setDoc(doc(db, COLLECTIONS.ANALISIS_VIDEOS, videoId), { ...data, videoId, updatedAt: new Date().toISOString() }, { merge: true });
    return true;
  } catch (err) {
    console.warn(`No se pudo guardar el análisis del video ${videoId}:`, err);
    return false;
  }
}

export { normalizarBoletin, boletinesEnTexto } from "../utils/boletines";

/** Informe de sesión generado desde la transcripción (documento `<videoId>__i`). */
export async function getInformeSesion(videoId: string): Promise<any | null> {
  if (!db || !videoId) return null;
  try { const snap = await getDoc(doc(db, COLLECTIONS.ANALISIS_VIDEOS, `${videoId}__i`)); return snap.exists() ? snap.data() : null; }
  catch (err) { console.warn(`No se pudo leer el informe de ${videoId}:`, err); return null; }
}
export async function saveInformeSesion(videoId: string, data: any): Promise<boolean> {
  if (!db || !videoId) return false;
  try { await setDoc(doc(db, COLLECTIONS.ANALISIS_VIDEOS, `${videoId}__i`), { ...data, tipo: "informe", videoId, updatedAt: new Date().toISOString() }, { merge: true }); return true; }
  catch (err) { console.warn(`No se pudo guardar el informe de ${videoId}:`, err); return false; }
}
/** Informes de sesión de una comisión (por el nombre con que se guardaron). */
export async function getInformesSesionPorComision(nombre: string): Promise<any[]> {
  if (!db || !nombre) return [];
  try {
    const snap = await getDocs(query(collection(db, COLLECTIONS.ANALISIS_VIDEOS), where("comision", "==", nombre)));
    const out: any[] = [];
    snap.forEach((d) => { const x: any = d.data(); if (x.tipo === "informe") out.push(x); });
    return out;
  } catch (err) { console.warn(`No se pudieron leer los informes de ${nombre}:`, err); return []; }
}


/**
 * Transcripción automática del video de una sesión. Va en un documento propio (`<videoId>__t`) para no
 * acercarse al límite de tamaño de Firestore cuando la sesión es larga.
 */
export async function getTranscripcionVideoFromFirestore(videoId: string): Promise<any | null> {
  if (!db || !videoId) return null;
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.ANALISIS_VIDEOS, `${videoId}__t`));
    return snap.exists() ? snap.data() : null;
  } catch (err) {
    console.warn(`No se pudo leer la transcripción del video ${videoId}:`, err);
    return null;
  }
}

export async function saveTranscripcionVideoToFirestore(videoId: string, data: any): Promise<boolean> {
  if (!db || !videoId) return false;
  try {
    await setDoc(doc(db, COLLECTIONS.ANALISIS_VIDEOS, `${videoId}__t`), { ...data, videoId, tipo: "transcripcion", updatedAt: new Date().toISOString() }, { merge: true });
    return true;
  } catch (err) {
    console.warn(`No se pudo guardar la transcripción del video ${videoId}:`, err);
    return false;
  }
}

export interface RegistroVideoSesion {
  videoId: string;
  titulo?: string;
  comision?: string;
  fecha?: string;
  hora?: string;
  camara?: "Cámara" | "Senado";
  tabla?: string[];
  boletines: string[];
  tieneInforme?: boolean;
  tieneAnalisis: boolean;
  analisisCompleto: boolean;
  tieneTranscripcion: boolean;
  transcripcionCompleta: boolean;
  actualizado?: string;
}

/**
 * Sesiones de comisión con análisis o transcripción guardados que, según la tabla de su citación,
 * trataron el boletín indicado. Une el documento de análisis y el de transcripción de cada video.
 */
function agruparRegistrosVideo(docs: { id: string; data: any }[]): RegistroVideoSesion[] {
  const porVideo = new Map<string, RegistroVideoSesion>();
  for (const d of docs) {
    const x: any = d.data;
    const videoId = String(x.videoId || d.id.replace(/__(t|i)$/, ""));
    const r = porVideo.get(videoId) || { videoId, boletines: [], tieneAnalisis: false, analisisCompleto: false, tieneTranscripcion: false, transcripcionCompleta: false };
    const conPartes = Array.isArray(x.partes) && x.partes.some((p: any) => p?.disponible);
    if (x.tipo === "informe") { r.tieneInforme = !!x.informe; }
    else if (x.tipo === "transcripcion") { r.tieneTranscripcion = conPartes; r.transcripcionCompleta = !!x.completo; }
    else { r.tieneAnalisis = conPartes; r.analisisCompleto = !!x.completo; }
    r.titulo = r.titulo || x.titulo; r.comision = r.comision || x.comision; r.fecha = r.fecha || x.fecha;
    r.hora = r.hora || x.hora;
    r.camara = r.camara || x.camara || (/^senado-/.test(x.comisionId || "") ? "Senado" : /^cd-/.test(x.comisionId || "") ? "Cámara" : undefined);
    r.tabla = r.tabla || (Array.isArray(x.tabla) ? x.tabla : undefined);
    r.boletines = Array.from(new Set([...r.boletines, ...(Array.isArray(x.boletines) ? x.boletines : [])]));
    r.actualizado = [r.actualizado, x.updatedAt].filter(Boolean).sort().slice(-1)[0];
    porVideo.set(videoId, r);
  }
  return Array.from(porVideo.values()).filter((r) => r.tieneTranscripcion || r.tieneInforme || r.tieneAnalisis);
}

export async function getRegistrosVideoPorBoletin(boletin: string): Promise<RegistroVideoSesion[]> {
  const clave = normalizarBoletin(boletin);
  if (!db || !clave) return [];
  try {
    const snap = await getDocs(query(collection(db, COLLECTIONS.ANALISIS_VIDEOS), where("boletines", "array-contains", clave)));
    const docs: { id: string; data: any }[] = []; snap.forEach((d) => docs.push({ id: d.id, data: d.data() }));
    return agruparRegistrosVideo(docs);
  } catch (err) {
    console.warn(`No se pudieron leer las sesiones del boletín ${boletin}:`, err);
    return [];
  }
}

/** Sesiones de una comisión con transcripción o informe guardados (por el nombre con que se guardaron). */
export async function getRegistrosVideoPorComision(nombre: string, comisionId?: string): Promise<RegistroVideoSesion[]> {
  if (!db || !nombre) return [];
  try {
    const docs: { id: string; data: any }[] = [];
    const vistos = new Set<string>();
    const consultas = [query(collection(db, COLLECTIONS.ANALISIS_VIDEOS), where("comision", "==", nombre))];
    // Las transcripciones automáticas guardan además el identificador de la comisión de la app.
    if (comisionId) consultas.push(query(collection(db, COLLECTIONS.ANALISIS_VIDEOS), where("comisionId", "==", comisionId)));
    for (const q of consultas) {
      const snap = await getDocs(q);
      snap.forEach((d) => { if (!vistos.has(d.id)) { vistos.add(d.id); docs.push({ id: d.id, data: d.data() }); } });
    }
    return agruparRegistrosVideo(docs);
  } catch (err) {
    console.warn(`No se pudieron leer las transcripciones de ${nombre}:`, err);
    return [];
  }
}

/**
 * Informes de Derecho Comparado (búsquedas guardadas). Antes solo vivían en
 * localStorage: cada analista veía únicamente sus propias búsquedas guardadas,
 * sin compartir el trabajo con el resto del equipo ni con otras sesiones del
 * mismo navegador. Se guardan en Firestore para que el equipo los comparta, y
 * opcionalmente quedan vinculados a un Boletín de ley chileno concreto.
 */
export interface InformeComparadoGuardado {
  id: string;
  query: string;
  fecha: string;
  resultados: any[];
  fuentesConsultadas: string[];
  fuentesFallidas: string[];
  parrafoAuto: string;
  redaccionIA?: string;
  boletinVinculado?: string;
  createdAt: string;
}

export async function saveInformeComparadoToFirestore(informe: InformeComparadoGuardado): Promise<boolean> {
  if (!db) return false;
  try {
    const docRef = doc(db, COLLECTIONS.DERECHO_COMPARADO_INFORMES, informe.id);
    await setDoc(docRef, informe, { merge: true });
    return true;
  } catch (err) {
    console.warn("Error saving informe comparado to Firestore:", err);
    return false;
  }
}

/** Últimos informes de Derecho Comparado guardados por el equipo (todos los analistas). */
export async function getInformesComparadoFromFirestore(maxResultados = 30): Promise<InformeComparadoGuardado[]> {
  if (!db) return [];
  try {
    const colRef = collection(db, COLLECTIONS.DERECHO_COMPARADO_INFORMES);
    const q = query(colRef, orderBy("createdAt", "desc"), limit(maxResultados));
    const snap = await getDocs(q);
    const informes: InformeComparadoGuardado[] = [];
    snap.forEach((d) => informes.push(d.data() as InformeComparadoGuardado));
    return informes;
  } catch (err) {
    console.warn("Error fetching informes comparados from Firestore:", err);
    return [];
  }
}

/** Informes de Derecho Comparado ya vinculados a un Boletín de ley chileno específico. */
export async function getInformesComparadoByBoletin(boletinId: string): Promise<InformeComparadoGuardado[]> {
  if (!db || !boletinId) return [];
  try {
    const colRef = collection(db, COLLECTIONS.DERECHO_COMPARADO_INFORMES);
    const q = query(colRef, where("boletinVinculado", "==", boletinId));
    const snap = await getDocs(q);
    const informes: InformeComparadoGuardado[] = [];
    snap.forEach((d) => informes.push(d.data() as InformeComparadoGuardado));
    return informes;
  } catch (err) {
    console.warn(`Error fetching informes comparados for boletin ${boletinId} from Firestore:`, err);
    return [];
  }
}

export async function deleteInformeComparadoFromFirestore(id: string): Promise<boolean> {
  if (!db) return false;
  try {
    await deleteDoc(doc(db, COLLECTIONS.DERECHO_COMPARADO_INFORMES, id));
    return true;
  } catch (err) {
    console.warn("Error deleting informe comparado from Firestore:", err);
    return false;
  }
}

/**
 * Datasets estadísticos subidos por analistas en Statistics++ (CSV/Excel).
 * El archivo crudo se guarda en Firebase Storage (permite datasets grandes,
 * de decenas de miles de filas, sin límite de tamaño de documento de
 * Firestore); en Firestore solo se guardan las ESTADÍSTICAS AGREGADAS
 * calculadas de forma determinística (min/max/promedio/nulos por columna,
 * etc.) y el informe redactado por IA a partir de esas cifras reales -- no
 * las filas crudas, para no exceder el límite de 1MB por documento y para
 * que la IA nunca tenga que "calcular" nada por su cuenta.
 */
export interface ColumnaDatasetStats {
  nombre: string;
  tipo: "numerico" | "fecha" | "categorico";
  nulos: number;
  // numérico
  min?: number;
  max?: number;
  promedio?: number;
  mediana?: number;
  desviacionEstandar?: number;
  // fecha
  fechaMin?: string;
  fechaMax?: string;
  // categórico
  valoresUnicos?: number;
  topValores?: { valor: string; conteo: number }[];
}

export interface ArchivoOrigenDataset {
  fileName: string;
  fileSize: number;
  storagePath: string;
  downloadUrl: string;
}

export interface DatasetEstadistico {
  id: string;
  nombre: string;
  autor: string;
  createdAt: string;
  // Uno o más archivos originales que componen este dataset -- cuando se
  // suben varios a la vez, el análisis (columnas/estadísticas/informe) se
  // hace sobre el conjunto combinado de todos ellos, no archivo por archivo.
  archivos: ArchivoOrigenDataset[];
  totalFilas: number;
  columnas: ColumnaDatasetStats[];
  informeIA?: string;
}

/** Sube el archivo crudo (CSV/Excel) a Firebase Storage y devuelve su ruta y URL de descarga. */
export async function subirArchivoDatasetAStorage(
  id: string,
  file: File
): Promise<{ storagePath: string; downloadUrl: string } | null> {
  if (!storage) return null;
  try {
    const storagePath = `datasets_estadisticos/${id}/${file.name}`;
    const storageRef = ref(storage, storagePath);
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return { storagePath, downloadUrl };
  } catch (err) {
    console.warn("Error uploading dataset file to Firebase Storage:", err);
    return null;
  }
}

export async function saveDatasetEstadisticoToFirestore(dataset: DatasetEstadistico): Promise<boolean> {
  if (!db) return false;
  try {
    const docRef = doc(db, COLLECTIONS.DATASETS_ESTADISTICOS, dataset.id);
    await setDoc(docRef, dataset, { merge: true });
    return true;
  } catch (err) {
    console.warn("Error saving dataset estadístico to Firestore:", err);
    return false;
  }
}

/** Datasets subidos por CUALQUIER analista del equipo (compartidos, como los informes de Derecho Comparado). */
export async function getDatasetsEstadisticosFromFirestore(maxResultados = 50): Promise<DatasetEstadistico[]> {
  if (!db) return [];
  try {
    const colRef = collection(db, COLLECTIONS.DATASETS_ESTADISTICOS);
    const q = query(colRef, orderBy("createdAt", "desc"), limit(maxResultados));
    const snap = await getDocs(q);
    const datasets: DatasetEstadistico[] = [];
    snap.forEach((d) => datasets.push(d.data() as DatasetEstadistico));
    return datasets;
  } catch (err) {
    console.warn("Error fetching datasets estadísticos from Firestore:", err);
    return [];
  }
}

/**
 * Tópicos de alerta suscritos por el equipo (antes vivían solo en localStorage
 * de cada navegador, sin compartirse ni evaluarse de verdad). Se guardan en un
 * único documento compartido por el equipo, igual que las keywords antes en
 * localStorage pero ahora visibles para todos los analistas.
 */
const TOPICOS_DOC_ID = "equipo";

export async function saveTopicosAlertasToFirestore(keywords: string[]): Promise<boolean> {
  if (!db) return false;
  try {
    const docRef = doc(db, COLLECTIONS.TOPICOS_ALERTAS, TOPICOS_DOC_ID);
    await setDoc(docRef, { keywords, updatedAt: new Date().toISOString() }, { merge: true });
    return true;
  } catch (err) {
    console.warn("Error saving topicos de alerta to Firestore:", err);
    return false;
  }
}

/** null si no se pudo leer (distinto de una lista vacía, para no guardar encima). */
/** Tópicos de partida: solo se usan mientras el equipo no haya guardado su propia lista. */
const TOPICOS_INICIALES = ["teletrabajo", "sala cuna", "inteligencia artificial", "impuesto", "seguridad ciudadana", "código de aguas", "subdivisiones rurales"];
/** Lista del equipo (puede estar vacía si la vaciaron); null si no se pudo leer. */
export async function getTopicosAlertasFromFirestore(): Promise<string[] | null> {
  if (!db) return null;
  try {
    const docRef = doc(db, COLLECTIONS.TOPICOS_ALERTAS, TOPICOS_DOC_ID);
    const snap = await getDoc(docRef);
    return snap.exists() ? (snap.data().keywords || []) : TOPICOS_INICIALES;
  } catch (err) {
    console.warn("Error fetching topicos de alerta from Firestore:", err);
    return null;
  }
}

/** Alertas reales generadas por IA a partir de los tópicos suscritos (ver evaluar-topicos). */
export interface AlertaTopicoGenerada {
  id: string;
  titulo: string;
  subtitulo: string;
  boletinId?: string;
  tipo: "citacion";
  fecha?: string;
  tiempo?: string;
  leida?: boolean;
  createdAt: string;
}

export async function saveAlertasTopicoToFirestore(alertas: Omit<AlertaTopicoGenerada, "createdAt">[]): Promise<boolean> {
  if (!db || alertas.length === 0) return false;
  try {
    await Promise.all(
      alertas.map((a) =>
        setDoc(doc(db, COLLECTIONS.ALERTAS_LEGISLATIVAS, a.id), { ...a, createdAt: new Date().toISOString() }, { merge: true })
      )
    );
    return true;
  } catch (err) {
    console.warn("Error saving alertas de tópico to Firestore:", err);
    return false;
  }
}

export async function getAlertasTopicoFromFirestore(maxResultados = 50): Promise<AlertaTopicoGenerada[]> {
  if (!db) return [];
  try {
    const colRef = collection(db, COLLECTIONS.ALERTAS_LEGISLATIVAS);
    const q = query(colRef, orderBy("createdAt", "desc"), limit(maxResultados));
    const snap = await getDocs(q);
    const out: AlertaTopicoGenerada[] = [];
    snap.forEach((d) => out.push(d.data() as AlertaTopicoGenerada));
    return out;
  } catch (err) {
    console.warn("Error fetching alertas de tópico from Firestore:", err);
    return [];
  }
}

export async function marcarAlertaTopicoLeidaEnFirestore(id: string): Promise<boolean> {
  if (!db) return false;
  try {
    await setDoc(doc(db, COLLECTIONS.ALERTAS_LEGISLATIVAS, id), { leida: true }, { merge: true });
    return true;
  } catch (err) {
    console.warn("Error marking alerta de tópico as read in Firestore:", err);
    return false;
  }
}

export async function deleteDatasetEstadisticoFromFirestore(dataset: DatasetEstadistico): Promise<boolean> {
  if (!db) return false;
  try {
    await deleteDoc(doc(db, COLLECTIONS.DATASETS_ESTADISTICOS, dataset.id));
    if (storage && dataset.archivos && dataset.archivos.length > 0) {
      for (const archivo of dataset.archivos) {
        try {
          await deleteObject(ref(storage, archivo.storagePath));
        } catch (err) {
          console.warn(`Error deleting dataset file "${archivo.fileName}" from Storage (Firestore record already removed):`, err);
        }
      }
    }
    return true;
  } catch (err) {
    console.warn("Error deleting dataset estadístico from Firestore:", err);
    return false;
  }
}

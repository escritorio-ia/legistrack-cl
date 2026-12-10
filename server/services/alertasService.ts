// Alertas reales para los boletines que sigue el usuario, construidas solo desde datos oficiales guardados:
//  - citaciones y sesiones del registro oficial que incluyen el boletín (próximas y de los últimos 30 días);
//  - informes de sesión hechos desde el video o el acta oficial que tratan el boletín;
//  - cambios de estado en la lista oficial de tramitación de una comisión (que guarda la extensión cada día).
import { consultar, camposAObjeto } from "./firestoreRest";
import { combinarSesion, unirSesionesLeidas } from "./registroSesionesService";

export interface AlertaReal { id: string; titulo: string; subtitulo: string; boletinId: string; tipo: "citacion" | "indicador" | "votacion" | "general"; fecha: string; tiempo: string; fuente: string; url?: string }

const normalizar = (b: string) => { const m = String(b || "").replace(/\./g, "").match(/(\d{3,6})-(\d{1,2})/); return m ? `${m[1]}-${m[2].padStart(2, "0")}` : ""; };
const hoyChile = () => new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
const sumarDias = (iso: string, n: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
const cuando = (iso: string) => {
  const hoy = hoyChile();
  if (!iso) return "Fecha no informada";
  const d = iso.slice(0, 10);
  if (d === hoy) return "Hoy";
  const dias = Math.round((Date.parse(`${d}T12:00:00Z`) - Date.parse(`${hoy}T12:00:00Z`)) / 86400000);
  return dias > 0 ? (dias === 1 ? "Mañana" : `En ${dias} días`) : dias === -1 ? "Ayer" : `Hace ${-dias} días`;
};
const trozos = <T,>(xs: T[], n: number) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));

export async function alertasReales(boletinesEntrada: string[]): Promise<AlertaReal[]> {
  const boletines = Array.from(new Set(boletinesEntrada.map(normalizar).filter(Boolean))).slice(0, 60);
  if (!boletines.length) return [];
  const hoy = hoyChile(), desde = sumarDias(hoy, -30);
  const out: AlertaReal[] = [];

  // 1) Citaciones y sesiones del registro oficial.
  for (const grupo of trozos(boletines, 30)) {
    const filas = await consultar({ from: [{ collectionId: "registro_sesiones" }], where: { fieldFilter: { field: { fieldPath: "boletines" }, op: "ARRAY_CONTAINS_ANY", value: { arrayValue: { values: grupo.map((b) => ({ stringValue: b })) } } } }, limit: 400 }).catch(() => []);
    for (const s of unirSesionesLeidas(filas.map((f) => combinarSesion(f.id, f.datos)))) {
      if (!s.fecha || s.fecha < desde) continue;
      const futura = s.fecha >= hoy;
      for (const b of (s.boletines || []).filter((x: string) => grupo.includes(x))) {
        const punto = (s.puntos || []).find((p: any) => (p.boletines || []).includes(b));
        out.push({
          id: `cit-${s.id}-${b}`, boletinId: b, tipo: "citacion", fecha: s.fecha, tiempo: cuando(s.fecha), fuente: "registro oficial de sesiones",
          titulo: futura ? `Citado: ${s.comisionNombre} tratará el boletín ${b}` : `En sesión: ${s.comisionNombre} trató el boletín ${b}`,
          subtitulo: [`${s.camara} · ${s.fecha}${s.hora ? ` · ${s.hora}` : ""}`, punto?.texto ? String(punto.texto).slice(0, 220) : ""].filter(Boolean).join(" — "),
        });
      }
    }
  }

  // 2) Informes de sesión (desde video o acta oficial).
  for (const grupo of trozos(boletines, 30)) {
    const filas = await consultar({ from: [{ collectionId: "analisis_videos_sesion" }], where: { fieldFilter: { field: { fieldPath: "boletines" }, op: "ARRAY_CONTAINS_ANY", value: { arrayValue: { values: grupo.map((b) => ({ stringValue: b })) } } } }, select: { fields: ["tipo", "comision", "fecha", "boletines", "updatedAt"].map((f) => ({ fieldPath: f })) }, limit: 300 }).catch(() => []);
    for (const f of filas) {
      const d: any = camposAObjeto(f.datos);
      if (d.tipo !== "informe") continue;
      const fecha = String(d.fecha || "").slice(0, 10) || String(d.updatedAt || "").slice(0, 10);
      if (fecha && fecha < desde) continue;
      for (const b of (d.boletines || []).map(normalizar).filter((x: string) => grupo.includes(x))) {
        out.push({ id: `inf-${f.id}-${b}`, boletinId: b, tipo: "indicador", fecha, tiempo: cuando(fecha), fuente: "informe de sesión",
          titulo: `Informe de sesión disponible: ${d.comision || "comisión"}`, subtitulo: `Sesión del ${fecha || "fecha no informada"} en que se trató el boletín ${b}. Ábrelo desde la comisión o el proyecto.` });
      }
    }
  }

  // 3) Cambios de estado en la lista oficial de tramitación de las comisiones.
  for (const grupo of trozos(boletines, 30)) {
    const filas = await consultar({ from: [{ collectionId: "eventos_proyectos" }], where: { fieldFilter: { field: { fieldPath: "boletin" }, op: "IN", value: { arrayValue: { values: grupo.map((b) => ({ stringValue: b })) } } } }, limit: 300 }).catch(() => []);
    for (const f of filas) {
      const d: any = camposAObjeto(f.datos);
      const fecha = String(d.fecha || "").slice(0, 10);
      if (fecha && fecha < desde) continue;
      out.push({ id: `ev-${f.id}`, boletinId: d.boletin, tipo: /publicad|ley|aprobad/i.test(d.despues || "") ? "votacion" : "indicador", fecha, tiempo: cuando(fecha), fuente: "lista oficial de tramitación",
        titulo: d.tipo === "tramite" ? (d.fase ? `Pasó a ${d.fase}: boletín ${d.boletin}` : d.urgencia ? `Urgencia ${d.urgencia}: boletín ${d.boletin}` : `Avanzó en la tramitación: boletín ${d.boletin}`) : d.tipo === "ingreso" ? `Ingresó a ${d.comision}: boletín ${d.boletin}` : `Cambio de estado: boletín ${d.boletin}`,
        subtitulo: d.tipo === "ingreso" ? `Aparece en la lista oficial de la comisión con estado "${d.despues}".` : `En ${d.comision}: "${d.antes}" → "${d.despues}".` });
    }
  }

  // Una sola alerta por boletín, comisión, día y tipo (una comisión puede tener varias sesiones o bloques el mismo día).
  const unicas = new Map<string, AlertaReal & { veces?: number }>();
  for (const a of out) {
    const k = `${a.boletinId}|${a.titulo}|${a.fecha}`;
    const previa = unicas.get(k);
    if (!previa) { unicas.set(k, { ...a, veces: 1 }); continue; }
    previa.veces = (previa.veces || 1) + 1;
  }
  const agrupadas = Array.from(unicas.values()).map(({ veces, ...a }) => (veces && veces > 1 && a.tipo === "citacion" ? { ...a, subtitulo: `${veces} sesiones ese día. ${a.subtitulo}` } : a));

  // Próximas primero (las más cercanas), luego las pasadas (las más recientes).
  return agrupadas.sort((a, b) => {
    const fa = a.fecha >= hoy, fb = b.fecha >= hoy;
    if (fa !== fb) return fa ? -1 : 1;
    return fa ? a.fecha.localeCompare(b.fecha) : b.fecha.localeCompare(a.fecha);
  }).slice(0, 200);
}

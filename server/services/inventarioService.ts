// Inventario de los datos cargados en la base (Firestore): cuántos hay de cada tipo, por comisión y su estado.
// Usa conteos por agregación (1 lectura por cada 1.000 documentos) y, para el detalle por comisión, solo los campos
// necesarios. Se guarda 10 minutos en memoria para no gastar lecturas si se recarga la página.
import { conexionFirestore, consultar, camposAObjeto, leerDoc } from "./firestoreRest";

async function contar(coleccion: string, filtro?: { campo: string; valor: string | boolean }): Promise<number | null> {
  const { base, key } = conexionFirestore();
  const sq: any = { from: [{ collectionId: coleccion }] };
  if (filtro) sq.where = { fieldFilter: { field: { fieldPath: filtro.campo }, op: "EQUAL", value: typeof filtro.valor === "boolean" ? { booleanValue: filtro.valor } : { stringValue: filtro.valor } } };
  const r = await fetch(`${base}:runAggregationQuery?key=${key}`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ structuredAggregationQuery: { structuredQuery: sq, aggregations: [{ alias: "n", count: {} }] } }),
    signal: AbortSignal.timeout(15000),
  }).catch(() => null);
  if (!r?.ok) return null;
  const d: any = await r.json();
  return Number(d?.[0]?.result?.aggregateFields?.n?.integerValue ?? 0);
}

/** Lee solo algunos campos de toda una colección (paginado). */
async function campos(coleccion: string, lista: string[], max = 3000): Promise<any[]> {
  const out: any[] = [];
  let desde: string | undefined;
  while (out.length < max) {
    const filas = await consultar({
      from: [{ collectionId: coleccion }], select: { fields: lista.map((f) => ({ fieldPath: f })) },
      orderBy: [{ field: { fieldPath: "__name__" }, direction: "ASCENDING" }],
      ...(desde ? { startAt: { values: [{ referenceValue: desde }], before: false } } : {}), limit: 500,
    }).catch(() => []);
    if (!filas.length) break;
    out.push(...filas.map((f) => ({ id: f.id, ...camposAObjeto(f.datos) })));
    const { proy } = conexionFirestore();
    desde = `projects/${proy}/databases/(default)/documents/${coleccion}/${filas[filas.length - 1].id}`;
    if (filas.length < 500) break;
  }
  return out;
}
const max = (xs: (string | undefined)[]) => xs.filter(Boolean).sort().pop() || null;

let memoria: { hasta: number; datos: any } | null = null;
export async function inventarioDatos(forzar = false) {
  if (!forzar && memoria && memoria.hasta > Date.now()) return memoria.datos;
  const [registro, registroCamara, registroSenado, senadoDetalle, presentaciones, presPendientes, presConTexto, sala, historiales, videos] = await Promise.all([
    contar("registro_sesiones"), contar("registro_sesiones", { campo: "camara", valor: "Cámara" }), contar("registro_sesiones", { campo: "camara", valor: "Senado" }),
    contar("sesiones_senado_detalle"), contar("presentaciones_senado"), contar("presentaciones_senado", { campo: "pendiente", valor: true }),
    contar("presentaciones_senado", { campo: "error", valor: "" }), contar("sesiones_sala"), contar("historial_proyectos"), contar("analisis_videos_sesion"),
  ]);

  // Cámara: actas y documentos por comisión.
  const [actas, docs, cola] = await Promise.all([
    campos("actas_camara", ["comision", "fecha", "texto", "cuenta", "asistenciaOficial", "importadoEn", "opendataActualizado"]),
    campos("documentos_camara", ["comision", "fecha", "texto", "importadoEn"]),
    campos("cola_transcripcion", ["comision", "camara", "estado", "actualizado"]),
  ]);
  const porComision = new Map<string, any>();
  const fila = (nombre: string, camara: string) => {
    const k = `${camara}|${nombre || "Sin comisión"}`;
    if (!porComision.has(k)) porComision.set(k, { camara, comision: nombre || "Sin comisión", sesiones: 0, conActa: 0, conCuenta: 0, conAsistencia: 0, documentos: 0, docsConTexto: 0, transcritas: 0, conInforme: 0, enCola: 0, sinVideo: 0, error: 0, desde: null as string | null, hasta: null as string | null });
    return porComision.get(k);
  };
  const rango = (f: any, fecha?: string) => { if (!fecha) return; if (!f.desde || fecha < f.desde) f.desde = fecha; if (!f.hasta || fecha > f.hasta) f.hasta = fecha; };
  for (const a of actas) {
    const f = fila(a.comision, "Cámara"); f.sesiones++; rango(f, a.fecha);
    if (a.texto) f.conActa++; if (a.cuenta) f.conCuenta++; if ((a.asistenciaOficial || []).length) f.conAsistencia++;
  }
  for (const d of docs) { const f = fila(d.comision, "Cámara"); f.documentos++; if (d.texto) f.docsConTexto++; rango(f, d.fecha); }
  const estados: Record<string, number> = {};
  for (const t of cola) {
    if (String(t.id).startsWith("_")) continue;
    estados[t.estado] = (estados[t.estado] || 0) + 1;
    const f = fila(t.comision, /senado/i.test(t.camara) ? "Senado" : "Cámara");
    if (t.estado === "informe_listo") { f.transcritas++; f.conInforme++; }
    else if (t.estado === "transcrita" || t.estado === "informe_pendiente") f.transcritas++;
    else if (t.estado === "sin_video") f.sinVideo++;
    else if (t.estado === "error") f.error++;
    else f.enCola++;
  }

  const [control, opendata] = await Promise.all([leerDoc("cola_transcripcion/_control").catch(() => null), leerDoc("registro_indice/opendata_camara").catch(() => null)]);
  const datos = {
    generado: new Date().toISOString(),
    totales: {
      registro, registroCamara, registroSenado,
      camaraActas: actas.length, camaraActasConTexto: actas.filter((a) => a.texto).length, camaraConAsistenciaOficial: actas.filter((a) => (a.asistenciaOficial || []).length).length,
      camaraDocumentos: docs.length, camaraDocumentosConTexto: docs.filter((d) => d.texto).length,
      senadoDetalle, presentaciones, presPendientes, presConTexto, sala, historiales, videos,
    },
    transcripcion: { estados, activa: !!control?.activa, ultimoPaso: control?.ultimoPaso || null, pausaHasta: control?.sinCreditoHasta || null },
    ultimas: {
      actaCamara: max(actas.map((a) => a.importadoEn)), documentoCamara: max(docs.map((d) => d.importadoEn)),
      transcripcion: max(cola.map((t) => t.actualizado)), opendataCamara: opendata?.ultima || null,
    },
    opendataCamara: opendata ? { sesiones: opendata.sesiones ?? null, errores: opendata.errores ?? null, ultimoError: opendata.ultimoError || "" } : null,
    porComision: Array.from(porComision.values()).sort((a, b) => a.camara.localeCompare(b.camara) || (b.sesiones + b.documentos + b.transcritas) - (a.sesiones + a.documentos + a.transcritas)),
  };
  memoria = { hasta: Date.now() + 10 * 60 * 1000, datos };
  return datos;
}

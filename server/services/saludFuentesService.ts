/**
 * Salud de las fuentes: cuándo llegó por última vez cada dato y si está atrasado o falla.
 * Sirve para notar a tiempo que una fuente dejó de llegar (por ejemplo, la extensión dejó de enviar fichas).
 */
import { leerDoc, consultar, camposAObjeto } from "./firestoreRest";

export interface EstadoFuente { fuente: string; estado: "ok" | "atrasada" | "falla"; ultima: string | null; detalle: string; accion?: string }

const horasDesde = (iso?: string | null) => (iso ? (Date.now() - Date.parse(iso)) / 3600000 : Infinity);
const txtHoras = (h: number) => (h === Infinity ? "nunca" : h < 1 ? "hace menos de 1 hora" : h < 48 ? `hace ${Math.round(h)} h` : `hace ${Math.round(h / 24)} días`);
const porTiempo = (fuente: string, ultima: string | null, maxHoras: number, detalle: string, accion: string): EstadoFuente => {
  const h = horasDesde(ultima);
  return { fuente, ultima, estado: h === Infinity ? "falla" : h > maxHoras * 3 ? "falla" : h > maxHoras ? "atrasada" : "ok", detalle: `${detalle} · último envío ${txtHoras(h)}`, accion: h > maxHoras ? accion : undefined };
};

let memoria: { en: number; datos: { generado: string; fuentes: EstadoFuente[] } } | null = null;
export async function saludFuentes(): Promise<{ generado: string; fuentes: EstadoFuente[] }> {
  if (memoria && Date.now() - memoria.en < 10 * 60 * 1000) return memoria.datos;
  const datos = await calcular();
  memoria = { en: Date.now(), datos };
  return datos;
}

async function calcular(): Promise<{ generado: string; fuentes: EstadoFuente[] }> {
  const out: EstadoFuente[] = [];
  // Si la base no responde, eso es lo primero que hay que saber (si no, todo parecería "nunca llegó").
  try { await leerDoc("fichas_proyecto_indice/estado"); }
  catch (e: any) {
    const cuota = /HTTP 429/.test(String(e?.message || e));
    return { generado: new Date().toISOString(), fuentes: [{ fuente: "Base de datos (Firestore)", estado: "falla", ultima: null,
      detalle: cuota ? "Cuota diaria gratuita de lecturas agotada: la app no puede leer datos hasta que se renueve (madrugada)." : `No responde: ${String(e?.message || e).slice(0, 120)}`,
      accion: cuota ? "Activar el plan Blaze (pago por uso) en Firebase para que no se corte." : "Reintentar en unos minutos." }] };
  }
  const reloj = "Revise que el navegador con la extensión esté abierto y la extensión activa (chrome://extensions).";

  const [indice, listas, inv] = await Promise.all([
    leerDoc("fichas_proyecto_indice/estado").catch(() => null),
    consultar({ from: [{ collectionId: "proyectos_comision" }], select: { fields: [{ fieldPath: "actualizado" }] }, limit: 200 }).catch(() => []),
    import("./inventarioService").then((m) => m.inventarioDatos()).catch(() => null) as Promise<any>,
  ]);

  let fichas = 0; try { fichas = Object.keys(JSON.parse(String((indice as any)?.mapa || "{}"))).length; } catch { /* sin índice */ }
  out.push(porTiempo("Fichas de proyectos (extensión)", (indice as any)?.actualizado || null, 6, `${fichas} fichas oficiales guardadas`, `La extensión envía 60 fichas cada 2 horas. ${reloj}`));

  const ultLista = listas.map((f) => String(camposAObjeto(f.datos).actualizado || "")).filter(Boolean).sort().pop() || null;
  out.push(porTiempo("Proyectos por comisión (extensión)", ultLista, 36, `${listas.length} comisiones con lista oficial`, `Se actualizan una vez al día. ${reloj}`));

  out.push(porTiempo("Actas de la Cámara (extensión)", inv?.ultimas?.actaCamara || null, 48, `${inv?.totales?.camaraActas ?? "—"} actas`, `La revisión diaria de la Cámara las trae. ${reloj}`));

  const tr = inv?.transcripcion;
  if (tr) {
    const sinCredito = tr.ultimoPaso?.accion === "sin_credito";
    out.push({ fuente: "Transcripción automática (Gemini)", ultima: tr.ultimoPaso?.fecha || null, estado: !tr.activa ? "atrasada" : sinCredito ? "falla" : "ok",
      detalle: sinCredito ? "Gemini sin saldo: la transcripción está en pausa" : tr.activa ? "activa" : "detenida", accion: sinCredito ? "Recargar el saldo en Google AI Studio." : !tr.activa ? "Iniciarla desde la extensión o Configuración." : undefined });
  }

  const od = inv?.opendataCamara;
  if (od) out.push({ fuente: "Datos abiertos de la Cámara (asistencia)", ultima: inv?.ultimas?.opendataCamara || null, estado: od.sesiones ? "ok" : "falla",
    detalle: od.sesiones ? `${od.sesiones} sesiones sincronizadas` : `el servicio responde con error${od.ultimoError ? ` (${od.ultimoError})` : ""}`, accion: od.sesiones ? undefined : "Es una falla del servicio de la Cámara; se reintenta solo." });

  return { generado: new Date().toISOString(), fuentes: out };
}

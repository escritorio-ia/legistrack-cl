// OpenAI como respaldo para el trabajo de TEXTO (informes, historial, comparado). No transcribe video:
// OpenAI no recibe enlaces de YouTube. La clave va solo en Vercel (OPENAI_API_KEY), nunca en el código.
// Tope diario de consultas (OPENAI_MAX_CONSULTAS_DIA, por defecto 150) para no gastar de más la cuenta.
import { leerDoc, escribirDoc } from "./firestoreRest";

const clave = () => String(process.env.OPENAI_API_KEY || "").trim();
export const openaiConfigurado = () => !!clave();
const topeDia = () => Math.max(1, Number(process.env.OPENAI_MAX_CONSULTAS_DIA) || 150);
const hoyChile = () => new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);

/** Modelo: OPENAI_MODEL si está; si no, el más económico vigente de los que tiene la cuenta (se consulta la lista). */
let modeloElegido: { hasta: number; modelo: string } | null = null;
async function modelo(): Promise<string> {
  if (process.env.OPENAI_MODEL) return String(process.env.OPENAI_MODEL).trim();
  if (modeloElegido && modeloElegido.hasta > Date.now()) return modeloElegido.modelo;
  let ids: string[] = [];
  try {
    const r = await fetch("https://api.openai.com/v1/models", { headers: { Authorization: `Bearer ${clave()}` }, signal: AbortSignal.timeout(15000) });
    if (r.ok) ids = ((await r.json())?.data || []).map((m: any) => String(m.id));
  } catch { /* se usa el de respaldo */ }
  // Preferencia: modelos "mini" de chat de la generación más nueva disponible (económicos y suficientes para texto).
  const candidatos = ids.filter((id) => /^gpt-\d+(\.\d+)?(-mini)$/.test(id) || /^gpt-4o-mini$/.test(id) || /^gpt-4\.1-mini$/.test(id))
    .sort((a, b) => parseFloat(b.replace(/^gpt-/, "")) - parseFloat(a.replace(/^gpt-/, "")));
  const m = candidatos[0] || ids.find((id) => /^gpt-/.test(id) && !/audio|realtime|transcribe|tts|image|search|instruct/.test(id)) || "gpt-4o-mini";
  modeloElegido = { hasta: Date.now() + 6 * 3600 * 1000, modelo: m };
  return m;
}

async function cupo(): Promise<boolean> {
  const ruta = `registro_indice/openai_${hoyChile()}`;
  const d: any = await leerDoc(ruta).catch(() => null);
  const n = Number(d?.consultas || 0);
  if (n >= topeDia()) return false;
  await escribirDoc(ruta, { consultas: n + 1, fecha: hoyChile() }).catch(() => undefined);
  return true;
}

/** Esquema de respuesta al estilo de Gemini ("OBJECT", "STRING"...) → JSON Schema estándar. */
function aJsonSchema(e: any): any {
  if (!e || typeof e !== "object") return e;
  if (Array.isArray(e)) return e.map(aJsonSchema);
  const out: any = {};
  for (const [k, v] of Object.entries(e)) {
    if (k === "type" && typeof v === "string") out.type = v.toLowerCase();
    else if (k === "nullable" || k === "propertyOrdering") continue;
    else if (k === "properties") out.properties = Object.fromEntries(Object.entries(v as any).map(([p, s]) => [p, aJsonSchema(s)]));
    else out[k] = aJsonSchema(v);
  }
  if (e.nullable && out.type) out.type = [out.type, "null"];
  return out;
}

async function llamar(cuerpo: any, presupuestoMs: number): Promise<{ ok: true; texto: string; modelo: string } | { ok: false; motivo: string }> {
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST", headers: { Authorization: `Bearer ${clave()}`, "Content-Type": "application/json" },
    body: JSON.stringify(cuerpo), signal: AbortSignal.timeout(presupuestoMs),
  }).catch((e: any) => ({ ok: false, status: 0, text: async () => e?.name === "TimeoutError" ? "sin respuesta a tiempo" : String(e?.message || e) } as any));
  if (!r.ok) return { ok: false, motivo: `OpenAI HTTP ${r.status}: ${(await r.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 200)}` };
  const d: any = await r.json();
  const texto = String(d?.choices?.[0]?.message?.content || "");
  if (!texto) return { ok: false, motivo: `OpenAI: respuesta vacía (${d?.choices?.[0]?.finish_reason || "sin motivo"})` };
  return { ok: true, texto, modelo: `openai:${d?.model || cuerpo.model}` };
}

/** Consulta con salida JSON (con el esquema si el modelo lo acepta; si no, JSON libre). */
export async function openaiJSON(prompt: string, esquema: any, opciones: { maxTokens?: number; presupuestoMs?: number } = {}):
  Promise<{ ok: true; datos: any; modelo: string } | { ok: false; motivo: string }> {
  if (!openaiConfigurado()) return { ok: false, motivo: "OpenAI no configurado (OPENAI_API_KEY)." };
  if (!(await cupo())) return { ok: false, motivo: `OpenAI: tope diario de ${topeDia()} consultas alcanzado.` };
  const m = await modelo();
  const presupuesto = opciones.presupuestoMs ?? 150_000;
  const base = { model: m, max_completion_tokens: opciones.maxTokens ?? 16000, messages: [{ role: "user", content: prompt }] };
  let r = await llamar({ ...base, response_format: { type: "json_schema", json_schema: { name: "respuesta", schema: aJsonSchema(esquema), strict: false } } }, presupuesto);
  if (r.ok === false && /HTTP 400/.test(r.motivo)) {
    r = await llamar({ ...base, messages: [{ role: "user", content: `${prompt}\n\nResponde ÚNICAMENTE con un objeto JSON válido que siga este esquema:\n${JSON.stringify(aJsonSchema(esquema))}` }], response_format: { type: "json_object" } }, presupuesto);
  }
  if (r.ok === false) return r;
  try {
    const t = r.texto.trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
    return { ok: true, datos: JSON.parse(t), modelo: r.modelo };
  } catch { return { ok: false, motivo: `${r.modelo}: JSON no válido` }; }
}

/** Consulta de texto libre. */
export async function openaiTexto(prompt: string, maxTokens = 2000): Promise<{ ok: true; texto: string; modelo: string } | { ok: false; motivo: string }> {
  if (!openaiConfigurado()) return { ok: false, motivo: "OpenAI no configurado (OPENAI_API_KEY)." };
  if (!(await cupo())) return { ok: false, motivo: `OpenAI: tope diario de ${topeDia()} consultas alcanzado.` };
  return llamar({ model: await modelo(), max_completion_tokens: Math.max(maxTokens, 1000), messages: [{ role: "user", content: prompt }] }, 90_000);
}


/** Estado de la clave de OpenAI sin gastar consultas: lista de modelos de la cuenta y consultas del día. */
export async function estadoOpenAI() {
  if (!openaiConfigurado()) return { configurado: false, mensaje: "No hay OPENAI_API_KEY en este despliegue." };
  const d: any = await leerDoc(`registro_indice/openai_${hoyChile()}`).catch(() => null);
  try {
    const r = await fetch("https://api.openai.com/v1/models", { headers: { Authorization: `Bearer ${clave()}` }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return { configurado: true, ok: false, mensaje: `OpenAI respondió HTTP ${r.status}: ${(await r.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 200)}`, consultasHoy: Number(d?.consultas || 0), tope: topeDia() };
    return { configurado: true, ok: true, modelo: await modelo(), consultasHoy: Number(d?.consultas || 0), tope: topeDia(), mensaje: "La clave es válida (la lista de modelos no confirma saldo: eso se ve en la primera consulta real)." };
  } catch (e: any) { return { configurado: true, ok: false, mensaje: `Sin respuesta de OpenAI (${e?.message || e}).` }; }
}

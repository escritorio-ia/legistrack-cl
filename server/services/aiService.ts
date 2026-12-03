import Anthropic from "@anthropic-ai/sdk";

// Lazy-initialize Claude client
let aiClient: Anthropic | null = null;
let isClaudeQuotaExceeded = false;

export function handleClaudeError(context: string, err: any) {
  const errStr = (String(err?.message || "") + " " + String(err?.status || "") + " " + String(err?.statusCode || "") + " " + String(err?.code || "")).toLowerCase();
  const isQuotaOrAuth =
    errStr.includes("quota") ||
    errStr.includes("exhausted") ||
    errStr.includes("billing") ||
    errStr.includes("plan") ||
    errStr.includes("exceeded") ||
    errStr.includes("rate limit") ||
    errStr.includes("429") ||
    errStr.includes("limit") ||
    errStr.includes("key") ||
    errStr.includes("api_key") ||
    errStr.includes("unauthorized") ||
    errStr.includes("invalid") ||
    err?.status === 429 ||
    err?.status === 401;

  if (isQuotaOrAuth) {
    isClaudeQuotaExceeded = true;
    console.log(`[Claude Info] ${context}: Quota/key limit active. Switched to alternative AI provider or high-fidelity offline mode.`);
  } else {
    console.log(`[Claude Info] ${context}: ${err?.message || err}`);
  }
}

export function getClaudeClient(): Anthropic | null {
  if (isClaudeQuotaExceeded) {
    return null;
  }
  if (!aiClient) {
    const key = process.env.ANTHROPIC_API_KEY;
    if (key && key !== "MY_ANTHROPIC_API_KEY") {
      aiClient = new Anthropic({
        apiKey: key,
        // El SDK por defecto espera hasta 10 min y reintenta 2 veces: una sola
        // llamada colgada dejaba la generación congelada indefinidamente.
        timeout: 30000,
        maxRetries: 0,
        defaultHeaders: {
          'User-Agent': 'aistudio-build',
        }
      });
    }
  }
  return aiClient;
}

export function safeJsonParse<T>(text: string): T {
  let cleaned = text.trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch (ignore) {}

  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```[a-zA-Z]*\s*/, "");
    cleaned = cleaned.replace(/\s*```$/, "");
  }
  cleaned = cleaned.trim();
  cleaned = cleaned.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch (ignore) {}

  const firstBrace = cleaned.indexOf("{");
  const firstBracket = cleaned.indexOf("[");
  let startIdx = -1;
  let endIdx = -1;

  if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
    startIdx = firstBrace;
    endIdx = cleaned.lastIndexOf("}");
  } else if (firstBracket !== -1) {
    startIdx = firstBracket;
    endIdx = cleaned.lastIndexOf("]");
  }

  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    const candidate = cleaned.substring(startIdx, endIdx + 1);
    try {
      return JSON.parse(candidate) as T;
    } catch (e: any) {
      throw new Error(`JSON parsing failed: ${e.message}`);
    }
  }

  throw new Error(`Could not find valid JSON boundaries in response text.`);
}

/**
 * Rescata los objetos `{...}` completos de un arreglo JSON que quedó truncado
 * (el modelo se quedó sin tokens a mitad de un elemento). Recorre el texto
 * respetando strings y llaves anidadas, y devuelve solo los elementos de
 * primer nivel que parsean bien.
 */
export function rescatarObjetosJson<T>(text: string): T[] {
  const inicio = text.indexOf("[");
  if (inicio === -1) return [];
  const out: T[] = [];
  let profundidad = 0;
  let enString = false;
  let escape = false;
  let desde = -1;
  for (let i = inicio + 1; i < text.length; i++) {
    const c = text[i];
    if (enString) {
      if (escape) escape = false;
      else if (c === "\\") escape = true;
      else if (c === '"') enString = false;
      continue;
    }
    if (c === '"') { enString = true; continue; }
    if (c === "{") {
      if (profundidad === 0) desde = i;
      profundidad++;
    } else if (c === "}") {
      profundidad--;
      if (profundidad === 0 && desde !== -1) {
        try { out.push(JSON.parse(text.slice(desde, i + 1)) as T); } catch {}
        desde = -1;
      }
    }
  }
  return out;
}

async function generarConGeminiUnaVez(prompt: string, maxTokens: number, apiKey: string, model: string, timeoutMs: number): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      // Temperatura baja (no 0 -- algunos modelos rechazan temperatura
      // exactamente 0) para tareas de búsqueda/extracción factual: reduce
      // la variabilidad entre llamadas idénticas, que antes hacía que la
      // misma búsqueda devolviera países/resultados distintos cada vez.
      generationConfig: { maxOutputTokens: maxTokens, temperature: 0.15 }
    }),
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!res.ok) {
    const err = await res.text().catch(() => "");
    throw new Error(`Gemini HTTP ${res.status}: ${err.slice(0, 150)}`);
  }
  const data: any = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Gemini no devolvió texto");
  return String(text).trim();
}

export async function generarConGemini(prompt: string, maxTokens = 2000): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") throw new Error("GEMINI_API_KEY no configurada");
  const model = process.env.GEMINI_MODEL || "gemini-3.6-flash";

  // Los modelos "thinking" de Gemini pueden tardar bastante más que un modelo
  // simple en prompts largos, pero 45s de un solo intento sin reintentos
  // dejaba a "alta demanda temporal" (503) tumbar todo el llamado. Con 2
  // intentos cortos (25s c/u) se recupera de saturaciones breves sin sumar
  // mucho más tiempo total que antes.
  let lastErr: any;
  for (let intento = 1; intento <= 2; intento++) {
    try {
      return await generarConGeminiUnaVez(prompt, maxTokens, apiKey, model, 25000);
    } catch (err: any) {
      lastErr = err;
      const esSaturacion = /HTTP 503|HTTP 429/.test(err?.message || "");
      if (intento < 2 && esSaturacion) {
        await new Promise(r => setTimeout(r, 1200));
        continue;
      }
      break;
    }
  }
  throw lastErr;
}

// Groq cambia/retira nombres de modelo con frecuencia (y no todas las cuentas
// tienen acceso a los mismos modelos "preview"). En vez de fallar por completo
// si el modelo por defecto ya no existe para esta cuenta, se prueba una lista
// de candidatos vigentes en orden hasta que uno responda.
const GROQ_MODELOS_CANDIDATOS = [
  "openai/gpt-oss-120b",
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant"
];

async function llamarGroqConModelo(prompt: string, maxTokens: number, apiKey: string, model: string): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      // Temperatura baja para tareas de búsqueda/extracción factual -- ver
      // nota en generarConGeminiUnaVez.
      temperature: 0.15,
      // Los modelos "openai/gpt-oss-*" servidos por Groq exigen max_completion_tokens
      // en vez de (o además de) max_tokens; se envían ambos por compatibilidad.
      max_tokens: maxTokens,
      max_completion_tokens: maxTokens,
      // gpt-oss-* son modelos de razonamiento: sin esto gastan el presupuesto de
      // tokens en su "pensamiento" interno y devuelven contenido final vacío,
      // sobre todo con maxTokens bajos (health checks, prompts cortos).
      ...(model.startsWith("openai/gpt-oss") ? { reasoning_effort: "low" } : {})
    }),
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) {
    const err = await res.text().catch(() => "");
    throw new Error(`Groq HTTP ${res.status}: ${err.slice(0, 150)}`);
  }
  const data: any = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Groq no devolvió texto");
  return String(text).trim();
}

export async function generarConGroq(prompt: string, maxTokens = 2000): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === "MY_GROQ_API_KEY") throw new Error("GROQ_API_KEY no configurada");

  // Si se fija GROQ_MODEL explícitamente, se respeta ese único modelo (sin fallback).
  const modeloFijado = process.env.GROQ_MODEL;
  if (modeloFijado) return llamarGroqConModelo(prompt, maxTokens, apiKey, modeloFijado);

  let lastErr: any;
  for (const model of GROQ_MODELOS_CANDIDATOS) {
    try {
      return await llamarGroqConModelo(prompt, maxTokens, apiKey, model);
    } catch (e: any) {
      lastErr = e;
      // Se sigue con el siguiente modelo si el error es "modelo no encontrado/sin
      // acceso" o un rate limit (429): Groq limita tokens/minuto POR MODELO, así
      // que otro modelo de la lista suele tener cupo libre. Auth y otros errores
      // se propagan de inmediato.
      if (!/model.*(not exist|does not exist|no access|invalid_request_error|decommissioned)|HTTP 429/i.test(e.message)) {
        throw e;
      }
    }
  }
  throw lastErr;
}

export async function generarConOpenRouter(prompt: string, maxTokens = 1500): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || apiKey === "MY_OPENROUTER_API_KEY") throw new Error("OPENROUTER_API_KEY no configurada");

  // OpenRouter descontinúa/renombra sus modelos gratuitos con frecuencia (varios de
  // los que estaban aquí antes ya devuelven 404 "No endpoints found"), así que esta
  // lista requiere revisión periódica. Se prueban varios en orden hasta que uno
  // responda; si todos fallan (p. ej. otra vez por deprecación), el error de
  // OpenRouter no bloquea la generación: el llamador sigue con Claude directo.
  const configuredModel = process.env.OPENROUTER_MODEL;
  const models = [
    configuredModel && !configuredModel.includes("claude-3.5-haiku") ? configuredModel : undefined,
    // Orden por capacidad (verificados contra el catálogo público de OpenRouter);
    // el modelo pequeño de 2.6B queda de último recurso.
    "nvidia/nemotron-3-super-120b-a12b:free",
    "google/gemma-4-31b-it:free",
    "qwen/qwen3.8-27b:free",
    "nvidia/nemotron-3-ultra-550b-a55b:free"
  ].filter((m): m is string => Boolean(m));

  let lastError = "";
  for (const model of models) {
    try {
      const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.APP_URL || "http://localhost:3000",
          "X-Title": "LegisTrack-CL",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: prompt }],
          max_tokens: maxTokens,
          temperature: 0.15,
        }),
        // Tareas largas (leer varios documentos y redactar cientos de palabras) necesitan más tiempo.
        signal: AbortSignal.timeout(maxTokens > 2000 || prompt.length > 12000 ? 70000 : 15000)
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        lastError = `OpenRouter (${model}) HTTP ${resp.status}: ${errText.slice(0, 200)}`;
        continue;
      }
      const data: any = await resp.json();
      const text = data?.choices?.[0]?.message?.content;
      if (text) return String(text).trim();
    } catch (e: any) {
      lastError = e?.message || String(e);
    }
  }

  throw new Error(lastError || "OpenRouter no devolvió contenido");
}

// Cerebras tiene un tier gratis bastante más generoso que el de Groq (y una API
// compatible con OpenAI, igual que Groq), así que se agrega como otro proveedor
// gratuito más en la ronda paralela inicial -- más chances de que al menos uno
// responda cuando Gemini está con su cuota diaria agotada.
const CEREBRAS_MODELOS_CANDIDATOS = ["llama-3.3-70b", "llama3.1-8b", "qwen-3-32b"];

async function llamarCerebrasConModelo(prompt: string, maxTokens: number, apiKey: string, model: string): Promise<string> {
  const res = await fetch("https://api.cerebras.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.15,
      max_tokens: maxTokens
    }),
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) {
    const err = await res.text().catch(() => "");
    throw new Error(`Cerebras (${model}) HTTP ${res.status}: ${err.slice(0, 150)}`);
  }
  const data: any = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Cerebras no devolvió texto");
  return String(text).trim();
}

export async function generarConCerebras(prompt: string, maxTokens = 2000): Promise<string> {
  const apiKey = process.env.CEREBRAS_API_KEY;
  if (!apiKey || apiKey === "MY_CEREBRAS_API_KEY") throw new Error("CEREBRAS_API_KEY no configurada");

  const modeloFijado = process.env.CEREBRAS_MODEL;
  if (modeloFijado) return llamarCerebrasConModelo(prompt, maxTokens, apiKey, modeloFijado);

  let lastErr: any;
  for (const model of CEREBRAS_MODELOS_CANDIDATOS) {
    try {
      return await llamarCerebrasConModelo(prompt, maxTokens, apiKey, model);
    } catch (e: any) {
      lastErr = e;
      if (!/model.*(not exist|does not exist|no access|invalid_request_error|decommissioned)/i.test(e.message)) {
        throw e;
      }
    }
  }
  throw lastErr;
}

export interface AIProviderAttempt {
  provider: string;
  configured: boolean;
  error?: string;
}

/**
 * `attempts`, si se entrega, se rellena con el resultado de cada proveedor
 * probado (configurado o no, y el error si falló). Existe porque el visor de
 * Runtime Logs de Vercel no muestra el stdout/stderr de una función en
 * respuestas 200 -- sin esto, diagnosticar por qué la generación cae al
 * respaldo en producción requería adivinar a ciegas.
 */
interface ProviderRunResult {
  provider: string;
  configured: boolean;
  text?: string;
  error?: string;
}

async function intentarGemini(prompt: string, maxTokens: number): Promise<ProviderRunResult> {
  const configured = !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY");
  if (!configured) return { provider: "gemini", configured };
  try {
    const text = await generarConGemini(prompt, maxTokens);
    return text ? { provider: "gemini", configured, text } : { provider: "gemini", configured, error: "respuesta vacía" };
  } catch (e: any) {
    console.log(`[Gemini Free Info]: ${e?.message || e}`);
    return { provider: "gemini", configured, error: e?.message || String(e) };
  }
}

async function intentarOpenRouter(prompt: string, maxTokens: number): Promise<ProviderRunResult> {
  const configured = !!(process.env.OPENROUTER_API_KEY && process.env.OPENROUTER_API_KEY !== "MY_OPENROUTER_API_KEY");
  if (!configured) return { provider: "openrouter", configured };
  try {
    const text = await generarConOpenRouter(prompt, maxTokens);
    return text ? { provider: "openrouter", configured, text } : { provider: "openrouter", configured, error: "respuesta vacía" };
  } catch (e: any) {
    console.log(`[OpenRouter Info]: ${e?.message || e}`);
    return { provider: "openrouter", configured, error: e?.message || String(e) };
  }
}

async function intentarCerebras(prompt: string, maxTokens: number): Promise<ProviderRunResult> {
  const configured = !!(process.env.CEREBRAS_API_KEY && process.env.CEREBRAS_API_KEY !== "MY_CEREBRAS_API_KEY");
  if (!configured) return { provider: "cerebras", configured };
  try {
    const text = await generarConCerebras(prompt, maxTokens);
    return text ? { provider: "cerebras", configured, text } : { provider: "cerebras", configured, error: "respuesta vacía" };
  } catch (e: any) {
    console.log(`[Cerebras Free Info]: ${e?.message || e}`);
    return { provider: "cerebras", configured, error: e?.message || String(e) };
  }
}

async function intentarGroq(prompt: string, maxTokens: number): Promise<ProviderRunResult> {
  const configured = !!(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== "MY_GROQ_API_KEY");
  if (!configured) return { provider: "groq", configured };
  try {
    const text = await generarConGroq(prompt, maxTokens);
    return text ? { provider: "groq", configured, text } : { provider: "groq", configured, error: "respuesta vacía" };
  } catch (e: any) {
    console.log(`[Groq Free Info]: ${e?.message || e}`);
    return { provider: "groq", configured, error: e?.message || String(e) };
  }
}

async function intentarClaude(prompt: string, maxTokens: number): Promise<ProviderRunResult> {
  const claude = getClaudeClient();
  if (!claude) return { provider: "claude", configured: !!process.env.ANTHROPIC_API_KEY };
  // Modelo configurable (ANTHROPIC_MODEL); por defecto el Haiku vigente, el más económico.
  // Si un modelo no existe para la cuenta, se prueba el siguiente.
  const modelos = Array.from(new Set([process.env.ANTHROPIC_MODEL, "claude-haiku-5-5", "claude-haiku-4-5"].filter(Boolean) as string[]));
  let ultimoError = "";
  for (const model of modelos) {
    try {
      const resp = await claude.messages.create({
        model,
        max_tokens: maxTokens,
        messages: [{ role: "user", content: prompt }]
      });
      const bloque = resp.content.find((c: any) => c.type === "text") as any;
      const text = bloque?.text || "";
      if (text) return { provider: "claude", configured: true, text };
      ultimoError = "respuesta vacía";
    } catch (err: any) {
      ultimoError = err?.message || String(err);
      // Modelo inexistente o no disponible: probar el siguiente. Otros errores (clave, saldo): cortar.
      if (!/not[_ ]found|404|model/i.test(ultimoError)) {
        handleClaudeError("Claude Universal", err);
        break;
      }
    }
  }
  return { provider: "claude", configured: true, error: ultimoError };
}

const LIMITE_TOTAL_IA_MS = 160000;

// Tope de tiempo total de toda la cadena de proveedores: si alguno se cuelga,
// se devuelve null (el llamador ya maneja "IA no disponible") en vez de dejar
// la petición abierta hasta que expire la función o el navegador.
export async function generarContenidoUniversalIA(prompt: string, maxTokens = 2000, attempts?: AIProviderAttempt[]): Promise<string | null> {
  // El temporizador se cancela al terminar: si no, queda vivo hasta LIMITE_TOTAL_IA_MS y retrasa el cierre del proceso.
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      generarContenidoUniversalIAInterno(prompt, maxTokens, attempts),
      new Promise<null>((resolve) => { temporizador = setTimeout(() => resolve(null), LIMITE_TOTAL_IA_MS); })
    ]);
  } finally {
    clearTimeout(temporizador);
  }
}

async function generarContenidoUniversalIAInterno(prompt: string, maxTokens: number, attempts?: AIProviderAttempt[]): Promise<string | null> {
  // Gemini y OpenRouter (ambos de capa gratuita, con cuotas/demanda variables)
  // se corren en PARALELO en vez de en cascada: si uno se satura o se demora,
  // no hace esperar al otro -- el que responda primero con éxito gana. Antes,
  // una cascada secuencial con timeouts largos podía sumar varios minutos de
  // espera cuando el primero fallaba.
  const [geminiRes, openrouterRes, cerebrasRes] = await Promise.all([
    intentarGemini(prompt, maxTokens),
    intentarOpenRouter(prompt, maxTokens),
    intentarCerebras(prompt, maxTokens)
  ]);

  // Se prioriza Gemini por calidad si varios tuvieron éxito; si no, se usa el
  // que haya respondido.
  const primeraRonda = [geminiRes, openrouterRes, cerebrasRes];
  for (const r of primeraRonda) {
    attempts?.push({ provider: r.provider, configured: r.configured, error: r.error });
  }
  const exitoPrimeraRonda = primeraRonda.find(r => r.text);
  if (exitoPrimeraRonda) return exitoPrimeraRonda.text!;

  // Groq y Claude como respaldo secuencial (Claude es de pago/estable, se deja
  // al final para no gastarlo si algo gratuito ya funcionó).
  const groqRes = await intentarGroq(prompt, maxTokens);
  attempts?.push({ provider: groqRes.provider, configured: groqRes.configured, error: groqRes.error });
  if (groqRes.text) return groqRes.text;

  const claudeRes = await intentarClaude(prompt, maxTokens);
  attempts?.push({ provider: claudeRes.provider, configured: claudeRes.configured, error: claudeRes.error });
  if (claudeRes.text) return claudeRes.text;

  // OpenAI (si hay OPENAI_API_KEY), con su tope diario de consultas.
  const { openaiTexto, openaiConfigurado } = await import("./openaiService");
  if (openaiConfigurado()) {
    const o = await openaiTexto(prompt, maxTokens).catch((e: any) => ({ ok: false as const, motivo: e?.message || String(e) }));
    attempts?.push({ provider: "openai", configured: true, error: o.ok ? undefined : (o as any).motivo });
    if (o.ok) return o.texto;
  } else attempts?.push({ provider: "openai", configured: false });

  // Último recurso: la clave gratuita de Gemini reservada para videos (otro proyecto
  // de Google, con su propia cuota). Solo se usa si todo lo anterior falló.
  const respaldo = await intentarGeminiRespaldo(prompt, maxTokens);
  attempts?.push({ provider: "gemini-respaldo", configured: respaldo.configured, error: respaldo.error });
  if (respaldo.text) return respaldo.text;

  return null;
}

async function intentarGeminiRespaldo(prompt: string, maxTokens: number): Promise<{ configured: boolean; text?: string; error?: string }> {
  const key = process.env.GEMINI_VIDEO_API_KEY;
  if (!key || key === process.env.GEMINI_API_KEY) return { configured: false };
  let ultimo = "";
  for (const model of ["gemini-2.5-flash", "gemini-2.5-flash-lite"]) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: Math.max(maxTokens, 2048), temperature: 0.15 }
        }),
        signal: AbortSignal.timeout(60000)
      });
      if (!res.ok) { ultimo = `${model} HTTP ${res.status}: ${(await res.text().catch(() => "")).slice(0, 120)}`; continue; }
      const data: any = await res.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || "").join("").trim();
      if (text) return { configured: true, text };
      ultimo = `${model}: respuesta vacía`;
    } catch (e: any) {
      ultimo = `${model}: ${e?.message || e}`;
    }
  }
  return { configured: true, error: ultimo };
}

export async function responderCopilotoLegislativo(params: {
  mensaje: string;
  contextoBoletin?: string;
  contextoComision?: string;
  historial?: { role: "user" | "assistant"; content: string }[];
}): Promise<{ respuesta: string; sugerencias: string[]; fuente: "ia" | "fallback" }> {
  const { mensaje, contextoBoletin, contextoComision, historial = [] } = params;

  const prompt = `Eres el "Copiloto Legislativo", un asistente experto en técnica legislativa, derecho parlamentario y transparencia del Congreso Nacional de Chile.
Tu misión es explicar con claridad técnica, objetiva y sobria el proceso legislativo, el estado de los proyectos de ley (boletines), el rol de las comisiones, quórums requeridos y antecedentes comparados.

Contexto actual del usuario:
- Boletín en pantalla: ${contextoBoletin || "No especificado"}
- Comisión en pantalla: ${contextoComision || "No especificado"}

Pregunta del usuario:
"${mensaje}"

Instrucciones:
1. Responde de forma directa, sobria y técnicamente rigurosa (máximo 160 palabras).
2. Si el usuario pregunta por quórums, cita el artículo correspondiente (ej. Art. 66 o Art. 127 de la CPR).
3. Utiliza formato Markdown limpio (viñetas cortas y negritas en conceptos clave).
4. No inventes artículos ni resultados de votaciones inexistentes.

Responde únicamente con el texto de la respuesta.`;

  const textoIA = await generarContenidoUniversalIA(prompt, 800);
  if (textoIA) {
    return {
      respuesta: textoIA,
      sugerencias: [
        "¿Cuáles son los plazos según la urgencia vigente?",
        "¿Qué quórum se requiere para aprobar este proyecto?",
        "¿Qué ministerios están involucrados?"
      ],
      fuente: "ia"
    };
  }

  // High-fidelity fallback for Copilot
  let respuestaFallback = `El proceso legislativo chileno contempla distintas etapas constitucionales (Primer Trámite, Segundo Trámite, Comisión Mixta y Promulgación). `;
  if (contextoBoletin) {
    respuestaFallback += `Para el **Boletín ${contextoBoletin}**, puedes revisar el desglose del hemiciclo en la pestaña *Simulador de Quórum*, las diferencias de redacción en el *Comparador de Textos* o descargar la *Ficha Ejecutiva* formal con antecedentes oficiales.`;
  } else {
    respuestaFallback += `Puedes explorar el catálogo de proyectos vigentes, las citaciones en vivo de comisiones o buscar antecedentes en la sección de *Legislación Comparada*.`;
  }

  return {
    respuesta: respuestaFallback,
    sugerencias: [
      "¿Cómo funciona una Comisión Mixta?",
      "¿Qué diferencia hay entre Moción y Mensaje?",
      "¿Cómo se calculan las 4/7 partes?"
    ],
    fuente: "fallback"
  };
}

export function getAIProvidersStatus() {
  return {
    gemini: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"),
    groq: Boolean(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== "MY_GROQ_API_KEY"),
    openrouter: Boolean(process.env.OPENROUTER_API_KEY && process.env.OPENROUTER_API_KEY !== "MY_OPENROUTER_API_KEY"),
    cerebras: Boolean(process.env.CEREBRAS_API_KEY && process.env.CEREBRAS_API_KEY !== "MY_CEREBRAS_API_KEY"),
    claude: Boolean(process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== "MY_ANTHROPIC_API_KEY" && !isClaudeQuotaExceeded),
    claudeQuotaExceeded: isClaudeQuotaExceeded
  };
}

/**
 * A diferencia de getAIProvidersStatus (que solo mira si la variable de
 * entorno existe y no es el placeholder de .env.example), esto hace una
 * llamada real y minima a cada proveedor configurado para confirmar que la
 * clave efectivamente funciona. Se detecto en produccion que una clave podia
 * "verse" configurada (no vacia, no el placeholder) y aun asi ser invalida
 * (401 real de la API) -- getAIProvidersStatus no puede distinguir eso.
 */
export async function testearProveedoresIAReal(): Promise<Record<string, { configured: boolean; ok: boolean; error?: string }>> {
  const promptTrivial = 'Responde solo con: {"ok":true}';
  const [gemini, openrouter, cerebras, groq, claude] = await Promise.all([
    intentarGemini(promptTrivial, 30),
    intentarOpenRouter(promptTrivial, 30),
    intentarCerebras(promptTrivial, 30),
    // Groq: se le da más presupuesto porque el modelo por defecto (gpt-oss, de
    // razonamiento) puede consumir tokens en pensar antes de responder.
    intentarGroq(promptTrivial, 200),
    intentarClaude(promptTrivial, 30)
  ]);
  const toResult = (r: ProviderRunResult) => ({ configured: r.configured, ok: !!r.text, error: r.error });
  return {
    gemini: toResult(gemini),
    openrouter: toResult(openrouter),
    cerebras: toResult(cerebras),
    groq: toResult(groq),
    claude: toResult(claude)
  };
}

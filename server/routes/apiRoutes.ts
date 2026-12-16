import { instalarCredencialFirestore, tokenNavegador, cuentaServicio, problemaCuenta, tokenAcceso } from "../services/credencialGoogle";
instalarCredencialFirestore();
import { sincronizarRegistroSesiones, sesionesRegistradasDeBoletin, sesionesRegistradasDeComision } from "../services/registroSesionesService";
import { exigirSesion, credencialesValidas, fijarSesion, cerrarSesion, sesionActual, authConfigurada, demasiadosIntentos, registrarFallo, limpiarFallos } from "../services/authService";
import { generarInformeSesion } from "../services/informeSesionService";
import { pasoTranscripcionAutomatica, estadoTranscripcionAutomatica, pasoEncadenado, leerControl, fijarControl, siguientePaso } from "../services/transcripcionAutomaticaService";
import { resumenComisionesBoletin } from "../services/resumenBoletinService";
import { construirHistorial } from "../services/historialService";
import { contextoRuta } from "../services/usoFirestore";
import { importarActaCamara, importarSesionCamara, sesionesActasCamaraDeComision, importarDocumentosCamara, documentosCamaraDeComision } from "../services/actasCamaraService";
import { procesarPresentacionesPendientes } from "../services/senadoService";
import { salaSemana, importarTablaSenado, sincronizarSala, sesionesSalaDeBoletin } from "../services/salaService";
import { discusionDeProyecto } from "../services/discusionService";
import { construirResumenSesion } from "../services/resumenSesionService";
import { Router, Request, Response, text as expressText } from "express";
import { Proyecto, Comision, Alerta } from "../../src/types";
import { 
  TODAS_COMISIONES_DETALLE, 
  DIPUTADOS_COMISIONES_DETALLE, 
  SENADO_COMISIONES_DETALLE, 
  searchComisionesAutocomplete,
  findComisionMetaById,
  generateFullComisionData
} from "../../src/data/comisionesData";
import { performUnifiedSearch } from "../../src/utils/searchEngine";
import { resolveProyecto, getAllMasterProyectos, registrarIndiceOficial, indiceOficialRegistrado } from "../../src/utils/proyectosResolver";
/** Registra (una vez por instancia) el listado oficial de proyectos de la Cámara como base de búsqueda. */
async function asegurarIndiceOficial() {
  if (indiceOficialRegistrado()) return;
  try { const { indiceProyectos } = await import("../services/relacionadosService"); registrarIndiceOficial((await indiceProyectos()).items as any); }
  catch { /* sin listado: se usa lo demás (Senado en vivo, listas por comisión) */ }
}
import { compareSesionesDesc, isSessionDatePassed, mergeSesionesDuplicadas } from "../../src/utils/dateUtils";
import {
  fetchProyectoFromSenado,
  fetchProyectosListadoFromSenado,
  listadoToProyecto,
  cleanBulletinNumber,
  fetchSenadoComisionesIntegrantesLive,
  fetchSenadoComisionProyectosLive,
  fetchSenadoCitacionesLive,
  estadoCitacionesSenado,
  fetchTextoInformeDocx,
  estimarQuorum,
  estimarFichaTecnica,
  estimarOrigenDetalle,
  fichaEjecutivaProyecto,
  textoMensajeMocion,
  determinarQuorumProyecto,
  resumenPasoComision,
  importarCitacionesSenado,
  importarSesionesSenado,
  sesionesSenadoDeComision,
  detalleSesionSenado,
  importarDetallesSesionesSenado
} from "../services/senadoService";
import {
  getTodasComisiones,
  fetchComisionesCamaraReal,
  fetchCamaraCitacionesSemanalesLive,
  fetchCamaraProyectoOficial,
  fetchCamaraVotacionDetalle,
  estadoCitacionesCamara,
  importarCitacionesCamara,
  importarResultadosCamara,
  SENADO_COMISIONES_REALES,
  DIPUTADOS_COMISIONES_REALES
} from "../services/camaraService";
import { sesionesCamaraDeComision, videosSenadoPorFecha } from "../services/sesionesCamaraService";
import { buscarVideosSesion, detallesVideos, analizarParteVideo, transcribirParteVideo, youtubeApiConfigurada, YouTubeNoConfigurado, SEGUNDOS_POR_PARTE, SEGUNDOS_POR_PARTE_TRANSCRIPCION } from "../services/youtubeService";
import { fetchIndiceInformesFinancieros, informesFinancierosDeBoletin, resumirInformeFinanciero, claveBoletinIF, resumenConsolidadoInformesFinancieros } from "../services/dipresService";
import { 
  buscarDerechoComparado, 
  ResultadoComparado, 
  extraerPuntosHeuristicos, 
  fetchTextoFuente,
  fetchTextoFuenteConProveniencia,
  fetchTextoNormaLeyChileCompleto,
  buscarChile,
  buscarLeyChilePorNumero,
  LEYCHILE_API_KEY,
  fetchConTimeout,
  leyVigenteLeyChile,
  numeroLeyEn,
  leyModificadaEnMensaje
} from "../services/comparadoService";
import { 
  getOWIDTopics, 
  getOWIDIndicator,
  getAllOWIDIndicators
} from "../services/publicDataService";
import { getIndicadoresVivos } from "../services/bancoMundialService";
import { getIneVigente } from "../services/ineVigenteService";
import { ckanDataset, muestraCsv } from "../services/datosAbiertosService";
import { validarEnlaces, cruzarBoletin, type EntradaCruce } from "../services/cruceBoletinService";
import { 
  getFAOGroupsAndDomains, 
  queryFAOData 
} from "../services/faoService";
import { 
  getServelPresidenciales, 
  getServelPlebiscitos, 
  getServelParticipacionRegional 
} from "../services/servelService";
import { 
  getMineducCatalog 
} from "../services/mineducService";
import { 
  getCeadCatalog 
} from "../services/ceadService";
import { 
  getIneCatalog 
} from "../services/ineService";
import { 
  getSernapescaCatalog 
} from "../services/sernapescaService";
import {
  generarContenidoUniversalIA,
  responderCopilotoLegislativo,
  getAIProvidersStatus,
  testearProveedoresIAReal,
  safeJsonParse,
  rescatarObjetosJson,
  AIProviderAttempt
} from "../services/aiService";
import { cache } from "../services/cacheService";
import {
  obtenerDatos,
  guardarImportacion,
  restablecerDemo,
  parsearInvestigacionesCsv,
  parsearAsignacionesCsv,
  detectarConexiones,
  semanaActual,
  normalizarBoletin,
  enmascarar,
  PLANTILLA_CSV
} from "../services/pizarraService";

export const apiRouter = Router();
// Cada petición queda etiquetada con su ruta, para contar qué gasta las lecturas de Firestore.
apiRouter.use((req, _res, next) => contextoRuta.run(req.path, next));

// ----------------------------------------------------------------------------
// Ingreso: toda la API exige sesión, salvo las rutas con protección propia (ver authService.rutaPublica).
// ----------------------------------------------------------------------------
apiRouter.get("/auth/estado", async (req: Request, res: Response) => {
  const s = sesionActual(req);
  const conf = authConfigurada();
  res.setHeader("Cache-Control", "no-store");
  let debeCambiar = false;
  if (s && s.r === "analista" || s && s.u.includes("@")) {
    const { obtenerUsuario } = await import("../services/usuariosService");
    const u = await obtenerUsuario(s.u).catch(() => null);
    if (u && !u.activo) { cerrarSesion(req, res); return res.json({ autenticado: false, usuario: null, configurado: conf.ok, falta: conf.falta }); }
    debeCambiar = !!u?.debeCambiar;
  }
  res.json({ autenticado: !!s, usuario: s?.u || null, nombre: s?.n || null, rol: s?.r || null, debeCambiar, configurado: conf.ok, falta: conf.falta });
});
apiRouter.post("/auth/ingresar", async (req: Request, res: Response) => {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (!authConfigurada().ok) return res.status(503).json({ ok: false, error: `Ingreso no configurado en el servidor (falta ${authConfigurada().falta.join(", ")} en Vercel).` });
  if (demasiadosIntentos(ip)) return res.status(429).json({ ok: false, error: "Demasiados intentos. Espere 15 minutos." });
  const { usuario, clave } = (req.body || {}) as { usuario?: string; clave?: string };
  const nombreUsuario = String(usuario || "").trim().toLowerCase();
  // 1) Cuenta de administración (variables de entorno). 2) Cuentas creadas en la app.
  if (credencialesValidas(nombreUsuario, String(clave || ""))) {
    limpiarFallos(ip);
    fijarSesion(req, res, nombreUsuario, { r: "admin", n: "Administración" });
    return res.json({ ok: true });
  }
  const { validarIngreso } = await import("../services/usuariosService");
  const u = await validarIngreso(nombreUsuario, String(clave || "")).catch(() => null);
  if (!u) {
    registrarFallo(ip);
    await new Promise((r) => setTimeout(r, 800));
    return res.status(401).json({ ok: false, error: "Usuario o contraseña incorrectos." });
  }
  limpiarFallos(ip);
  fijarSesion(req, res, u.correo, { r: u.rol, n: u.nombre });
  res.json({ ok: true, debeCambiar: u.debeCambiar });
});
apiRouter.post("/auth/salir", (req: Request, res: Response) => { cerrarSesion(req, res); res.json({ ok: true }); });
apiRouter.use(exigirSesion);

// ----------------------------------------------------------------------------
// Usuarios: cambio de contraseña propia y administración de cuentas (solo rol admin).
// ----------------------------------------------------------------------------
const soloAdmin = (req: Request, res: Response): boolean => {
  const s = sesionActual(req);
  if (s?.r === "admin") return true;
  res.status(403).json({ ok: false, error: "Solo un administrador puede administrar usuarios." });
  return false;
};
apiRouter.post("/auth/cambiar-clave", async (req: Request, res: Response) => {
  const s = sesionActual(req);
  if (!s || !s.u.includes("@")) return res.status(400).json({ ok: false, error: "La cuenta de administración cambia su contraseña en las variables de Vercel." });
  try {
    const { cambiarClave } = await import("../services/usuariosService");
    await cambiarClave(s.u, String(req.body?.actual || ""), String(req.body?.nueva || ""));
    res.json({ ok: true });
  } catch (err: any) { res.status(400).json({ ok: false, error: err?.message || String(err) }); }
});
apiRouter.get("/usuarios", async (req: Request, res: Response) => {
  if (!soloAdmin(req, res)) return;
  try { const { listarUsuarios } = await import("../services/usuariosService"); res.json({ usuarios: await listarUsuarios() }); }
  catch (err: any) { res.status(500).json({ usuarios: [], error: err?.message || String(err) }); }
});
apiRouter.post("/usuarios", async (req: Request, res: Response) => {
  if (!soloAdmin(req, res)) return;
  if (process.env.USUARIOS_ACTIVOS !== "true") return res.status(403).json({ ok: false, error: "La creación de usuarios está en pausa (USUARIOS_ACTIVOS no está activado en Vercel)." });
  try {
    const { crearUsuario } = await import("../services/usuariosService");
    const r = await crearUsuario({ correo: String(req.body?.correo || ""), nombre: String(req.body?.nombre || ""), rol: req.body?.rol === "admin" ? "admin" : "analista" }, sesionActual(req)?.u || "");
    res.setHeader("Cache-Control", "no-store");
    res.json({ ok: true, ...r });
  } catch (err: any) { res.status(400).json({ ok: false, error: err?.message || String(err) }); }
});
apiRouter.post("/usuarios/:correo", async (req: Request, res: Response) => {
  if (!soloAdmin(req, res)) return;
  try {
    const m = await import("../services/usuariosService");
    const correo = String(req.params.correo || "");
    if (correo === sesionActual(req)?.u && (req.body?.activo === false || req.body?.rol === "analista")) return res.status(400).json({ ok: false, error: "No puede desactivarse ni quitarse el rol de administrador a sí mismo." });
    if (req.body?.restablecer) { res.setHeader("Cache-Control", "no-store"); return res.json({ ok: true, claveTemporal: await m.restablecerClave(correo) }); }
    await m.actualizarUsuario(correo, { activo: req.body?.activo, rol: req.body?.rol, nombre: req.body?.nombre });
    res.json({ ok: true });
  } catch (err: any) { res.status(400).json({ ok: false, error: err?.message || String(err) }); }
});

// Express 4 no captura las excepciones de handlers async: si safeJsonParse (u otra
// cosa) lanza porque la IA respondió texto que no es JSON, la petición quedaba
// abierta para siempre (el cliente veía el botón en "Generando..." indefinidamente).
// Este envoltorio convierte cualquier excepción en un 500 JSON inmediato.
for (const metodo of ["get", "post", "put", "delete", "patch"] as const) {
  const original = (apiRouter as any)[metodo].bind(apiRouter);
  (apiRouter as any)[metodo] = (ruta: any, ...handlers: any[]) =>
    original(
      ruta,
      ...handlers.map((h) =>
        typeof h === "function" && h.length < 4
          ? (req: Request, res: Response, next: any) =>
              Promise.resolve(h(req, res, next)).catch((err: any) => {
                console.error(`[apiRouter] Error no controlado en ${metodo.toUpperCase()} ${req.path}:`, err?.message || err);
                if (!res.headersSent) res.status(500).json({ error: err?.message || "Error interno del servidor" });
              })
          : h
      )
    );
}

const liveDiscoveredProyectos: Proyecto[] = [];

// ============================================================================
// 1. HEALTH & CONNECTIVITY MONITOR
// ============================================================================
apiRouter.get("/health", async (req: Request, res: Response) => {
  // getAIProvidersStatus solo mira si la variable de entorno existe y no es
  // el placeholder de .env.example -- una clave puede "verse" configurada y
  // aun asi ser invalida (401 real de la API). ?real=true hace una llamada
  // minima real a cada proveedor para confirmarlo (mas lento, se deja opt-in
  // para no encarecer/demorar cada chequeo rutinario de salud).
  const aiStatus = req.query.real === "true" ? await testearProveedoresIAReal() : getAIProvidersStatus();
  const cacheStats = cache.getStats();

  let senadoOk = false;
  let camaraOk = false;
  let leychileOk = false;

  try {
    const sRes = await fetch("https://tramitacion.senado.cl/wspublico/tramitacion.php?boletin=16621", {
      signal: AbortSignal.timeout(3500)
    });
    senadoOk = sRes.ok;
  } catch {
    senadoOk = false;
  }

  try {
    const cRes = await fetch("https://opendata.camara.cl/wscamaradiputados.asmx/getComisiones_Vigentes", {
      signal: AbortSignal.timeout(3500)
    });
    camaraOk = cRes.ok;
  } catch {
    camaraOk = false;
  }

  try {
    const keyParam = LEYCHILE_API_KEY ? `&key=${encodeURIComponent(LEYCHILE_API_KEY)}` : "";
    const lRes = await fetch(`https://www.leychile.cl/Consulta/obtxml?opt=61&cadena=trabajo&cantidad=1${keyParam}`, {
      signal: AbortSignal.timeout(3500)
    });
    leychileOk = lRes.ok;
  } catch {
    leychileOk = false;
  }

  res.json({
    status: "online",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    apis: {
      senadoWSPublico: senadoOk ? "operativo" : "latencia/degradado",
      camaraOpenData: camaraOk ? "operativo" : "latencia/degradado",
      bcnLeyChile: leychileOk ? "operativo (API Autenticada)" : "latencia/degradado"
    },
    aiProviders: aiStatus,
    cache: cacheStats,
    // Diagnostico temporal: nombres de variables de entorno relevantes que
    // realmente llegan a la funcion en runtime (nunca sus valores), para
    // descartar un problema de nombre/scope al configurarlas en Vercel.
    envVarNames: Object.keys(process.env).filter(k =>
      /API_KEY|GEMINI|GROQ|OPENROUTER|ANTHROPIC/i.test(k)
    ).sort()
  });
});

// ============================================================================
// 2. PROYECTOS & BOLETINES
// ============================================================================
apiRouter.get("/proyectos", async (req: Request, res: Response) => {
  const { query, estado, camara, materia, urgencia, origen, solo_vigentes, con_if, activos, fase, page = 1, limit = 10 } = req.query;

  await asegurarIndiceOficial();
  const masterProyectos = getAllMasterProyectos();
  const listadoSenado = await fetchProyectosListadoFromSenado();
  const proyectosSenado = listadoSenado.map(listadoToProyecto);

  const byId = new Map<string, Proyecto>();
  for (const p of masterProyectos) byId.set(cleanBulletinNumber(p.id), p);
  for (const p of proyectosSenado) byId.set(cleanBulletinNumber(p.id), p);
  for (const p of liveDiscoveredProyectos) byId.set(cleanBulletinNumber(p.id), p);
  // Fichas oficiales del Senado guardadas por la extensión: completan estado, etapa, urgencia, autores y comisión.
  try {
    const { resumenesFichas } = await import("../services/fichasProyectoService");
    const fichas = await resumenesFichas();
    if (fichas.size) for (const [k, p] of byId) {
      const f = fichas.get(String(p.id || "").replace(/\./g, ""));
      if (!f) continue;
      const vacio = (v?: string) => !v || /^(no informad|sin informaci)/i.test(v);
      byId.set(k, { ...p, titulo: f.titulo || p.titulo, estado: vacio(p.estado) ? f.estado || p.estado : p.estado, etapa: vacio(p.etapa) ? f.etapa || p.etapa : p.etapa, subetapa: (p as any).subetapa || f.subetapa, urgencia: vacio(p.urgencia) ? f.urgencia || p.urgencia : p.urgencia, autores: vacio(p.autores) ? f.autores || p.autores : p.autores, comisionActual: vacio(p.comisionActual) ? f.comisionActual || p.comisionActual : p.comisionActual } as Proyecto);
    }
  } catch { /* sin fichas guardadas: queda el listado */ }

  // Comisión de ingreso según el sufijo oficial del número de boletín (convención de la Cámara y el Senado).
  {
    const { MATERIA_COMISION_MAP } = await import("../../src/utils/proyectosResolver");
    for (const [k, p] of byId) {
      if (p.materia && !/^(no informad|sin clasificar)/i.test(p.materia)) continue;
      const suf = (String(p.id).split("-")[1] || "").padStart(2, "0");
      const m = MATERIA_COMISION_MAP[suf];
      if (m) byId.set(k, { ...p, materia: m.materia });
    }
  }

  let filtered = Array.from(byId.values());

  if (solo_vigentes === "true") {
    filtered = filtered.filter(p => !p.estado.toLowerCase().includes("archivado") && !p.estado.toLowerCase().includes("rechazado"));
  }

  // Solo proyectos con informe financiero de la DIPRES.
  if (con_if === "true") {
    try {
      const indice = await fetchIndiceInformesFinancieros();
      const conIF = new Set(indice.flatMap(i => i.boletines.map(claveBoletinIF)));
      filtered = filtered.filter(p => conIF.has(claveBoletinIF(p.id)));
    } catch {
      filtered = [];
    }
  }

  if (query) {
    const q = String(query).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const digits = String(query).replace(/[^0-9]/g, "");
    
    if (/^[\d.\-\s]+$/.test(String(query).trim()) && digits.length >= 3) {
      try {
        const liveP = await fetchProyectoFromSenado(digits);
        if (liveP && !filtered.some(p => cleanBulletinNumber(p.id) === cleanBulletinNumber(liveP.id))) {
          filtered.unshift(liveP);
        }
      } catch (e) {}
    }

    // Búsqueda por tema: palabras del título sin importar orden, acentos ni plurales ("perros asilvestrados"),
    // y leyes o códigos que el título dice modificar ("Ley 18.455", "Código del Trabajo"). Ordena por relevancia.
    const esBoletin = /^[\d.\-\s]+$/.test(String(query).trim()) && digits.length >= 3;
    const { terminos, normasEnTitulo } = await import("../services/relacionadosService");
    const normasQ = esBoletin ? [] : normasEnTitulo(String(query));
    const palabrasQ = esBoletin ? [] : terminos(String(query).replace(/\bley\s*(n[°º.]?\s*)?\d{1,2}\.?\d{3}\b/gi, " "));
    const sinAcento = (t: string) => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const df = new Map<string, number>();
    const terminosDe = new Map<Proyecto, string[]>();
    if (palabrasQ.length) {
      for (const p of filtered) { const t = terminos(`${p.titulo || ""} ${p.materia || ""}`); terminosDe.set(p, t); for (const w of t) df.set(w, (df.get(w) || 0) + 1); }
    }
    const N = filtered.length || 1;
    const idf = (w: string) => Math.log((N + 1) / ((df.get(w) || 0) + 1)) + 1;
    const puntaje = new Map<Proyecto, number>();
    filtered = filtered.filter(p => {
      const idDigitos = (p.id || "").replace(/[^0-9]/g, "");
      if (esBoletin) return idDigitos.startsWith(digits.slice(0, Math.max(3, Math.min(digits.length, idDigitos.length))));
      let pts = 0;
      if (normasQ.length) {
        const normasP = normasEnTitulo(p.titulo || "");
        // "Código del Trabajo teletrabajo" también calza con "Código del Trabajo": basta que una norma empiece con la otra.
        if (!normasQ.every((n) => normasP.some((m) => n === m || n.startsWith(`${m} `) || m.startsWith(`${n} `)))) return false;
        pts += 50;
      }
      if (palabrasQ.length) {
        const t = terminosDe.get(p) || [];
        const hallada = (w: string) => t.find((x) => x === w || (w.length >= 4 && (x.startsWith(w) || w.startsWith(x) && x.length >= 4)));
        const encontradas = palabrasQ.map(hallada);
        if (encontradas.some((x) => !x)) {
          // Sin todas las palabras en el título: vale si el texto aparece tal cual en autores o resumen.
          if (sinAcento(`${p.autores || ""} ${p.resumen || ""} ${p.id || ""}`).includes(q)) { pts += 1; } else return false;
        } else pts += encontradas.reduce((sum, x) => sum + idf(x!), 0);
        if (sinAcento(p.titulo || "").includes(q)) pts += 10;
      } else if (!normasQ.length) {
        if (!sinAcento(`${p.id} ${p.titulo} ${p.resumen} ${p.autores} ${p.materia}`).includes(q)) return false;
        pts += 1;
      }
      puntaje.set(p, pts);
      return true;
    });
    if (!esBoletin) filtered.sort((x, y) => (puntaje.get(y) || 0) - (puntaje.get(x) || 0) || String(y.fechaIngreso || "").localeCompare(String(x.fechaIngreso || "")));
  }

  if (estado && estado !== "Todos") {
    filtered = filtered.filter(p => p.estado.toLowerCase() === String(estado).toLowerCase());
  }

  // Fase oficial según la ficha de tramitación (etapa y subetapa del Senado). Sin ficha: no se clasifica.
  if (fase && fase !== "Todas") {
    const { faseOficial } = await import("../services/fichasProyectoService");
    filtered = filtered.filter(p => faseOficial(p.etapa, (p as any).subetapa) === String(fase));
  }

  // Solo proyectos tratados en comisión en los últimos N días (registro oficial), del más reciente al más antiguo.
  const diasActivos = Number(activos) || 0;
  if (diasActivos > 0) {
    try {
      const { actividadReciente } = await import("../services/fichasProyectoService");
      const act = await actividadReciente();
      const d = new Date(Date.now() - diasActivos * 86400000);
      const desde = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const ultima = (p: Proyecto) => act.get(String(p.id || "").replace(/\./g, "")) || "";
      filtered = filtered.filter(p => ultima(p) >= desde).map(p => ({ ...p, ultimaSesion: ultima(p) } as any)).sort((a: any, b: any) => b.ultimaSesion.localeCompare(a.ultimaSesion));
    } catch { filtered = []; }
  }

  if (camara && camara !== "Todas") {
    filtered = filtered.filter(p => p.camaraOrigen.toLowerCase() === String(camara).toLowerCase());
  }

  if (materia && materia !== "Todas") {
    filtered = filtered.filter(p => (p.materia || "") === String(materia));
  }

  if (urgencia && urgencia !== "Todas") {
    filtered = filtered.filter(p => p.urgencia.toLowerCase().includes(String(urgencia).toLowerCase()));
  }

  if (origen && origen !== "Todos") {
    const oLower = String(origen).toLowerCase();
    filtered = filtered.filter(p => {
      const tipo = p.origenDetalle?.tipo?.toLowerCase() || p.iniciativa.toLowerCase();
      if (oLower.includes("mensaje") || oLower.includes("ejecutivo") || oLower.includes("presidente") || oLower.includes("ministerio")) {
        return tipo.includes("mensaje") || tipo.includes("ejecutivo");
      }
      if (oLower.includes("ciudadan") || oLower.includes("social") || oLower.includes("colectivo")) {
        return tipo.includes("ciudadan") || tipo.includes("social") || tipo.includes("colectivo");
      }
      if (oLower.includes("moci") || oLower.includes("parlamentar") || oLower.includes("diputad") || oLower.includes("senad")) {
        return tipo.includes("moci") || tipo.includes("parlamentar");
      }
      return true;
    });
  }

  // Orden por defecto: los ingresados más recientemente primero (la búsqueda y "activos" ya traen su propio orden).
  if (!query && !(Number(activos) > 0)) filtered.sort((x, y) => String(y.fechaIngreso || "").localeCompare(String(x.fechaIngreso || "")));

  const allProyectos = Array.from(byId.values());
  const estadosCount = {
    enDiscusion: allProyectos.filter(p => p.estado === "En discusión").length,
    enSala: allProyectos.filter(p => p.estado.toLowerCase().includes("sala")).length,
    enEstudio: allProyectos.filter(p => p.estado.toLowerCase().includes("comisión") || p.estado.toLowerCase().includes("comision")).length,
    aprobadoGeneral: allProyectos.filter(p => p.estado === "Publicado como Ley").length,
    otros: 0,
    totalRepresentativo: allProyectos.length
  };
  estadosCount.otros = Math.max(
    0,
    allProyectos.length - estadosCount.enDiscusion - estadosCount.enSala - estadosCount.enEstudio - estadosCount.aprobadoGeneral
  );

  const materiaCounts = new Map<string, number>();
  for (const p of allProyectos) {
    materiaCounts.set(p.materia, (materiaCounts.get(p.materia) || 0) + 1);
  }
  const materiasTodas = Array.from(materiaCounts.entries()).map(([nombre, cuenta]) => ({ nombre, cuenta })).sort((a, b) => b.cuenta - a.cuenta);
  const estadoCounts = new Map<string, number>();
  for (const p of allProyectos) if (p.estado && !/^(no informad|sin informaci)/i.test(p.estado)) estadoCounts.set(p.estado, (estadoCounts.get(p.estado) || 0) + 1);
  const estadosDisponibles = Array.from(estadoCounts.entries()).map(([nombre, cuenta]) => ({ nombre, cuenta })).sort((a, b) => b.cuenta - a.cuenta).slice(0, 20);
  const materiasPrincipales = Array.from(materiaCounts.entries())
    .map(([nombre, cuenta]) => ({ nombre, cuenta }))
    .sort((a, b) => b.cuenta - a.cuenta)
    .slice(0, 6);

  const pageNum = Math.max(1, parseInt(String(page)) || 1);
  const limitNum = Math.max(1, Math.min(100, parseInt(String(limit)) || 10));
  const total = filtered.length;
  const totalPages = Math.ceil(total / limitNum) || 1;
  const pagedResultados = filtered.slice((pageNum - 1) * limitNum, pageNum * limitNum);

  res.json({
    total,
    page: pageNum,
    limit: limitNum,
    totalPages,
    resultados: pagedResultados,
    stats: {
      estados: estadosCount,
      materiasPrincipales,
      materias: materiasTodas,
      estadosDisponibles
    }
  });
});

apiRouter.get("/proyecto/:id", async (req: Request, res: Response) => {
  const idParam = req.params.id;
  const forceSync = req.query.force_sync === "true";
  const idClean = cleanBulletinNumber(idParam);

  let proyecto: Proyecto | undefined = liveDiscoveredProyectos.find(p => cleanBulletinNumber(p.id) === idClean);

  // Ficha oficial del Senado guardada por la extensión en los últimos 3 días: se usa sin esperar al Senado,
  // que desde Vercel suele no responder (y la espera haría que la app se rinda antes).
  if (!proyecto && !forceSync) {
    const { fichaGuardada } = await import("../services/fichasProyectoService");
    const f = await fichaGuardada(idParam).catch(() => null);
    if (f && Date.now() - Date.parse(f.actualizado) < 3 * 86400000) proyecto = { ...f.proyecto, fichaActualizada: f.actualizado } as any;
  }

  if (!proyecto || forceSync) {
    // Tomar solo el número de boletín antes del guión (p. ej. "17006" de
    // "17.006-01"), no el ID completo sin puntos: incluir el sufijo de 2
    // dígitos del boletín hacía que IDs normales (con sufijo) quedaran en 7
    // dígitos y nunca pasaran este filtro, saltándose siempre la ficha real.
    const possibleBoletinMatch = idParam.split("-")[0].replace(/[^0-9]/g, "");
    if (possibleBoletinMatch.length >= 4 && possibleBoletinMatch.length <= 6) {
      if (forceSync) {
        cache.delete(`senado_proyecto_${possibleBoletinMatch}`);
      }
      const liveProy = await fetchProyectoFromSenado(possibleBoletinMatch);
      if (liveProy) {
        const existingIdx = liveDiscoveredProyectos.findIndex(p => cleanBulletinNumber(p.id) === idClean);
        if (existingIdx !== -1) {
          liveDiscoveredProyectos[existingIdx] = liveProy;
        } else {
          liveDiscoveredProyectos.unshift(liveProy);
        }
        proyecto = liveProy;
      }
    }
  }

  // Ficha oficial del Senado guardada por la extensión (el Senado no responde a Vercel).
  if (!proyecto) {
    const { fichaGuardada, solicitarFicha } = await import("../services/fichasProyectoService");
    const f = await fichaGuardada(idParam).catch(() => null);
    if (f) proyecto = { ...f.proyecto, fichaActualizada: f.actualizado } as any;
    else solicitarFicha(idParam).catch(() => undefined);
  }

  if (!proyecto) {
    proyecto = (await fetchProyectosListadoFromSenado()).map(listadoToProyecto).find(p => cleanBulletinNumber(p.id) === idClean);
  }

  // Sin ficha del Senado: se completa con el listado oficial de la Cámara (título, ingreso,
  // iniciativa, cámara de origen). Lo que el listado no trae queda "No informado".
  if (!proyecto || /^Boletín N°/.test(proyecto.titulo || "")) {
    await asegurarIndiceOficial();
    const delIndice = resolveProyecto(idParam);
    if (!proyecto) proyecto = delIndice;
    else if (!/^Boletín N°/.test(delIndice.titulo || "")) {
      proyecto = { ...proyecto, titulo: delIndice.titulo, fechaIngreso: proyecto.fechaIngreso || delIndice.fechaIngreso, iniciativa: delIndice.iniciativa || proyecto.iniciativa, camaraOrigen: delIndice.camaraOrigen || proyecto.camaraOrigen };
    }
  }
  if (proyecto) {
    const sinInfo = (v?: string) => !v || /^sin informaci/i.test(v);
    proyecto = { ...proyecto, estado: sinInfo(proyecto.estado) ? "No informado" : proyecto.estado, etapa: sinInfo(proyecto.etapa) ? "No informado" : proyecto.etapa, comisionActual: sinInfo(proyecto.comisionActual) ? "No informada" : proyecto.comisionActual };
  }

  res.json(proyecto);
});

// Tabla comparativa real (texto original vs. modificaciones) a partir del
// informe de comisión efectivamente publicado, en vez del texto de ejemplo
// fabricado que se usaba antes. Requiere que exista un informe .docx real
// para la comisión pedida; si no existe, se informa explícitamente en vez de
// simular contenido.
// Pase temporal para que el navegador entre a Firestore (solo con sesión iniciada en la app).
apiRouter.get("/firebase/token", (req: Request, res: Response) => {
  const token = tokenNavegador((sesionActual(req) as any)?.u || "usuario");
  res.json(token ? { disponible: true, token } : { disponible: false, motivo: "Falta FIREBASE_SERVICE_ACCOUNT en Vercel." });
});
apiRouter.get("/firebase/estado", async (_req: Request, res: Response) => {
  const c = cuentaServicio();
  let acceso = "";
  if (c) acceso = await tokenAcceso().then((t) => (t ? "ok" : "sin token")).catch((e: any) => e?.message || String(e));
  // Prueba real de lectura (sin datos sensibles): muestra el error exacto si Firestore no responde.
  let lectura = "";
  try {
    const { conexionFirestore } = await import("../services/firestoreRest");
    const { base, key } = conexionFirestore();
    const r = await fetch(`${base}/fichas_proyecto_indice/estado?mask.fieldPaths=actualizado&key=${key}`, { signal: AbortSignal.timeout(10000) });
    lectura = r.ok ? "ok" : `HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`;
  } catch (e: any) { lectura = `error: ${e?.message || String(e)}`; }
  res.json({ cuentaServicio: !!c, correo: c ? c.client_email.replace(/^(.{3}).*(@.*)$/, "$1…$2") : null, accesoGoogle: c ? acceso : null, lectura, problema: c ? "" : problemaCuenta });
});

// Estado de las claves de IA (sin gastar consultas).
apiRouter.get("/ia/estado", async (_req: Request, res: Response) => {
  const { estadoOpenAI } = await import("../services/openaiService");
  const { clavesGemini } = await import("../services/geminiClaves");
  res.json({ gemini: { claves: clavesGemini(false).length, clavesVideo: clavesGemini(true).length }, openai: await estadoOpenAI() });
});

// Comisiones con su identificador del listado de tramitación (lo usa la extensión para leer las listas oficiales).
apiRouter.get("/comisiones/tramitacion-ids", async (_req: Request, res: Response) => {
  const { DIPUTADOS_COMISIONES_DETALLE, SENADO_COMISIONES_DETALLE } = await import("../../src/data/comisionesData");
  const lista = [
    ...(DIPUTADOS_COMISIONES_DETALLE as any[]).filter((c) => CAMARA_SLUG_TO_TRAMITACION_ID[c.id]).map((c) => ({ comisionId: `${c.prefix}${c.id}`, comiid: CAMARA_SLUG_TO_TRAMITACION_ID[c.id], nombre: c.nombre })),
    ...(SENADO_COMISIONES_DETALLE as any[]).filter((c) => /^\d+$/.test(String(c.senadoId || ""))).map((c) => ({ comisionId: `${c.prefix}${c.id}`, comiid: String(c.senadoId), nombre: c.nombre })),
  ];
  res.json({ comisiones: lista });
});
// Lista oficial de proyectos de una comisión, leída por la extensión en tramitacion.senado.cl (HTML de la página).
apiRouter.post("/comision/proyectos/importar", expressText({ type: "text/plain", limit: "5mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  const comisionId = String(body?.comisionId || "");
  if (!/^(cd|senado)-[a-z0-9-]+$/.test(comisionId) || !/^\d+$/.test(String(body?.comiid || ""))) return res.status(400).json({ ok: false, error: "Comisión no válida." });
  try {
    const { filasDesdeHtmlTramitacion } = await import("../services/senadoService");
    const filas = filasDesdeHtmlTramitacion(String(body?.html || ""));
    if (!filas.length) return res.status(422).json({ ok: false, error: "La página no trae proyectos legibles." });
    const { escribirDoc, leerDoc } = await import("../services/firestoreRest");
    // Cambios frente a la lista anterior (estado distinto o proyecto nuevo en la comisión): quedan como eventos
    // para las alertas. La primera lista de una comisión no genera eventos (no hay con qué comparar).
    const previo: any = await leerDoc(`proyectos_comision/${comisionId}`).catch(() => null);
    let eventos = 0;
    if (previo?.filas) {
      const antes = new Map<string, string>((JSON.parse(previo.filas) as any[]).map((f) => [f.boletin, f.estado]));
      const nombre = String(body?.nombre || comisionId);
      const fecha = new Date().toISOString();
      for (const f of filas) {
        const a = antes.get(f.boletin);
        if (a === f.estado) continue;
        if (eventos >= 50) break;
        await escribirDoc(`eventos_proyectos/${comisionId}_${f.boletin}_${fecha.slice(0, 10)}`, { boletin: f.boletin, comisionId, comision: nombre, tipo: a === undefined ? "ingreso" : "estado", antes: a || "", despues: f.estado, fecha }).catch(() => undefined);
        eventos++;
      }
    }
    await escribirDoc(`proyectos_comision/${comisionId}`, { filas: JSON.stringify(filas), comiid: String(body.comiid), actualizado: new Date().toISOString(), total: filas.length });
    await escribirDoc("registro_indice/proyectos_comision", { actualizado: new Date().toISOString() }).catch(() => undefined);
    res.json({ ok: true, proyectos: filas.length, eventos });
  } catch (err: any) { res.status(500).json({ ok: false, error: err?.message || String(err) }); }
});

// Transcripciones externas (Google Drive): estado y procesamiento de a un documento por llamada (informe con OpenAI).
apiRouter.get("/transcripcion/externa/estado", async (_req: Request, res: Response) => {
  try {
    const { listarDrive, leerEstado, debeRehacerse } = await import("../services/transcripcionExternaService");
    const [docs, estado] = await Promise.all([listarDrive(), leerEstado().catch(() => ({}))]);
    // Un informe antiguo que debe rehacerse se muestra como pendiente.
    res.json({ docs: docs.map((d) => { const e = (estado as any)[d.id]; return debeRehacerse(e) ? d : { ...d, ...e, detalle: e?.detalle || (e?.estado === "listo" ? `${e.intervenciones} intervenciones registradas` : undefined) }; }) });
  } catch (err: any) { res.status(500).json({ docs: [], error: err?.message || String(err) }); }
});
apiRouter.post("/transcripcion/externa/procesar", async (req: Request, res: Response) => {
  try { const { procesarSiguiente } = await import("../services/transcripcionExternaService"); res.json(await procesarSiguiente(req.query.doc ? String(req.query.doc) : undefined)); }
  catch (err: any) { res.status(500).json({ error: err?.message || String(err) }); }
});

// Salud de las fuentes: qué dato dejó de llegar y qué hacer.
apiRouter.get("/salud-fuentes", async (_req: Request, res: Response) => {
  try { const { saludFuentes } = await import("../services/saludFuentesService"); res.json(await saludFuentes()); }
  catch (err: any) { res.status(500).json({ fuentes: [], error: err?.message || String(err) }); }
});

// Urgencia vigente según la ficha oficial del Senado, para marcar sesiones destacadas en Inicio.
apiRouter.get("/proyectos/urgencias", async (req: Request, res: Response) => {
  try {
    const { resumenesFichas, boletinNormal } = await import("../services/fichasProyectoService");
    const fichas = await resumenesFichas();
    const lista = String(req.query.boletines || "").split(",").map(boletinNormal).filter(Boolean).slice(0, 300);
    const out: Record<string, string> = {};
    for (const b of lista) { const u = fichas.get(b)?.urgencia || ""; if (u && !/sin urgencia|no informad/i.test(u)) out[b] = u; }
    res.json({ urgencias: out, conFicha: fichas.size });
  } catch (err: any) { res.status(500).json({ urgencias: {}, error: err?.message || String(err) }); }
});

// Última sesión de comisión (registro oficial) de una lista de boletines: para "Mis proyectos".
apiRouter.get("/proyectos/actividad", async (req: Request, res: Response) => {
  try {
    const { actividadReciente, boletinNormal } = await import("../services/fichasProyectoService");
    const act = await actividadReciente();
    const lista = String(req.query.boletines || "").split(",").map(boletinNormal).filter(Boolean).slice(0, 100);
    res.json(Object.fromEntries(lista.map((b) => [b, act.get(b) || null])));
  } catch (err: any) { res.status(500).json({ error: err?.message || String(err) }); }
});

// Fichas de tramitación del Senado que la extensión debe traer (el Senado no responde a Vercel).
apiRouter.get("/proyectos/fichas/pendientes", async (req: Request, res: Response) => {
  try {
    const { boletinesPendientes } = await import("../services/fichasProyectoService");
    res.json(await boletinesPendientes(Number(req.query.n) || 60));
  } catch (err: any) { res.status(500).json({ boletines: [], error: err?.message || String(err) }); }
});
apiRouter.post("/proyectos/fichas/importar", expressText({ type: "text/plain", limit: "5mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  try {
    const { importarFicha } = await import("../services/fichasProyectoService");
    const r = await importarFicha(String(body?.boletin || ""), String(body?.xml || ""));
    res.status(r.ok ? 200 : 422).json(r);
  } catch (err: any) { res.status(500).json({ ok: false, error: err?.message || String(err) }); }
});

// Informe de sesión desde el acta oficial (sin video).
apiRouter.post("/sesion/informe-acta", async (req: Request, res: Response) => {
  try {
    const { generarInformeDesdeActa } = await import("../services/informeSesionService");
    const b = req.body || {};
    res.json(await generarInformeDesdeActa({ comision: String(b.comision || ""), fecha: String(b.fecha || ""), hora: b.hora ? String(b.hora) : undefined, tabla: Array.isArray(b.tabla) ? b.tabla.map(String) : [], boletines: Array.isArray(b.boletines) ? b.boletines.map(String) : [] }));
  } catch (err: any) { res.json({ disponible: false, motivo: err?.message || String(err) }); }
});

// Inventario de datos cargados (conteos y detalle por comisión).
apiRouter.get("/inventario", async (req: Request, res: Response) => {
  try { const { inventarioDatos } = await import("../services/inventarioService"); res.json(await inventarioDatos(req.query.forzar === "1")); }
  catch (err: any) { res.status(500).json({ error: err?.message || String(err) }); }
});

// Proyectos relacionados con un boletín (listado oficial de mociones y mensajes de la Cámara, sin IA).
apiRouter.get("/proyecto/:id/relacionados", async (req: Request, res: Response) => {
  try {
    const { proyectosRelacionados } = await import("../services/relacionadosService");
    res.json(await proyectosRelacionados(String(req.params.id).slice(0, 20), String(req.query.titulo || "").slice(0, 600) || undefined));
  } catch (err: any) { res.json({ disponible: false, motivo: `Listado oficial de la Cámara no disponible (${err?.message || err}).`, mismaNorma: [], materiaSimilar: [] }); }
});

// Texto vigente (LeyChile) de la ley que modifica un proyecto: ?ref=<"ley N° 18.455 sobre..." o nombre de la norma>.
apiRouter.get("/ley-vigente", async (req: Request, res: Response) => {
  let ref = String(req.query.ref || "").slice(0, 300);
  const boletin = String(req.query.boletin || "").split("-")[0].replace(/\D/g, "");
  let fuente = "título";
  // Sin número de ley en la referencia: se busca en el título oficial y, si no, en el texto del mensaje o moción.
  if (!numeroLeyEn(ref) && boletin.length >= 4) {
    const pr = await fetchProyectoFromSenado(boletin).catch(() => null);
    const enTitulo = numeroLeyEn(pr?.titulo || "");
    if (enTitulo) ref = `Ley ${enTitulo}`;
    else if (pr?.linkCongreso) {
      const enMensaje = leyModificadaEnMensaje((await textoMensajeMocion(pr.linkCongreso).catch(() => "")) || "");
      if (enMensaje) { ref = `Ley ${enMensaje}`; fuente = "texto del mensaje o moción"; }
    }
  }
  const r = await leyVigenteLeyChile(ref);
  res.json({ ...r, fuenteNumero: numeroLeyEn(ref) ? fuente : undefined });
});

apiRouter.get("/proyecto/:id/comparado", async (req: Request, res: Response) => {
  const idParam = req.params.id;
  const comisionNombre = String(req.query.comision || "").trim();
  const possibleBoletinMatch = idParam.split("-")[0].replace(/[^0-9]/g, "");

  if (possibleBoletinMatch.length < 4 || possibleBoletinMatch.length > 6) {
    return res.status(400).json({ disponible: false, razon: "Identificador de boletín inválido." });
  }

  const proyecto = await fetchProyectoFromSenado(possibleBoletinMatch);
  if (!proyecto) {
    return res.json({ disponible: false, razon: "No se pudo obtener la ficha oficial del proyecto." });
  }

  const normComision = comisionNombre.toLowerCase().replace(/^comisi[oó]n\s+de\s+/i, "");
  const docs = proyecto.documentos || [];
  const informes = docs
    .filter(d => d.tipo === "Informe" && d.url && (!normComision || d.titulo.toLowerCase().includes(normComision)))
    .sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
  const docsIndicaciones = docs.filter(d => d.url && /indicaci/i.test(d.titulo)).slice(0, 3);
  const informe = informes[0];

  // 1) Texto del mensaje o moción (columna base).
  const textoMensaje = await textoMensajeMocion(proyecto.linkCongreso || "");
  // 2) Texto del informe de la comisión seleccionada (si ya existe).
  const textoInforme = informe ? await fetchTextoInformeDocx(informe.url!) : null;
  // 3) Indicaciones presentadas (oficios del expediente), si las hay.
  const textosIndicaciones: { titulo: string; url: string; texto: string }[] = [];
  for (const d of docsIndicaciones) {
    const t = await fetchTextoInformeDocx(d.url!);
    if (t) textosIndicaciones.push({ titulo: d.titulo, url: d.url!, texto: t });
  }

  const base = {
    mensajeUrl: proyecto.linkCongreso,
    informeUrl: informe?.url,
    informeTitulo: informe?.titulo,
    informeFecha: informe?.fecha,
    indicacionesDocs: textosIndicaciones.map(i => ({ titulo: i.titulo, url: i.url })),
    tieneIndicaciones: textosIndicaciones.length > 0
  };

  if (!textoMensaje && !textoInforme) {
    return res.json({
      disponible: false,
      ...base,
      razon: "No se pudo leer el texto oficial del mensaje/moción ni un informe de comisión de este proyecto.",
      filas: [], comparaciones: []
    });
  }

  // El texto aprobado por la comisión suele estar al final del informe ("PROYECTO DE LEY").
  const recorte = (t: string, max: number, marcadores: string[]) => {
    if (t.length <= max) return t;
    const low = t.toLowerCase();
    const pos = marcadores.map(m => low.lastIndexOf(m)).filter(i => i >= 0).sort((x, y) => y - x)[0];
    const ini = pos !== undefined && pos > 0 ? Math.max(0, Math.min(pos - 300, t.length - max)) : 0;
    return (ini > 0 ? "[...] " : "") + t.slice(ini, ini + max) + " [...]";
  };
  const exMensaje = textoMensaje ? recorte(textoMensaje, 9000, ["proyecto de ley", "artículo único", "artículo 1"]) : "";
  const exInforme = textoInforme ? recorte(textoInforme, 12000, ["proyecto de ley", "texto aprobado", "texto del proyecto"]) : "";
  const exIndic = textosIndicaciones.map(i => `--- ${i.titulo} ---\n${i.texto.slice(0, 5000)}`).join("\n\n");

  const modificaMatch = proyecto.titulo.match(/\b(?:modifica|introduce modificaciones a|deroga|sustituye|incorpora)\s+(?:la\s+|el\s+)?((?:ley\b|código\b|d\.?f\.?l\.?\b|decreto\s+ley\b)[^,.;]*)/i);
  const leyModificada = modificaMatch ? modificaMatch[1].trim().replace(/\s+/g, " ") : undefined;

  const prompt = `Eres analista legislativo de la Biblioteca del Congreso Nacional de Chile. Arma un COMPARADO del proyecto Boletín N° ${proyecto.id} ("${proyecto.titulo}") usando SOLO los textos oficiales entregados.

[A] TEXTO DEL MENSAJE/MOCIÓN (texto original del proyecto):
"""
${exMensaje || "(no disponible)"}
"""

[B] INFORME DE COMISIÓN${informe ? ` — ${informe.titulo}` : ""} (texto aprobado por la comisión):
"""
${exInforme || "(aún no hay informe de esta comisión)"}
"""
${exIndic ? `\n[C] INDICACIONES PRESENTADAS:\n"""\n${exIndic}\n"""\n` : ""}
Responde ÚNICAMENTE con un arreglo JSON, una fila por artículo o numeral del proyecto (máximo 10), en el orden del proyecto:
[{"articulo":"Artículo 1 / Artículo único, numeral 2, etc.","mensaje":"texto del artículo según [A], cita fiel o resumen fiel","comision":"texto aprobado por la comisión según [B]; 'Sin modificaciones' si lo aprobó igual; '' si [B] no está disponible","indicaciones":"${exIndic ? "indicaciones de [C] referidas a este artículo, resumidas fielmente; '' si no hay" : ""}","observacion":"qué cambió entre columnas, 1 frase; '' si nada"}]
No inventes texto. Si un artículo no aparece en alguna fuente, deja ese campo vacío.`;

  const aiAttempts: AIProviderAttempt[] = [];
  let filas: any[] = [];
  try {
    const aiResponse = await generarContenidoUniversalIA(prompt, 6000, aiAttempts);
    if (aiResponse) {
      const parsed = safeJsonParse<any[]>(aiResponse);
      if (Array.isArray(parsed)) {
        filas = parsed.filter(f => f && (f.mensaje || f.comision)).map(f => ({
          articulo: String(f.articulo || ""),
          mensaje: String(f.mensaje || ""),
          comision: String(f.comision || ""),
          indicaciones: String(f.indicaciones || ""),
          observacion: String(f.observacion || "")
        }));
      }
    }
  } catch (err) {
    console.warn(`Could not generate comparado for boletín ${proyecto.id}:`, err);
  }

  res.json({
    disponible: filas.length > 0,
    razon: filas.length === 0
      ? `No se pudo armar el comparado. ${aiAttempts.filter(a => a.configured && a.error).map(a => `${a.provider}: ${String(a.error).slice(0, 80)}`).join(" | ")}`.trim()
      : undefined,
    ...base,
    textoMensajeLeido: !!textoMensaje,
    textoInformeLeido: !!textoInforme,
    leyModificada,
    filas,
    // Compatibilidad con la vista anterior.
    comparaciones: filas.map(f => ({ articulo: f.articulo, textoOriginal: f.mensaje, textoModificado: f.comision, explicacion: f.observacion }))
  });
});

// Visor de indicaciones: agrupa las indicaciones (enmiendas) discutidas en el
// informe de comisión real por artículo/materia, con lectura jurídica y texto
// base vs. texto resultante, igual que hace un informe de sistematización de
// indicaciones de la BCN. Reutiliza el mismo informe .docx real que /comparado
// (ya que el análisis de indicaciones suele vivir dentro de ese documento) en
// vez de simular datos, como pasaba con la tabla comparativa fabricada que
// existía antes de que /comparado se conectara al informe real.
apiRouter.get("/proyecto/:id/indicaciones", async (req: Request, res: Response) => {
  const idParam = req.params.id;
  const comisionNombre = String(req.query.comision || "").trim();
  const possibleBoletinMatch = idParam.split("-")[0].replace(/[^0-9]/g, "");

  if (possibleBoletinMatch.length < 4 || possibleBoletinMatch.length > 6) {
    return res.status(400).json({ disponible: false, razon: "Identificador de boletín inválido." });
  }

  const proyecto = await fetchProyectoFromSenado(possibleBoletinMatch);
  if (!proyecto) {
    return res.json({ disponible: false, razon: "No se pudo obtener la ficha oficial del proyecto." });
  }

  const normComision = comisionNombre.toLowerCase().replace(/^comisi[oó]n\s+de\s+/i, "");
  const informes = (proyecto.documentos || [])
    .filter(d => d.tipo === "Informe" && d.url && (!normComision || d.titulo.toLowerCase().includes(normComision)))
    .sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));

  if (informes.length === 0) {
    return res.json({
      disponible: false,
      razon: comisionNombre
        ? `Aún no hay un informe de comisión publicado para "${comisionNombre}" en el expediente de este proyecto.`
        : "Aún no hay informes de comisión publicados en el expediente de este proyecto."
    });
  }

  const informe = informes[0];
  const texto = await fetchTextoInformeDocx(informe.url!);
  if (!texto) {
    return res.json({
      disponible: false,
      razon: "El informe de comisión existe pero no se pudo descargar o leer su contenido.",
      informeUrl: informe.url
    });
  }

  const maxChars = 16000;
  const textoLower = texto.toLowerCase();
  const marcador = ["indicaciones formuladas", "análisis de las indicaciones", "analisis de las indicaciones", "discusión particular", "discusion particular"]
    .map(m => textoLower.indexOf(m))
    .find(idx => idx !== -1);
  const inicio = marcador !== undefined ? Math.max(0, marcador - 500) : 0;
  const textoTruncado = texto.length > maxChars
    ? (inicio > 0 ? "[...inicio del documento omitido...] " : "") + texto.slice(inicio, inicio + maxChars) + " [...documento truncado por extensión...]"
    : texto;

  const prompt = `Actúa como un analista de sistematización de indicaciones de la Biblioteca del Congreso Nacional de Chile (BCN). A continuación se entrega el TEXTO REAL del informe de comisión "${informe.titulo}" del proyecto de ley Boletín N° ${proyecto.id} ("${proyecto.titulo}"), que contiene las indicaciones (enmiendas) formuladas por parlamentarios y su discusión.

Texto del informe:
"""
${textoTruncado}
"""

Identifica las indicaciones REALES que aparecen en el texto y agrúpalas por el artículo, inciso o materia del proyecto al que afectan (igual como lo hace un informe de sistematización de indicaciones). Genera entre 2 y 8 grupos. Responde ÚNICAMENTE con un arreglo JSON válido, compacto, sin texto adicional, con este esquema exacto:
[{"seccion":"Artículo o materia al que pertenece el grupo, tal como aparece en el informe (ej: 'Artículo 1°', 'Denominación del proyecto')","titulo":"Título breve que describe qué hace este grupo de indicaciones (ej: 'Indicaciones que reemplazan el inciso primero')","numeros":"Números o identificadores de las indicaciones del grupo tal como aparecen en el informe, separados por coma","operacion":"Reemplazo total | Reemplazo parcial | Agregar | Suprimir | Modificar | Otro","resumen":"Resumen fiel de qué proponen estas indicaciones y su estado (aprobada, rechazada, retirada, pendiente) según el informe","textoBase":"Cita o resumen fiel del texto base o vigente que las indicaciones buscan modificar, según el informe","textoResultante":"Cita o resumen fiel del texto que resulta si se aprueban estas indicaciones, según el informe (vacío si no se puede determinar)","fuentes":["Cita textual breve de cada indicación tal como figura en el informe, con su autoría si se menciona"]}]

Usa EXCLUSIVAMENTE información que esté efectivamente en el texto entregado; no inventes autores, números ni contenido. Si el informe no permite identificar indicaciones concretas agrupables, responde con un arreglo vacío [].`;

  const aiAttempts: AIProviderAttempt[] = [];
  let grupos: any[] = [];
  try {
    const aiResponse = await generarContenidoUniversalIA(prompt, 3500, aiAttempts);
    if (aiResponse) {
      const parsed = safeJsonParse<any[]>(aiResponse);
      if (Array.isArray(parsed)) grupos = parsed;
    }
  } catch (err) {
    console.warn(`Could not generate indicaciones for boletín ${proyecto.id}:`, err);
  }

  res.json({
    disponible: grupos.length > 0,
    razon: grupos.length === 0 ? "La IA no pudo identificar indicaciones agrupables en el texto del informe disponible." : undefined,
    informeUrl: informe.url,
    informeTitulo: informe.titulo,
    informeFecha: informe.fecha,
    grupos,
    aiDiagnostics: aiAttempts
  });
});

// ============================================================================
// 3. COMISIONES & AUTOCOMPLETE
// ============================================================================
apiRouter.get("/comisiones/autocomplete", async (req: Request, res: Response) => {
  const q = req.query.q ? String(req.query.q).trim() : "";
  if (!q) {
    return res.json({ comisiones: [], integrantes: [] });
  }
  const result = searchComisionesAutocomplete(q);
  res.json(result);
});

apiRouter.get("/comisiones/citaciones", async (req: Request, res: Response) => {
  try {
    const forceRefresh = req.query.refresh === "true";
    const [camaraData, senadoData] = await Promise.all([
      fetchCamaraCitacionesSemanalesLive(forceRefresh).catch(() => ({ citaciones: [], porComision: {}, porDia: [] })),
      fetchSenadoCitacionesLive(forceRefresh).catch(() => ({ citaciones: [], porComision: {}, porDia: [] }))
    ]);

    const todasCitaciones = [
      ...((camaraData as any).citaciones || (camaraData as any).todas || []),
      ...((senadoData as any).citaciones || (senadoData as any).todas || [])
    ];

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      citaciones: todasCitaciones,
      porComision: {
        ...(camaraData.porComision || {}),
        ...(senadoData.porComision || {})
      },
      porDia: [
        ...(camaraData.porDia || []),
        ...(senadoData.porDia || [])
      ],
      camara: camaraData,
      senado: senadoData,
      // De dónde salieron realmente los datos, para que la interfaz no presente
      // citaciones de respaldo (de semanas anteriores) como si fueran de esta semana.
      fuentes: {
        camara: { ...estadoCitacionesCamara },
        senado: { ...estadoCitacionesSenado }
      }
    });
  } catch (error: any) {
    console.error("Error fetching live citations:", error);
    res.status(500).json({ error: "Error al obtener citaciones en vivo" });
  }
});

// Direct alias endpoints for live citaciones
apiRouter.get("/citaciones", (req: Request, res: Response) => {
  res.redirect("/api/comisiones/citaciones");
});

apiRouter.get(["/senado/citaciones", "/citaciones/senado"], async (req: Request, res: Response) => {
  try {
    const forceRefresh = req.query.refresh === "true";
    const senadoData = await fetchSenadoCitacionesLive(forceRefresh);
    res.json({
      success: true,
      chamber: "SR",
      portalUrl: "https://www.senado.cl/actividad-legislativa/comisiones/citaciones",
      timestamp: new Date().toISOString(),
      ...senadoData
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

apiRouter.get(["/camara/citaciones", "/citaciones/camara"], async (req: Request, res: Response) => {
  try {
    const forceRefresh = req.query.refresh === "true";
    const camaraData = await fetchCamaraCitacionesSemanalesLive(forceRefresh);
    res.json({
      success: true,
      chamber: "CD",
      portalUrl: "https://www.camara.cl/legislacion/comisiones/citaciones_semana.aspx",
      timestamp: new Date().toISOString(),
      ...camaraData
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Sesiones de comisión de las citaciones vigentes (Cámara y Senado), agrupadas por
// boletín en tabla. Solo la semana publicada: el historial se acumula en el cliente
// (Firestore). Invitados = texto oficial de la citación, sin completar nada.
function digitosBoletin(b: string): string {
  return String(b || "").split("-")[0].replace(/[^0-9]/g, "");
}

async function sesionesPorBoletin(): Promise<Record<string, any[]>> {
  const [camaraData, senadoData] = await Promise.all([
    fetchCamaraCitacionesSemanalesLive(false).catch(() => ({ todas: [] as any[] })),
    fetchSenadoCitacionesLive(false).catch(() => ({ citaciones: [] as any[] }))
  ]);
  const mapa: Record<string, any[]> = {};
  const agregar = (boletin: string, ses: any) => {
    const m = String(boletin).replace(/\./g, "").match(/(\d{3,6})-(\d{1,2})/);
    const clave = m ? `${m[1]}-${m[2].padStart(2, "0")}` : digitosBoletin(boletin);
    if (!clave) return;
    (mapa[clave] = mapa[clave] || []).push(ses);
  };
  const puntoDelBoletin = (materia: string, digits: string): string => {
    const partes = String(materia || "").split(/\n(?=\s*\d+\.-)/);
    const p = partes.find(t => t.replace(/\./g, "").includes(digits));
    return (p || materia || "").trim();
  };
  const invitadosDe = (texto: string): string => {
    const m = texto.match(/(?:se encuentra[n]? (?:especialmente )?invitad[oa]s?|se ha invitado|han sido invitad[oa]s?|se recibirá a|invitados?:)[\s\S]*/i);
    return m ? m[0].trim() : "";
  };

  if (estadoCitacionesCamara.fuente === "vivo") {
    for (const c of ((camaraData as any).todas || [])) {
      for (const b of (c.boletinesRelacionados || [])) {
        agregar(b, {
          sesionId: `camara-${c.fecha}-${c.comisionNombre}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          camara: "Cámara de Diputadas y Diputados",
          comisionNombre: c.comisionNombre,
          comisionId: c.comisionSlug ? `cd-${c.comisionSlug}` : "",
          fecha: c.fecha,
          hora: c.hora,
          lugar: c.lugar,
          temasVistos: c.materia,
          expositores: c.invitados && !/^No informado/i.test(c.invitados) ? c.invitados : "",
          fuente: "Citación oficial, camara.cl"
        });
      }
    }
  }
  for (const c of ((senadoData as any).citaciones || [])) {
    for (const b of (c.boletines || [])) {
      const punto = puntoDelBoletin(c.materia, digitosBoletin(b));
      agregar(b, {
        sesionId: `senado-${c.idCitacion || c.id}`,
        camara: "Senado",
        comisionNombre: c.comision,
        comisionId: c.idComision ? String(c.idComision) : "",
        fecha: c.fecha,
        hora: c.hora,
        lugar: c.lugar,
        temasVistos: punto,
        expositores: invitadosDe(punto),
        fuente: "Citación oficial, senado.cl"
      });
    }
  }
  return mapa;
}

// ---------------------------------------------------------------------------
// Registro permanente de sesiones relacionado con boletines (server/services/registroSesionesService.ts).
// Se actualiza solo: después de cada importación de la extensión y con la tarea diaria de Vercel (vercel.json).
// ---------------------------------------------------------------------------
/** Tras una importación: actualiza el registro sin hacer esperar más de 60 s a la extensión. */
async function registrarTrasImportar(): Promise<{ escrituras?: number; omitida?: string; errores?: string[] } | null> {
  const limite = new Promise<null>((r) => setTimeout(() => r(null), 60000));
  const res = await Promise.race([sincronizarRegistroSesiones().catch((e) => ({ errores: [String(e?.message || e)] } as any)), limite]);
  return res ? { escrituras: res.escrituras, omitida: res.omitida, errores: res.errores?.length ? res.errores : undefined } : { omitida: "Sigue en segundo plano." };
}

// Tarea programada (Vercel Cron) o ejecución manual. Si CRON_SECRET está definido, se exige
// "Authorization: Bearer <CRON_SECRET>" (Vercel lo envía solo); sin él, se respeta el intervalo mínimo de 5 minutos.
apiRouter.get("/registro-sesiones/sincronizar", async (req: Request, res: Response) => {
  const secreto = process.env.CRON_SECRET;
  const autorizado = !!secreto && req.headers.authorization === `Bearer ${secreto}`;
  if (secreto && !autorizado) return res.status(401).json({ ok: false, error: "No autorizado." });
  try {
    const registro = await sincronizarRegistroSesiones({ forzar: autorizado });
    const sala = await sincronizarSala().catch((e: any) => ({ error: e?.message || String(e) }));
    // Sesiones y asistencia de la Cámara desde sus datos abiertos (por detrás, sin hacer esperar la respuesta).
    if (autorizado) {
      const ctx = (globalThis as any)[Symbol.for("@vercel/request-context")]?.get?.();
      const fondo = import("../services/actasCamaraService").then((m) => m.sincronizarSesionesCamaraOpendata()).catch(() => undefined);
      if (ctx?.waitUntil) ctx.waitUntil(fondo);
    }
    res.json({ ...registro, sala, camaraOpendata: autorizado ? "en curso" : "solo con el programador diario" });
  } catch (err: any) {
    res.status(500).json({ ok: false, errores: [err?.message || String(err)] });
  }
});

// Sesiones registradas de una comisión (todas las fuentes combinadas), la más reciente primero.
apiRouter.get("/comision/:id/registro-sesiones", async (req: Request, res: Response) => {
  try {
    const sesiones = await sesionesRegistradasDeComision(String(req.params.id).slice(0, 80));
    res.json({ disponible: true, sesiones });
  } catch (err: any) {
    res.json({ disponible: false, motivo: err?.message || String(err), sesiones: [] });
  }
});

// Sesiones registradas de un boletín (todas las fuentes combinadas), de la más reciente a la más antigua.
apiRouter.get("/proyecto/:id/registro-sesiones", async (req: Request, res: Response) => {
  try {
    const sesiones = await sesionesRegistradasDeBoletin(String(req.params.id).slice(0, 20));
    res.json({ disponible: true, sesiones, fuente: "Registro de sesiones (citaciones, registro y detalle oficiales de la Cámara y el Senado)" });
  } catch (err: any) {
    res.json({ disponible: false, motivo: err?.message || String(err), sesiones: [] });
  }
});

// Importación de citaciones de la Cámara leídas con un navegador normal (la tarea
// programada abre camara.cl y envía aquí el HTML de la semana). Se acepta
// text/plain para que el navegador pueda enviarlo desde camara.cl sin preflight.
const ORIGEN_CAMARA = /^https:\/\/(www\.)?camara\.cl$/;
apiRouter.options("/camara/citaciones/importar", (req: Request, res: Response) => {
  const origen = String(req.headers.origin || "");
  if (ORIGEN_CAMARA.test(origen)) {
    res.setHeader("Access-Control-Allow-Origin", origen);
    res.setHeader("Access-Control-Allow-Methods", "POST");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  res.sendStatus(204);
});
apiRouter.post("/camara/citaciones/importar", expressText({ type: "text/plain", limit: "5mb" }), async (req: Request, res: Response) => {
  const origen = String(req.headers.origin || "");
  if (ORIGEN_CAMARA.test(origen)) res.setHeader("Access-Control-Allow-Origin", origen);
  let body: any = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); }
  }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  const html = String(body?.html || "");
  if (html.length < 200) return res.status(400).json({ ok: false, error: "Falta el HTML de la página de citaciones." });
  try {
    const r = await importarCitacionesCamara(html, String(body?.semana || ""));
    res.json({ ok: true, ...r, registro: await registrarTrasImportar() });
  } catch (err: any) {
    res.status(422).json({ ok: false, error: err?.message || String(err) });
  }
});

// Discusión del proyecto según sus informes de comisión oficiales (secciones de debate, sin IA).
apiRouter.get("/proyecto/:id/discusion", async (req: Request, res: Response) => {
  try {
    res.json(await discusionDeProyecto(String(req.params.id).slice(0, 20)));
  } catch (err: any) {
    res.json({ disponible: false, motivo: err?.message || String(err), informes: [] });
  }
});

apiRouter.get("/proyecto/:id/comision-resumen", async (req: Request, res: Response) => {
  try {
    res.json(await resumenPasoComision(String(req.params.id), String(req.query.comision || "").slice(0, 160)));
  } catch (err: any) {
    res.json({ disponible: false, motivo: err?.message || String(err) });
  }
});

// Texto de un documento oficial del Senado (solo tramitacion.senado.cl), por tramos.
apiRouter.get("/documento/texto", async (req: Request, res: Response) => {
  const url = String(req.query.url || "");
  if (!/^https:\/\/tramitacion\.senado\.cl\/appsenado\/index\.php\?/.test(url)) {
    return res.status(400).json({ error: "Solo se aceptan documentos de tramitacion.senado.cl." });
  }
  const desde = Math.max(0, parseInt(String(req.query.desde || "0"), 10) || 0);
  const largo = Math.min(60000, Math.max(1000, parseInt(String(req.query.largo || "20000"), 10) || 20000));
  const texto = await fetchTextoInformeDocx(url);
  if (!texto) return res.json({ disponible: false, motivo: "No se pudo leer el documento." });
  res.json({ disponible: true, total: texto.length, desde, texto: texto.slice(desde, desde + largo) });
});

apiRouter.get("/proyecto/:id/quorum", async (req: Request, res: Response) => {
  try {
    res.json(await determinarQuorumProyecto(String(req.params.id)));
  } catch (err: any) {
    res.json({ disponible: false, motivo: err?.message || String(err) });
  }
});

apiRouter.get("/proyecto/:id/ficha-ejecutiva", async (req: Request, res: Response) => {
  try {
    res.json(await fichaEjecutivaProyecto(String(req.params.id)));
  } catch (err: any) {
    res.json({ disponible: false, motivo: err?.message || String(err) });
  }
});

// Sesión completa de una comisión de la Cámara (citación, cuenta, asistencia, acta, votaciones y resultado).
apiRouter.post("/camara/sesion/importar", expressText({ type: "text/plain", limit: "10mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  try { res.json({ ok: true, ...(await importarSesionCamara(body)) }); }
  catch (err: any) { res.status(422).json({ ok: false, error: err?.message || String(err) }); }
});
// Comisiones de la Cámara (código de camara.cl y nombre): la usa la extensión para recorrer sus páginas de sesiones.
apiRouter.get("/camara/comisiones-prm", async (_req: Request, res: Response) => {
  const { DIPUTADOS_COMISIONES_DETALLE } = await import("../../src/data/comisionesData");
  res.json({ comisiones: (DIPUTADOS_COMISIONES_DETALLE as any[]).filter((c) => /^\d+$/.test(String(c.prmID || ""))).map((c) => ({ prmID: String(c.prmID), nombre: c.nombre })) });
});
// Documentos de comisión de la Cámara (presentaciones, comparados...), enviados por la extensión.
apiRouter.post("/camara/documentos/importar", expressText({ type: "text/plain", limit: "10mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  try { res.json({ ok: true, ...(await importarDocumentosCamara(body)) }); }
  catch (err: any) { res.status(422).json({ ok: false, error: err?.message || String(err) }); }
});
apiRouter.get("/comision/:id/documentos-camara", async (req: Request, res: Response) => {
  try { res.json({ disponible: true, documentos: await documentosCamaraDeComision(String(req.params.id).slice(0, 80)) }); }
  catch (err: any) { res.json({ disponible: false, motivo: err?.message || String(err), documentos: [] }); }
});
// Sesiones de la Cámara guardadas (actas, cuentas, votaciones) de una comisión.
apiRouter.get("/comision/:id/sesiones-camara", async (req: Request, res: Response) => {
  try { res.json({ disponible: true, sesiones: await sesionesActasCamaraDeComision(String(req.params.id).slice(0, 80)) }); }
  catch (err: any) { res.json({ disponible: false, motivo: err?.message || String(err), sesiones: [] }); }
});

// Acta oficial de una sesión de comisión de la Cámara, enviada por la extensión (PDF en base64).
apiRouter.post("/camara/actas/importar", expressText({ type: "text/plain", limit: "8mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  try { res.json({ ok: true, ...(await importarActaCamara(body)) }); }
  catch (err: any) { res.status(422).json({ ok: false, error: err?.message || String(err) }); }
});

// Citaciones del Senado enviadas por la extensión de navegador (JSON de web-back.senado.cl).
apiRouter.post("/senado/citaciones/importar", expressText({ type: "text/plain", limit: "5mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); }
  }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  if (!body?.raw || !Array.isArray(body.raw.data)) return res.status(400).json({ ok: false, error: "Falta la respuesta de web-back.senado.cl." });
  try {
    const r = await importarCitacionesSenado(body.raw);
    res.json({ ok: true, ...r, registro: await registrarTrasImportar() });
  } catch (err: any) {
    res.status(422).json({ ok: false, error: err?.message || String(err) });
  }
});

// Sesiones de comisiones del Senado enviadas por la extensión (lista desde web-back).
apiRouter.post("/senado/sesiones/importar", expressText({ type: "text/plain", limit: "5mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  const id = String(body?.idComision || "");
  if (!/^\d+$/.test(id) || !Array.isArray(body?.sesiones)) return res.status(400).json({ ok: false, error: "Faltan idComision o sesiones." });
  try { const n = await importarSesionesSenado(id, body.sesiones); res.json({ ok: true, sesiones: n, registro: await registrarTrasImportar() }); }
  catch (err: any) { res.status(422).json({ ok: false, error: err?.message || String(err) }); }
});

apiRouter.post("/senado/sesiones/detalle/importar", expressText({ type: "text/plain", limit: "10mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  if (!Array.isArray(body?.detalles)) return res.status(400).json({ ok: false, error: "Faltan detalles." });
  try {
    const n = await importarDetallesSesionesSenado(body.detalles.slice(0, 60));
    // Texto de las presentaciones nuevas, por detrás (sin hacer esperar a la extensión).
    const ctx = (globalThis as any)[Symbol.for("@vercel/request-context")]?.get?.();
    const fondo = procesarPresentacionesPendientes(4, 50000).catch(() => 0);
    if (ctx?.waitUntil) ctx.waitUntil(fondo);
    res.json({ ok: true, detalles: n, registro: await registrarTrasImportar() });
  }
  catch (err: any) { res.status(422).json({ ok: false, error: err?.message || String(err) }); }
});

// IDs de comisiones del Senado que conoce la app (para que la extensión sepa qué pedir).
apiRouter.get("/senado/comisiones-ids", async (_req: Request, res: Response) => {
  const todas: any[] = await getTodasComisiones();
  const ids = Array.from(new Set(todas.map(c => findComisionMetaById(c.id)?.senadoId).filter(Boolean)));
  res.json({ ids });
});

apiRouter.get("/senado/comision/:id/sesiones", async (req: Request, res: Response) => {
  res.json(await sesionesSenadoDeComision(String(req.params.id)));
});

apiRouter.get("/senado/sesion/:comision/:sesion/resumen", async (req: Request, res: Response) => {
  res.json(construirResumenSesion(await detalleSesionSenado(String(req.params.comision), String(req.params.sesion))));
});

apiRouter.get("/senado/sesion/:comision/:sesion", async (req: Request, res: Response) => {
  res.json(await detalleSesionSenado(String(req.params.comision), String(req.params.sesion)));
});

apiRouter.options("/camara/resultados/importar", (req: Request, res: Response) => {
  const origen = String(req.headers.origin || "");
  if (ORIGEN_CAMARA.test(origen)) {
    res.setHeader("Access-Control-Allow-Origin", origen);
    res.setHeader("Access-Control-Allow-Methods", "POST");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  res.sendStatus(204);
});
apiRouter.post("/camara/resultados/importar", expressText({ type: "text/plain", limit: "5mb" }), async (req: Request, res: Response) => {
  const origen = String(req.headers.origin || "");
  if (ORIGEN_CAMARA.test(origen)) res.setHeader("Access-Control-Allow-Origin", origen);
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  const html = String(body?.html || "");
  if (html.length < 200) return res.status(400).json({ ok: false, error: "Falta el HTML de la página de resultados." });
  try { const r = await importarResultadosCamara(html, String(body?.semana || "")); res.json({ ok: true, ...r, registro: await registrarTrasImportar() }); }
  catch (err: any) { res.status(422).json({ ok: false, error: err?.message || String(err) }); }
});

apiRouter.get("/proyecto/:id/sesiones", async (req: Request, res: Response) => {
  const digits = digitosBoletin(String(req.params.id));
  if (digits.length < 3) return res.json({ sesiones: [], fuentes: {} });
  const mapa = await sesionesPorBoletin();
  const sesiones = Object.entries(mapa)
    .filter(([clave]) => digitosBoletin(clave) === digits)
    .flatMap(([, lista]) => lista);
  res.json({
    sesiones,
    fuentes: { camara: { ...estadoCitacionesCamara }, senado: { ...estadoCitacionesSenado } }
  });
});

// Todas las sesiones de la semana publicada agrupadas por boletín (para que el
// cliente las registre en el historial de cada proyecto).
apiRouter.get("/sesiones-por-boletin", async (_req: Request, res: Response) => {
  const mapa = await sesionesPorBoletin();
  res.json({
    porBoletin: mapa,
    fuentes: { camara: { ...estadoCitacionesCamara }, senado: { ...estadoCitacionesSenado } }
  });
});

// Ficha oficial y votaciones del proyecto según los Datos Abiertos de la Cámara.
apiRouter.get("/proyecto/:id/camara-oficial", async (req: Request, res: Response) => {
  res.json(await fetchCamaraProyectoOficial(String(req.params.id)));
});

// Diagnóstico: XML crudo de un servicio de opendata.camara.cl (solo esa API, solo lectura).
apiRouter.get("/diagnostico/opendata-camara", async (req: Request, res: Response) => {
  const ruta = String(req.query.ruta || "");
  if (!/^WS\w+\.asmx\/\w+(\?[\w=&%.-]*)?$/.test(ruta)) return res.status(400).send("Ruta no permitida");
  try {
    const r = await fetch(`https://opendata.camara.cl/camaradiputados/WServices/${ruta}`, { signal: AbortSignal.timeout(20000) });
    res.type("text/plain").send((await r.text()).slice(0, 20000));
  } catch (e: any) {
    res.status(502).send(String(e?.message || e));
  }
});

// Voto de cada diputado en una votación de la Cámara (datos abiertos).
apiRouter.get("/camara/votacion/:id", async (req: Request, res: Response) => {
  res.json(await fetchCamaraVotacionDetalle(String(req.params.id)));
});

// Informes financieros (DIPRES) de un boletín.
apiRouter.get("/proyecto/:id/informes-financieros", async (req: Request, res: Response) => {
  const fuente = "Dirección de Presupuestos (dipres.gob.cl)";
  try {
    const informes = await informesFinancierosDeBoletin(String(req.params.id));
    res.json({ disponible: true, informes, fuente });
  } catch (e: any) {
    res.json({ disponible: false, motivo: `No se pudo consultar la DIPRES: ${e?.message || e}`, informes: [], fuente });
  }
});

// Descripción de un informe financiero a partir de su PDF oficial.
apiRouter.get("/proyecto/:id/informes-financieros/consolidado", async (req: Request, res: Response) => {
  try {
    res.json(await resumenConsolidadoInformesFinancieros(String(req.params.id)));
  } catch (err: any) {
    res.json({ disponible: false, motivo: `No se pudo consultar la DIPRES: ${err?.message || err}` });
  }
});

apiRouter.get("/informes-financieros/resumen", async (req: Request, res: Response) => {
  try {
    res.json(await resumirInformeFinanciero(String(req.query.url || "")));
  } catch (e: any) {
    res.json({ disponible: false, motivo: String(e?.message || e), fuente: String(req.query.url || "") });
  }
});

// Mapa boletín -> informes financieros, para marcar proyectos en los listados.
apiRouter.get("/informes-financieros/boletines", async (_req: Request, res: Response) => {
  try {
    const indice = await fetchIndiceInformesFinancieros();
    const mapa: Record<string, { numero: string; estado: string; materia: string; pdf: string }[]> = {};
    for (const inf of indice) {
      for (const b of inf.boletines) {
        const k = claveBoletinIF(b);
        (mapa[k] = mapa[k] || []).push({ numero: inf.numero, estado: inf.estado, materia: inf.materia, pdf: inf.pdf });
      }
    }
    res.json({ disponible: true, total: indice.length, boletines: mapa });
  } catch (e: any) {
    res.json({ disponible: false, motivo: `No se pudo consultar la DIPRES: ${e?.message || e}`, boletines: {} });
  }
});

apiRouter.get("/comisiones", async (req: Request, res: Response) => {
  const allComisiones = await getTodasComisiones();
  res.json(allComisiones);
});

// Comisiones de la Cámara → su identificador en el listado de tramitación (tramitacion.senado.cl, ac=boletin_x_fecha).
export const CAMARA_SLUG_TO_TRAMITACION_ID: Record<string, string> = {
  "agricultura": "210",
  "constitucion": "205",
  "hacienda": "207",
  "gobierno-interior": "203",
  "trabajo-y-prevision": "213",
  "educacion": "206",
  "salud": "212",
  "seguridad": "839",
  "obras-publicas": "209",
  "economia": "215",
  "medio-ambiente": "211",
  "mineria": "214",
  "vivienda": "216",
  "pesca": "439",
  "mujeres-genero": "1121",
  "defensa": "208",
  "rree": "204",
  // 217 es la antigua "Derechos Humanos, Nacionalidad y Ciudadanía" (sin proyectos desde 2018);
  // la comisión vigente es "Derechos Humanos y Pueblos Originarios" (1155), según
  // tramitacion.senado.cl ac=comisiones.
  "derechos-humanos": "1155",
  "desarrollo-social": "874",
  "recursos-hidricos": "965",
  "cultura": "760",
  "deportes": "1018",
  "personas-mayores": "1218",
  "ciencias": "219",
  "familias": "218",
  "regimen-interno": "220",
  "emergencias": "1066"
};

// Lista oficial de proyectos de una comisión guardada por la extensión (el sitio de tramitación no responde al servidor).
async function proyectosComisionGuardados(comisionAppId: string, nombre: string) {
  const { leerDoc } = await import("../services/firestoreRest");
  const d: any = await leerDoc(`proyectos_comision/${comisionAppId}`).catch(() => null);
  if (!d?.filas) return null;
  if (Date.now() - Date.parse(d.actualizado || 0) > 7 * 86400000) return null; // más de una semana: no se usa
  const { proyectosDesdeFilasTramitacion } = await import("../services/senadoService");
  return { proyectos: proyectosDesdeFilasTramitacion(JSON.parse(d.filas), String(d.comiid || ""), nombre), actualizado: d.actualizado as string };
}

apiRouter.get("/comision/:id", async (req: Request, res: Response) => {
  const id = req.params.id;
  const forceRefresh = req.query.refresh === "true";
  const matchDetalle = findComisionMetaById(id);

  if (matchDetalle) {
    const fullComision = generateFullComisionData(matchDetalle);

    if (matchDetalle.chamber === "SR" || matchDetalle.prefix === "senado-") {
      if (matchDetalle.senadoId) {
        try {
          const [liveSenadoProjects, liveSenadoCit] = await Promise.all([
            fetchSenadoComisionProyectosLive(
              matchDetalle.senadoId,
              matchDetalle.nombre,
              forceRefresh
            ),
            fetchSenadoCitacionesLive(forceRefresh)
          ]);

          if (liveSenadoProjects && liveSenadoProjects.length > 0) {
            fullComision.proyectos = liveSenadoProjects;
            fullComision.proyectosContados = liveSenadoProjects.length;
            fullComision.proyectosIds = liveSenadoProjects.map(p => p.id);
            fullComision.proyectosFuente = "vivo";
          }

          // Historial real de sesiones (lista oficial del Senado enviada por la extensión).
          const hist = await sesionesSenadoDeComision(String(matchDetalle.senadoId)).catch(() => ({ sesiones: [] as any[] }));
          if (hist.sesiones.length > 0) {
            // El registro oficial manda: se quitan las citaciones de esos mismos días.
            const fechasOficiales = new Set(hist.sesiones.map((h: any) => h.fecha));
            fullComision.sesiones = fullComision.sesiones.filter(s => !fechasOficiales.has(String(s.fecha)));
            const historicas = hist.sesiones
              .map((h: any) => ({
                id: `ses-sen-hist-${h.idSesion}`,
                fecha: h.fecha,
                hora: [h.inicio, h.termino].filter(Boolean).join(" a "),
                lugar: h.lugar,
                tipo: h.fracasada ? "Sesión fracasada" : "Sesión de Comisión",
                materia: h.materia || "Materia no informada",
                invitados: "",
                acuerdosCount: 0,
                completada: true,
                tabla: h.materia ? [h.materia] : [],
                senadoComisionId: String(matchDetalle.senadoId),
                senadoSesionId: String(h.idSesion)
              }));
            // Videos oficiales de TV Senado: por fecha; si hubo varias sesiones ese día,
            // se asignan en orden (primera sesión ↔ primer video publicado).
            try {
              const videos = await videosSenadoPorFecha(matchDetalle.nombre);
              const iso = (f: string) => { const m = String(f).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : ""; };
              const porDia = new Map<string, any[]>();
              for (const h of historicas) { const k = iso(h.fecha); if (k) porDia.set(k, [...(porDia.get(k) || []), h]); }
              for (const [dia, sesionesDia] of porDia) {
                const vids = videos.get(dia) || [];
                sesionesDia.sort((a: any, b: any) => String(a.hora).localeCompare(String(b.hora)));
                sesionesDia.forEach((ses: any, i: number) => {
                  const v = vids[i];
                  if (v) { ses.videoUrl = `https://www.youtube.com/watch?v=${v.videoId}`; ses.duracionVideo = v.duracion; }
                });
              }
            } catch { /* sin videos */ }
            fullComision.sesiones = [...fullComision.sesiones, ...historicas];
            fullComision.sesionesRealizadas = Math.max(fullComision.sesionesRealizadas || 0, historicas.length);
          }

          if (liveSenadoCit && liveSenadoCit.porComision && liveSenadoCit.porComision[matchDetalle.senadoId]) {
            const comLiveCit = liveSenadoCit.porComision[matchDetalle.senadoId];
            if (comLiveCit.length > 0) {
              fullComision.sesiones = [
                ...comLiveCit.map((rc: any, idx: number) => ({
                  id: `ses-senado-live-${idx + 1}`,
                  fecha: rc.fecha,
                  hora: rc.hora,
                  lugar: rc.lugar,
                  tipo: rc.tipo || "Sesión de Comisión",
                  materia: rc.materia,
                  invitados: rc.invitados || "No informado en la citación.",
                  citacionNumero: rc.citacionNumero,
                  acuerdosCount: 0,
                  completada: false,
                  tabla: rc.tabla && rc.tabla.length > 0 ? rc.tabla : [rc.materia]
                })),
                ...fullComision.sesiones.filter(s => !s.id.startsWith("ses-senado-"))
              ];
              fullComision.proximaSesion = {
                id: comLiveCit[0].id || "ses-senado-prox-live",
                fecha: comLiveCit[0].fecha,
                hora: comLiveCit[0].hora,
                lugar: comLiveCit[0].lugar,
                modalidad: comLiveCit[0].modalidad || "No informada",
                citacionNumero: comLiveCit[0].citacionNumero,
                tipo: comLiveCit[0].tipo || "Sesión de Comisión",
                materia: comLiveCit[0].materia,
                invitados: comLiveCit[0].invitados || "No informado en la citación.",
                acuerdosCount: 0,
                tabla: comLiveCit[0].tabla || [comLiveCit[0].materia]
              };
            }
          }
        } catch (err) {
          console.warn("Could not fetch live Senate data from senado.cl:", err);
        }
      }
    }

    if (matchDetalle.chamber === "CD" || matchDetalle.prefix === "cd-") {

      const camaraComiId = CAMARA_SLUG_TO_TRAMITACION_ID[matchDetalle.id];
      if (camaraComiId) {
        try {
          const liveCamaraProjects = await fetchSenadoComisionProyectosLive(
            camaraComiId,
            matchDetalle.nombre,
            forceRefresh
          );
          if (liveCamaraProjects && liveCamaraProjects.length > 0) {
            fullComision.proyectos = liveCamaraProjects;
            fullComision.proyectosContados = liveCamaraProjects.length;
            fullComision.proyectosIds = liveCamaraProjects.map(p => p.id);
            fullComision.proyectosFuente = "vivo";
          }
        } catch (err) {
          console.warn("Could not fetch live Cámara projects:", err);
        }
      }
    }

    if (matchDetalle.chamber === "CD" || matchDetalle.prefix === "cd-") {
      try {
        const liveCit = await fetchCamaraCitacionesSemanalesLive(forceRefresh);
        if (liveCit && liveCit.porComision && liveCit.porComision[matchDetalle.id]) {
          const comLiveCit = liveCit.porComision[matchDetalle.id];
          if (comLiveCit.length > 0) {
            fullComision.sesiones = [
              ...comLiveCit.map((rc: any, idx: number) => ({
                id: `ses-semana-live-${idx + 1}`,
                fecha: rc.fecha,
                hora: rc.hora,
                lugar: rc.lugar,
                tipo: rc.tipo || "Sesión de Comisión",
                materia: rc.materia,
                invitados: rc.invitados,
                citacionNumero: rc.citacionNumero,
                acuerdosCount: 0,
                completada: false,
                tabla: rc.tabla
              })),
              ...fullComision.sesiones.filter(s => !s.id.startsWith("ses-semana-"))
            ];
            fullComision.proximaSesion = {
              id: comLiveCit[0].id || "ses-prox-live",
              fecha: comLiveCit[0].fecha,
              hora: comLiveCit[0].hora,
              lugar: comLiveCit[0].lugar,
              modalidad: comLiveCit[0].modalidad || "No informada",
              citacionNumero: comLiveCit[0].citacionNumero,
              tipo: comLiveCit[0].tipo,
              materia: comLiveCit[0].materia,
              invitados: comLiveCit[0].invitados,
              acuerdosCount: 0,
              tabla: comLiveCit[0].tabla || [comLiveCit[0].materia]
            };
          }
        }
      } catch (err) {
        console.warn("Could not refresh live citaciones for commission:", err);
      }

      // Historial real de sesiones: videos del canal oficial de YouTube de la Cámara
      // + citaciones semanales guardadas (enviadas por la extensión). Reemplaza el
      // catálogo escrito a mano que existía para Agricultura (acuerdos sin fuente).
      try {
        const hist = await sesionesCamaraDeComision(matchDetalle.id, matchDetalle.nombre);
        if (hist.length > 0) {
          fullComision.sesiones = [...fullComision.sesiones.filter(s => !s.id.startsWith("ses-agri-")), ...hist as any];
          fullComision.sesionesRealizadas = Math.max(fullComision.sesionesRealizadas || 0, hist.filter(h => h.completada).length);
        }
      } catch (err) {
        console.warn("No se pudo armar el historial de sesiones de la Cámara:", err);
      }
    }

    // Normalizar "completada": cualquier sesión de la citación semanal en vivo cuya
    // fecha ya pasó se considera realizada, aunque haya llegado marcada como
    // completada: false por defecto. Evita que "Sesiones y Actas" mezcle sesiones
    // agendadas/futuras con las efectivamente realizadas y grabadas.
    // Fusionar duplicados: la citación en vivo y la sesión curada del catálogo
    // oficial suelen ser la MISMA sesión real el mismo día con IDs distintos
    // (p. ej. "ses-semana-live-1" y "ses-agri-08sep2026").
    fullComision.sesiones = mergeSesionesDuplicadas(
      fullComision.sesiones.map((s: any) => (isSessionDatePassed(s.fecha) ? { ...s, completada: true } : s))
    ).sort(compareSesionesDesc);

    // Una "próxima sesión" cuya fecha ya pasó no es próxima: se reemplaza por la
    // siguiente citación futura real, o se omite si no hay ninguna.
    if (fullComision.proximaSesion && isSessionDatePassed(fullComision.proximaSesion.fecha)) {
      const futura = fullComision.sesiones.find((s: any) => s.fecha && !isSessionDatePassed(s.fecha));
      fullComision.proximaSesion = futura ? { ...futura } : undefined;
    }

    // El listado oficial no respondió al servidor: se usa el que guardó la extensión desde el navegador (hasta 7 días).
    if (fullComision.proyectosFuente !== "vivo") {
      const g = await proyectosComisionGuardados(fullComision.id, fullComision.nombre).catch(() => null);
      if (g && g.proyectos.length) {
        fullComision.proyectos = g.proyectos;
        fullComision.proyectosContados = g.proyectos.length;
        fullComision.proyectosIds = g.proyectos.map((p) => p.id);
        fullComision.proyectosFuente = "vivo";
        (fullComision as any).proyectosActualizado = g.actualizado;
      }
    }

    // Sin listado oficial de tramitación: proyectos que la comisión trató según el registro oficial de sesiones
    // (boletines de sus citaciones), con el título del listado oficial de la Cámara. Nada se inventa.
    if (fullComision.proyectosFuente !== "vivo") {
      try {
        const sesiones = await sesionesRegistradasDeComision(fullComision.id);
        const porBoletin = new Map<string, { veces: number; ultima: string; primera: string }>();
        for (const se of sesiones) for (const b of se.boletines || []) {
          const x = porBoletin.get(b) || { veces: 0, ultima: "", primera: "9999" };
          x.veces++; if (se.fecha > x.ultima) x.ultima = se.fecha; if (se.fecha < x.primera) x.primera = se.fecha;
          porBoletin.set(b, x);
        }
        if (porBoletin.size) {
          await asegurarIndiceOficial();
          const maestro = new Map(getAllMasterProyectos().map((p) => [p.id.replace(/[^0-9]/g, ""), p]));
          const lista = Array.from(porBoletin.entries()).sort((a, b) => b[1].ultima.localeCompare(a[1].ultima)).map(([b, x]) => {
            const base = maestro.get(b.replace(/[^0-9]/g, "")) || resolveProyecto(b);
            return { ...base, comisionActual: fullComision.nombre, resumen: `Tratado en ${x.veces} ${x.veces === 1 ? "sesión" : "sesiones"} de la comisión según el registro oficial (${x.primera === x.ultima ? x.ultima : `${x.primera} a ${x.ultima}`}).` };
          });
          fullComision.proyectos = lista;
          fullComision.proyectosContados = lista.length;
          fullComision.proyectosIds = lista.map((p) => p.id);
          fullComision.proyectosFuente = "registro" as any;
        }
      } catch { /* sin registro: la lista queda vacía */ }
    }

    // Cruce con Proyectos de ley: fase oficial (ficha del Senado), urgencia y última sesión en comisión.
    try {
      const { resumenesFichas, actividadReciente, boletinNormal, faseOficial } = await import("../services/fichasProyectoService");
      const [fichas, act] = await Promise.all([resumenesFichas(), actividadReciente().catch(() => new Map<string, string>())]);
      const vacio = (v?: string) => !v || /^(no informad|sin informaci)/i.test(v);
      (fullComision as any).proyectos = ((fullComision as any).proyectos || []).map((p: any) => {
        const b = boletinNormal(p.id), f = fichas.get(b);
        return { ...p, etapa: f?.etapa && vacio(p.etapa) ? f.etapa : p.etapa, subetapa: f?.subetapa || p.subetapa, urgencia: f?.urgencia || p.urgencia, fase: faseOficial(f?.etapa || p.etapa, f?.subetapa || p.subetapa) || undefined, ultimaSesion: act.get(b) || undefined, conFicha: !!f };
      });
    } catch { /* sin cruce: queda la lista tal cual */ }
    return res.json(fullComision);
  }

  const todas = await getTodasComisiones();
  const matched = todas.find(c => c.id === id || c.id.replace(/^(cd|sr)-/, "") === id);

  if (!matched) {
    return res.status(404).json({ error: "Comisión no encontrada" });
  }

  const listadoSenado = await fetchProyectosListadoFromSenado();
  const proyectosSenado = listadoSenado.map(listadoToProyecto);
  const pMateria = proyectosSenado.filter(p => matched.nombre.toLowerCase().includes(p.materia.toLowerCase()));

  const enriched = {
    id: matched.id,
    nombre: matched.nombre,
    descripcion: matched.descripcion || `Comisión legislativa oficial del Congreso Nacional de Chile.`,
    periodo: (matched as any).senado ? "Senado · período legislativo 2026–2030" : "Cámara de Diputadas y Diputados · período legislativo 2026–2030",
    // Sin cifras inventadas: lo que no viene de una fuente oficial queda en 0 / vacío.
    sesionesRealizadas: 0,
    proyectosContados: pMateria.length,
    audienciasSostenidas: 0,
    documentosContados: 0,
    alertasActivas: 0,
    sesiones: [],
    proyectosIds: pMateria.map(p => p.id),
    audiencias: {
      sectorPublico: 0,
      sociedadCivil: 0,
      academia: 0,
      ultimasAsistencias: []
    },
    documentosGroups: [],
    actividades: [],
    integrantes: [],
    proyectos: pMateria.slice(0, 5)
  };

  res.json(enriched);
});

// ============================================================================
// 3.9 PIZARRA ATP -- visión transversal de investigaciones, demanda y agenda
// legislativa. La fuente de datos es intercambiable (ver pizarraService.ts).
// Si se define PIZARRA_TOKEN, todas las rutas /pizarra exigen ese token.
// ============================================================================
const exigirTokenPizarra = (req: Request, res: Response, next: () => void) => {
  const esperado = process.env.PIZARRA_TOKEN;
  if (!esperado) return next();
  const recibido = String(req.headers["x-pizarra-token"] || String(req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (recibido === esperado) return next();
  res.status(401).json({ error: "Acceso restringido: falta o es inválido el token de la Pizarra ATP.", requiereToken: true });
};

apiRouter.get("/pizarra", exigirTokenPizarra, async (req: Request, res: Response) => {
  const { datos, fuente } = obtenerDatos();
  const semana = semanaActual();

  // Agenda legislativa real de la semana (Cámara + Senado).
  const porComision = new Map<string, Set<string>>();
  const porBoletin = new Map<string, string[]>();
  let agendaDisponible = true;
  try {
    const [camara, senado] = await Promise.all([
      fetchCamaraCitacionesSemanalesLive(false),
      fetchSenadoCitacionesLive(false)
    ]);
    const registrar = (comision: string, boletines: unknown) => {
      if (!comision) return;
      const set = porComision.get(comision) || new Set<string>();
      for (const b of Array.isArray(boletines) ? boletines : []) {
        const bol = normalizarBoletin(String(b));
        set.add(bol);
        porBoletin.set(bol, [...(porBoletin.get(bol) || []), comision]);
      }
      porComision.set(comision, set);
    };
    for (const c of ((camara as any).todas || []) as any[]) registrar(c.comisionNombre, c.boletinesRelacionados);
    for (const c of ((senado as any).citaciones || (senado as any).todas || []) as any[]) registrar(c.comision, c.boletines);
  } catch {
    agendaDisponible = false;
  }
  const boletinesAgenda = new Set<string>(porBoletin.keys());

  const conexiones = detectarConexiones(datos, { boletines: boletinesAgenda, porBoletin });

  const desdeIso = semana.desde.toISOString().slice(0, 10);
  const nuevos = datos.investigaciones.filter((i) => i.fechaIngreso >= desdeIso);
  const activas = datos.investigaciones.filter((i) => i.estado === "en_curso");
  const areas = new Map<string, number>();
  for (const i of activas) areas.set(i.area, (areas.get(i.area) || 0) + 1);

  res.json({
    fuente,
    semana: { etiqueta: semana.etiqueta, desde: desdeIso, hasta: semana.hasta.toISOString().slice(0, 10) },
    agenda: {
      disponible: agendaDisponible,
      comisiones: porComision.size,
      proyectos: boletinesAgenda.size,
      porComision: [...porComision.entries()].map(([comision, b]) => ({ comision, boletines: [...b] })).sort((a, b) => b.boletines.length - a.boletines.length)
    },
    demanda: {
      nuevos: nuevos.length,
      comisiones: new Set(nuevos.filter((i) => i.comision).map((i) => i.comision)).size,
      parlamentarios: nuevos.filter((i) => i.tipo === "parlamentario").length
    },
    trabajo: {
      activas: activas.length,
      areas: [...areas.entries()].map(([area, cantidad]) => ({ area, cantidad })).sort((a, b) => b.cantidad - a.cantidad)
    },
    conexiones,
    investigaciones: datos.investigaciones.map(enmascarar),
    asignaciones: datos.asignaciones
  });
});

apiRouter.post("/pizarra/importar", exigirTokenPizarra, async (req: Request, res: Response) => {
  const { csv, tipo = "investigaciones", modo = "reemplazar" } = req.body as {
    csv?: string;
    tipo?: "investigaciones" | "asignaciones";
    modo?: "reemplazar" | "agregar";
  };
  if (!csv || typeof csv !== "string" || csv.trim().length < 10) {
    return res.status(400).json({ error: "Se requiere el contenido CSV en 'csv'." });
  }
  const modoFinal = modo === "agregar" ? "agregar" : "reemplazar";
  if (tipo === "asignaciones") {
    const r = parsearAsignacionesCsv(csv);
    if (r.registros.length === 0) return res.status(422).json({ error: "No se encontraron filas válidas.", rechazados: r.rechazados.slice(0, 20) });
    const out = guardarImportacion({ asignaciones: r.registros }, "agregar");
    return res.json({ aceptados: r.registros.length, rechazados: r.rechazados.slice(0, 20), ...out });
  }
  const r = parsearInvestigacionesCsv(csv);
  if (r.registros.length === 0) return res.status(422).json({ error: "No se encontraron filas válidas.", rechazados: r.rechazados.slice(0, 20) });
  const out = guardarImportacion({ investigaciones: r.registros }, modoFinal);
  res.json({ aceptados: r.registros.length, rechazados: r.rechazados.slice(0, 20), ...out });
});

apiRouter.post("/pizarra/restablecer-demo", exigirTokenPizarra, (req: Request, res: Response) => {
  restablecerDemo();
  res.json({ ok: true });
});

apiRouter.get("/pizarra/plantilla", exigirTokenPizarra, (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="plantilla_pizarra_atp.csv"');
  res.send("﻿" + PLANTILLA_CSV);
});

// ============================================================================
// 4. ALERTAS & SALA EN VIVO
// ============================================================================
// Alertas reales de los boletines seguidos (registro oficial, informes de sesión y cambios de estado oficiales).
// Ya no existen alertas simuladas ni creadas a mano.
apiRouter.get("/alertas", async (req: Request, res: Response) => {
  try {
    const { alertasReales } = await import("../services/alertasService");
    const boletines = String(req.query.boletines || "").split(",").map((x) => x.trim()).filter(Boolean);
    res.json(await alertasReales(boletines));
  } catch (err: any) { res.json([]); }
});

// Alertas por tópico: en vez de un filtro de palabras clave en el cliente
// (lo que había antes), se le pasa a la IA la lista real de citaciones de la
// semana (Cámara + Senado) con su materia textual, y se le pide que identifique
// cuáles tienen relación real con los tópicos suscritos -- citando el número
// exacto de la citación de la lista, para que no pueda inventar una sesión que
// no existe. Si la IA no responde, se devuelve una lista vacía (no fallback
// inventado), igual que en Derecho Comparado.
apiRouter.post("/alertas/evaluar-topicos", async (req: Request, res: Response) => {
  const { keywords } = req.body as { keywords?: string[] };
  if (!Array.isArray(keywords) || keywords.length === 0) {
    return res.json({ alertas: [], aiDisponible: true, totalCitacionesRevisadas: 0 });
  }

  try {
    const [camaraData, senadoData] = await Promise.all([
      fetchCamaraCitacionesSemanalesLive(false).catch(() => ({ todas: [] as any[] })),
      fetchSenadoCitacionesLive(false).catch(() => ({ citaciones: [] as any[] }))
    ]);

    const candidatos = [
      ...(((camaraData as any).todas || []) as any[]).map((c: any) => ({
        chamber: "Cámara de Diputados",
        comision: c.comisionNombre || "Comisión",
        fecha: c.fecha || "",
        materia: String(c.materia || "").slice(0, 400),
        boletines: Array.isArray(c.boletinesRelacionados) ? c.boletinesRelacionados : []
      })),
      ...(((senadoData as any).citaciones || []) as any[]).map((c: any) => ({
        chamber: "Senado",
        comision: c.comision || "Comisión",
        fecha: c.fecha || "",
        materia: String(c.materia || "").slice(0, 400),
        boletines: Array.isArray(c.boletines) ? c.boletines : []
      }))
    ].filter((c) => c.materia.trim().length > 0);

    if (candidatos.length === 0) {
      return res.json({ alertas: [], aiDisponible: true, totalCitacionesRevisadas: 0 });
    }

    const listado = candidatos
      .map((c, i) => `${i + 1}. [${c.chamber}] ${c.comision} — ${c.fecha}\nMateria: ${c.materia}\nBoletines: ${c.boletines.join(", ") || "ninguno"}`)
      .join("\n\n");

    const prompt = `Eres un analista legislativo del Congreso de Chile. A continuación hay una lista numerada de citaciones REALES de comisiones de esta semana (Cámara de Diputados y Senado), y una lista de tópicos que un equipo de asuntos públicos quiere monitorear.

TÓPICOS A MONITOREAR:
${keywords.map((k) => `- ${k}`).join("\n")}

CITACIONES (numeradas):
${listado}

Identifica ÚNICAMENTE las citaciones cuya "Materia" tenga relación real y directa con alguno de los tópicos -- no fuerces coincidencias genéricas o forzadas. Usa SIEMPRE el número exacto de la citación tal como aparece en la lista.

Responde ÚNICAMENTE con un array JSON válido, sin texto adicional, con este esquema exacto:
[{"numero": 3, "topico": "ciberseguridad", "razon": "La materia trata sobre infraestructura crítica de telecomunicaciones."}]

Si no hay ninguna coincidencia real, responde exactamente: []`;

    const texto = await generarContenidoUniversalIA(prompt, 1800);
    const matches = texto ? safeJsonParse<Array<{ numero: number; topico: string; razon: string }>>(texto) : null;

    if (!Array.isArray(matches)) {
      return res.json({ alertas: [], aiDisponible: false, totalCitacionesRevisadas: candidatos.length });
    }

    const alertas = matches
      .map((m) => {
        const c = candidatos[(m.numero || 0) - 1];
        if (!c || !m.topico) return null;
        return {
          id: `alerta-topico-${c.chamber}-${c.comision}-${c.fecha}-${m.topico}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          titulo: `"${m.topico}" en tabla de ${c.comision}`,
          subtitulo: `${m.razon || ""} (${c.chamber}, ${c.fecha})`,
          boletinId: c.boletines[0] || "",
          tipo: "citacion" as const,
          fecha: c.fecha,
          tiempo: c.fecha,
          leida: false
        };
      })
      .filter((a): a is NonNullable<typeof a> => a !== null);

    res.json({ alertas, aiDisponible: true, totalCitacionesRevisadas: candidatos.length });
  } catch (error: any) {
    console.error("Error evaluando tópicos de alerta:", error);
    res.status(500).json({ error: "Error al evaluar tópicos de alerta" });
  }
});

// Transcripción automática en segundo plano: un paso por llamada (lo invoca un programador externo con CRON_SECRET).
async function pasoAuto(req: Request, res: Response) {
  const secreto = String(process.env.CRON_SECRET || "").trim();
  if (!secreto) return res.status(503).json({ ok: false, error: "Falta CRON_SECRET en Vercel." });
  // Se toleran espacios o saltos de línea sobrantes al copiar la clave.
  const recibido = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  if (recibido !== secreto) return res.status(401).json({ ok: false, error: `No autorizado: la clave recibida no coincide con CRON_SECRET de Vercel (largo recibido ${recibido.length}, esperado ${secreto.length}).` });
  // Con ?segundoPlano=1 responde al instante y sigue trabajando (para programadores con límite de espera corto,
  // como cron-job.org). Usa el "waitUntil" de Vercel para que la función no se detenga al responder.
  if (req.query.segundoPlano === "1") {
    const trabajo = pasoEncadenado(baseDe(req)).catch((e) => console.warn("Paso automático:", e?.message || e));
    const ctx = (globalThis as any)[Symbol.for("@vercel/request-context")]?.get?.();
    if (ctx?.waitUntil) ctx.waitUntil(trabajo);
    return res.status(202).json({ ok: true, aceptado: true, detalle: "Paso iniciado en segundo plano." });
  }
  try {
    const r = await pasoTranscripcionAutomatica();
    // Si la transcripción está iniciada desde el navegador, la tarea diaria retoma la cadena.
    const control = await leerControl();
    if (control.activa && r.ok && !["nada", "tope", "inactiva", "sin_youtube", "ocupado"].includes(r.accion)) {
      const sig = siguientePaso(control.base || baseDe(req));
      const ctx = (globalThis as any)[Symbol.for("@vercel/request-context")]?.get?.();
      if (ctx?.waitUntil) ctx.waitUntil(sig); else await sig;
    }
    res.json(r);
  }
  catch (err: any) { res.status(500).json({ ok: false, error: err?.message || String(err) }); }
}
/** Dirección pública de la app (para que se llame a sí misma). */
function baseDe(req: Request): string {
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "");
  return host ? `https://${host.split(",")[0].trim()}` : (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");
}
// Iniciar y detener desde el navegador (exige sesión iniciada en la app).
apiRouter.post("/transcripcion/automatica/iniciar", async (req: Request, res: Response) => {
  try {
    if (!String(process.env.CRON_SECRET || "").trim()) return res.status(503).json({ ok: false, error: "Falta CRON_SECRET en Vercel." });
    const base = baseDe(req);
    await fijarControl({ activa: true, base, iniciadaEn: new Date().toISOString() });
    const sig = siguientePaso(base);
    const ctx = (globalThis as any)[Symbol.for("@vercel/request-context")]?.get?.();
    if (ctx?.waitUntil) ctx.waitUntil(sig); else await sig;
    res.json({ ok: true, ...(await leerControl()) });
  } catch (err: any) { res.status(500).json({ ok: false, error: err?.message || String(err) }); }
});
apiRouter.post("/transcripcion/automatica/detener", async (_req: Request, res: Response) => {
  try { await fijarControl({ activa: false }); res.json({ ok: true, ...(await leerControl()) }); }
  catch (err: any) { res.status(500).json({ ok: false, error: err?.message || String(err) }); }
});
// La extensión de navegador: ver el estado, iniciar, detener o pedir un paso (con la clave de importación).
apiRouter.post("/transcripcion/automatica/extension", expressText({ type: "text/plain", limit: "100kb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (!token) return res.status(503).json({ ok: false, error: "Falta CITACIONES_IMPORT_TOKEN en Vercel." });
  if (body?.token !== token) return res.status(401).json({ ok: false, error: "Clave de importación inválida." });
  const ctx = (globalThis as any)[Symbol.for("@vercel/request-context")]?.get?.();
  const enFondo = (p: Promise<any>) => { if (ctx?.waitUntil) ctx.waitUntil(p); return p; };
  try {
    const base = baseDe(req);
    if (body.accion === "iniciar") { await fijarControl({ activa: true, base, iniciadaEn: new Date().toISOString() }); enFondo(siguientePaso(base)); }
    else if (body.accion === "detener") await fijarControl({ activa: false });
    else if (body.accion === "paso") {
      // Respaldo mientras el navegador está abierto: si está en marcha y no hay paso en curso, da un empujón a la cadena.
      const control = await leerControl();
      if (control.activa) enFondo(pasoEncadenado(control.base || base));
    }
    const e = await estadoTranscripcionAutomatica();
    res.json({ ok: true, activa: !!e.control?.activa, servidor: e.configuracion.activa, tramosHoy: e.tramosHoy, maxTramosDia: e.configuracion.maxTramosDia, porEstado: e.porEstado, ultimoPaso: e.control?.ultimoPaso || null });
  } catch (err: any) { res.status(500).json({ ok: false, error: err?.message || String(err) }); }
});
apiRouter.get("/transcripcion/automatica/paso", pasoAuto);
apiRouter.post("/transcripcion/automatica/paso", pasoAuto);
// Comisiones prioritarias de la transcripción automática (se completan una a una, en este orden).
apiRouter.post("/transcripcion/automatica/prioridad", async (req: Request, res: Response) => {
  const lista = (Array.isArray(req.body?.comisiones) ? req.body.comisiones : []).map((x: any) => String(x).trim()).filter((x: string) => /^(cd|sr)-[a-z0-9-]+$/.test(x)).slice(0, 10);
  try { await fijarControl({ prioridad: lista } as any); res.json({ ok: true, prioridad: lista }); }
  catch (err: any) { res.status(500).json({ ok: false, error: err?.message || String(err) }); }
});
apiRouter.get("/transcripcion/automatica/estado", async (_req: Request, res: Response) => {
  try { res.json(await estadoTranscripcionAutomatica()); }
  catch (err: any) { res.json({ error: err?.message || String(err) }); }
});

// Historial del proyecto ("anamnesis legislativa"): por comisión, con traspasos, tiempos y síntesis.
apiRouter.get("/proyecto/:id/historial", async (req: Request, res: Response) => {
  try { res.json(await construirHistorial(String(req.params.id).slice(0, 20), { forzar: req.query.forzar === "1", soloGuardado: req.query.rapido === "1" })); }
  catch (err: any) { res.json({ disponible: false, motivo: err?.message || String(err), boletin: req.params.id, comisiones: [], sala: [] }); }
});

// Lo visto en comisiones sobre un boletín (informes de sesión desde las transcripciones + resumen consolidado).
apiRouter.get("/proyecto/:id/resumen-comisiones", async (req: Request, res: Response) => {
  try { res.json(await resumenComisionesBoletin(String(req.params.id).slice(0, 20), { forzar: req.query.forzar === "1", soloGuardado: req.query.rapido === "1" })); }
  catch (err: any) { res.json({ disponible: false, motivo: err?.message || String(err), sesiones: [] }); }
});

// Informe de una sesión de comisión redactado solo a partir de su transcripción (validado contra ella).
apiRouter.post("/sesion/informe", async (req: Request, res: Response) => {
  const b: any = req.body || {};
  if (!Array.isArray(b.segmentos)) return res.status(400).json({ disponible: false, motivo: "Falta la transcripción." });
  const str = (v: any, n: number) => String(v ?? "").slice(0, n);
  res.json(await generarInformeSesion({
    segmentos: b.segmentos.slice(0, 20000),
    tabla: (Array.isArray(b.tabla) ? b.tabla : []).map((t: any) => str(t, 1500)).slice(0, 40),
    boletines: (Array.isArray(b.boletines) ? b.boletines : []).map((t: any) => str(t, 20)).slice(0, 40),
    comision: str(b.comision, 200), fecha: str(b.fecha, 80), parcial: !!b.parcial,
  }));
});

// Sala de sesiones de la semana (Cámara: opendata; Senado: tabla semanal), cada punto ligado a su boletín.
apiRouter.get("/sala", async (_req: Request, res: Response) => {
  try { res.json(await salaSemana()); }
  catch (err: any) { res.status(500).json({ error: err?.message || String(err) }); }
});

// Tabla semanal de la Sala del Senado enviada por la extensión (web-back.senado.cl/api/weekly_table).
apiRouter.post("/senado/sala/importar", expressText({ type: "text/plain", limit: "5mb" }), async (req: Request, res: Response) => {
  let body: any = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { return res.status(400).json({ ok: false, error: "Cuerpo no es JSON válido." }); } }
  const token = process.env.CITACIONES_IMPORT_TOKEN;
  if (token && body?.token !== token) return res.status(401).json({ ok: false, error: "Token de importación inválido." });
  if (!body?.raw || !Array.isArray(body.raw.data)) return res.status(400).json({ ok: false, error: "Falta la tabla semanal de web-back.senado.cl." });
  try { res.json({ ok: true, ...(await importarTablaSenado(body.raw)) }); }
  catch (err: any) { res.status(422).json({ ok: false, error: err?.message || String(err) }); }
});

// Paso de un boletín por la Sala de ambas cámaras (tablas del Senado y votaciones de la Cámara registradas).
apiRouter.get("/proyecto/:id/sala", async (req: Request, res: Response) => {
  try { res.json({ disponible: true, sesiones: await sesionesSalaDeBoletin(String(req.params.id).slice(0, 20)) }); }
  catch (err: any) { res.json({ disponible: false, motivo: err?.message || String(err), sesiones: [] }); }
});

// ============================================================================
// 5. GLOBAL SEARCH
// ============================================================================
apiRouter.get("/global-search", async (req: Request, res: Response) => {
  const rawQ = req.query.q ? String(req.query.q).trim() : "";
  if (!rawQ) {
    return res.json({ proyectos: [], comisiones: [], autores: [], documentos: [], comparada: [] });
  }

  await asegurarIndiceOficial();
  const unified = performUnifiedSearch(rawQ);
  const q = rawQ.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  let liveProys: Proyecto[] = [];
  try {
    const listadoSenado = await fetchProyectosListadoFromSenado();
    const proyectosSenado = listadoSenado.map(listadoToProyecto);
    liveProys = proyectosSenado.filter(p => {
      const normId = (p.id || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const normTit = (p.titulo || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const normMat = (p.materia || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return normId.includes(q) || normTit.includes(q) || normMat.includes(q);
    });
  } catch (err) {
    console.warn("Could not fetch live senado projects list for search:", err);
  }

  // Query live LeyChile norms for Chilean legislation references
  let liveChileNormas: ResultadoComparado[] = [];
  try {
    liveChileNormas = await buscarChile(rawQ);
  } catch (err) {
    console.warn("Could not fetch live LeyChile norms for search:", err);
  }

  const mergedComparada = [
    ...liveChileNormas.map(n => ({
      id: n.titulo,
      titulo: n.titulo,
      pais: n.pais,
      fuente: n.fuente,
      materia: rawQ,
      url: n.url
    })),
    ...unified.comparada
  ];

  const mergedProjectsMap = new Map<string, Proyecto>();
  for (const p of unified.proyectos) {
    if (p && p.id) mergedProjectsMap.set(p.id, p);
  }
  for (const p of liveProys) {
    if (p && p.id && !mergedProjectsMap.has(p.id)) {
      mergedProjectsMap.set(p.id, p);
    }
  }
  const finalProjects = Array.from(mergedProjectsMap.values());

  res.json({
    proyectos: finalProjects.slice(0, 15),
    comisiones: unified.comisiones.slice(0, 10),
    autores: unified.autores.slice(0, 10),
    documentos: unified.documentos,
    comparada: mergedComparada.slice(0, 15),
    webLinks: unified.webLinks
  });
});

// ============================================================================
// 6. DERECHO COMPARADO
// ============================================================================
apiRouter.get("/derecho-comparado", async (req: Request, res: Response) => {
  // Se acota el largo: la consulta viaja a decenas de fuentes externas y al modelo de traducción.
  const q = req.query.q ? String(req.query.q).replace(/\s+/g, " ").trim().slice(0, 200) : "";
  if (q.length < 2) {
    return res.json({ resultados: [], fuentesConsultadas: [], fuentesFallidas: [] });
  }
  try {
    res.json(await buscarDerechoComparado(q));
  } catch (err: any) {
    res.status(502).json({ resultados: [], fuentesConsultadas: [], fuentesFallidas: [], error: `No se pudo completar la búsqueda: ${err?.message || err}` });
  }
});

// Informe redactado de UN punto de la matriz comparada, a partir solo de lo que dice cada norma.
apiRouter.post("/derecho-comparado/informe-punto", async (req: Request, res: Response) => {
  const { query, dimension, lecturaJuridica, paises } = req.body as {
    query?: string;
    dimension?: string;
    lecturaJuridica?: string;
    paises?: Array<{ pais: string; norma?: string; texto?: string }>;
  };
  if (!query || !dimension || !Array.isArray(paises) || paises.length === 0) {
    return res.status(400).json({ error: "Se requiere 'query', 'dimension' y 'paises'." });
  }
  const bloque = paises
    .filter((p) => p.texto && !/^(—|No especificado|Aún no analizado|No disponible)/i.test(p.texto))
    .map((p) => `[${p.pais}] ${p.norma || ""}\n${p.texto}`)
    .join("\n\n");
  if (!bloque) return res.json({ texto: null, error: "Aún no hay disposiciones analizadas para este punto. Presiona 'Comparar y Generar Todo' primero." });

  const prompt = `Actúa como analista de Asesoría Técnica Parlamentaria. Redacta el informe del siguiente punto de una matriz de derecho comparado sobre "${query}".

PUNTO: ${dimension}

Lo que dispone cada norma (único material permitido):
${bloque}
${lecturaJuridica ? `\nLectura comparativa previa: ${lecturaJuridica}\n` : ""}
Estructura obligatoria en Markdown, con subtítulos de nivel 3:
### Qué regula este punto
1 párrafo.
### Cómo lo resuelve cada país
1 párrafo por país, nombrándolo y citando el artículo o sección cuando conste.
### Coincidencias y diferencias
1 párrafo.
### Consideraciones para Chile
1 párrafo, formulado como consideraciones ("podría considerarse...") sin inventar hechos.

Reglas: formal y objetivo; usa SOLO el material entregado; no inventes artículos, plazos, cifras ni órganos; si algo no consta, di "el material analizado no lo detalla" (nunca afirmes que una norma carece de algo). Entre 300 y 450 palabras. Responde solo con el informe.`;

  const attempts: AIProviderAttempt[] = [];
  const texto = await generarContenidoUniversalIA(prompt, 1800, attempts);
  if (texto && texto.trim().length > 80) return res.json({ texto: texto.trim() });
  res.json({ texto: null, error: "No se pudo redactar el informe.", aiDiagnostics: attempts });
});

// Visita cada enlace y devuelve su estado real (ok / roto / bloqueado por verificación humana).
apiRouter.post("/derecho-comparado/validar-enlaces", async (req: Request, res: Response) => {
  const { urls } = req.body as { urls?: string[] };
  if (!Array.isArray(urls) || urls.length === 0) return res.json({ enlaces: [] });
  res.json({ enlaces: await validarEnlaces(urls) });
});

// Cruce del boletín con su moción/mensaje original y las normas de otros países.
apiRouter.post("/derecho-comparado/cruce-boletin", async (req: Request, res: Response) => {
  const body = req.body as EntradaCruce;
  if (!body?.boletin || !body?.titulo || !Array.isArray(body.fuentes)) {
    return res.status(400).json({ error: "Se requiere boletin, titulo y fuentes." });
  }
  res.json(await cruzarBoletin(body));
});

apiRouter.post("/derecho-comparado/redactar",async (req: Request, res: Response) => {
  const { query, resultados } = req.body as { query?: string; resultados?: ResultadoComparado[] };
  if (!query || !Array.isArray(resultados) || resultados.length === 0) {
    return res.status(400).json({ error: "Se requiere 'query' y una lista de 'resultados' no vacía." });
  }

  const listado = resultados
    .map((r, i) => `${i + 1}. [${r.pais}] ${r.titulo} — Fuente: ${r.fuente}${r.fecha ? `, ${r.fecha}` : ""}${r.url ? ` (${r.url})` : ""}`)
    .join("\n");

  const prompt = `Actúa como un analista de Asesoría Técnica Parlamentaria de la Biblioteca del Congreso Nacional de Chile (BCN), redactando secciones de un informe de legislación comparada sobre "${query}". A continuación se listan resultados REALES obtenidos de bases legislativas oficiales de distintos países.

Resultados:
${listado}

Responde ÚNICAMENTE con un objeto JSON válido, compacto, sin texto adicional antes ni después, con este esquema exacto:
{"marcoConceptual":"...","analisis":"..."}

Donde:
- "marcoConceptual": SOLO si la materia "${query}" involucra terminología técnica, jurídica o socialmente disputada que requiera aclararse antes de comparar países (ej. distinciones conceptuales, definiciones legales divergentes entre ordenamientos), escribe un párrafo breve (máx. 120 palabras) que explique esos conceptos de forma neutral, EXCLUSIVAMENTE con base en lo que ya es de conocimiento general sobre esos términos, sin atribuir definiciones a autores o fuentes específicas que no estén en la lista de resultados. Si la materia es suficientemente clara y no lo amerita (la mayoría de los casos), responde "" (cadena vacía).
- "analisis": uno o dos párrafos (máx. 200 palabras en total) en prosa formal, tercera persona, sin emojis ni viñetas -- el mismo registro que usan los informes de Asesoría Técnica Parlamentaria de la BCN: comparando brevemente los enfoques regulatorios identificados entre las jurisdicciones listadas y señalando, de forma prudente y sin sobre-afirmar, qué aspectos podrían ser de interés para la discusión legislativa en Chile.

En ambos campos usa EXCLUSIVAMENTE los títulos, países y fuentes entregados arriba; no inventes contenido normativo, cifras, sanciones, jurisprudencia ni disposiciones que no estén respaldadas por lo listado.`;

  const respuestaIA = await generarContenidoUniversalIA(prompt, 900);
  if (respuestaIA) {
    const parsed = safeJsonParse<{ marcoConceptual?: string; analisis?: string }>(respuestaIA);
    if (parsed && parsed.analisis) {
      return res.json({ texto: parsed.analisis, marcoConceptual: parsed.marcoConceptual || undefined });
    }
  }

  const paises = Array.from(new Set(resultados.map(r => r.pais)));
  const chilenos = resultados.filter(r => r.pais === "Chile");
  const textoFallback = `El examen de derecho comparado sobre "${query}" reúne registros en ${paises.length} jurisdicciones (${paises.join(", ")}). ${chilenos.length > 0 ? `En Chile, el marco regulatorio central corresponde a ${chilenos.map(c => c.titulo).join(", ")}. ` : ""}A nivel internacional, los ordenamientos consultados establecen directrices focalizadas en estándares regulatorios, deberes de cumplimiento y regímenes de fiscalización.`;
  res.json({ texto: textoFallback });
});

// Informe Técnico por SECCIONES: cada llamada redacta una parte (introducción,
// un país, o conclusiones). Un solo llamado para todo el informe topaba el
// límite de tokens de salida de los modelos gratuitos y producía textos cortos
// y genéricos; por secciones cada parte se desarrolla con párrafos completos.
// Todo se basa ÚNICAMENTE en las disposiciones reales ya extraídas del texto de
// cada norma (y las celdas de la matriz), nunca en los títulos solos.
apiRouter.post("/derecho-comparado/informe-seccion", async (req: Request, res: Response) => {
  const { query, tipo, items, item, matrizPais, seccionesPrevias } = req.body as {
    query?: string;
    tipo?: "introduccion" | "pais" | "conclusiones";
    items?: Array<{ pais: string; titulo: string; descripcion?: string; puntos?: string[] }>;
    item?: { pais: string; titulo: string; descripcion?: string; puntos?: string[] };
    matrizPais?: Array<{ dimension: string; valor: string }>;
    seccionesPrevias?: Array<{ pais: string; texto: string }>;
  };
  if (!query || !tipo) {
    return res.status(400).json({ error: "Se requiere 'query' y 'tipo'." });
  }

  const ESTILO = `Actúa como un analista experto en políticas públicas y regulación comparada, redactando una sección de un informe técnico de Asesoría Técnica Parlamentaria sobre "${query}".

Estilo: formal, académico, objetivo e institucional. Escribe párrafos completos y bien desarrollados (nada de listas de viñetas ni frases sueltas): cada párrafo de 4 a 7 oraciones, con una idea central, conectores lógicos y terminología jurídica precisa.
Precisión: basa TODO únicamente en el material entregado; no inventes artículos, cifras, plazos, organismos ni sanciones. Cita el artículo o sección cuando aparezca en el material e incorpora literalmente, entre comillas, las citas textuales que ahí figuren. Si un dato no está disponible, dilo en una frase explícita (por ejemplo "El texto analizado no precisa los plazos...") en vez de rellenar con generalidades. No agregues atribuciones, ámbitos, efectos ni funciones que no consten en el material, aunque sean habituales en este tipo de normas o los conozcas por otras fuentes: si el material no lo dice, no lo afirmes. Además, el material es un extracto parcial de la norma: que un dato NO figure en el material NO significa que la norma no lo establezca. Nunca afirmes que una norma "carece de", "no regula" o "no define" algo; di únicamente que "el material analizado no lo detalla".
Formato: Markdown. Responde ÚNICAMENTE con la sección pedida, sin preámbulo ni cierre, y usa exactamente los subtítulos de nivel 3 ("###") indicados.`;

  let prompt = "";
  let maxTokens = 2000;

  if (tipo === "pais") {
    if (!item || !item.pais) return res.status(400).json({ error: "Se requiere 'item'." });
    const puntos = (item.puntos || []).map((p) => `- ${p}`).join("\n") || "(no se pudo extraer texto sustantivo de la fuente oficial)";
    const matriz = (matrizPais || []).filter((m) => m.valor && !/^No especificado/i.test(m.valor)).map((m) => `- ${m.dimension}: ${m.valor}`).join("\n");
    prompt = `${ESTILO}

SECCIÓN A REDACTAR: el régimen de ${item.pais} (${item.titulo}).

Descripción oficial: ${item.descripcion || "(no disponible)"}

Disposiciones reales extraídas del texto de la norma:
${puntos}
${matriz ? `\nSíntesis por dimensión ya elaborada a partir de esa norma:\n${matriz}\n` : ""}
Estructura obligatoria (cada subtítulo seguido de 1 a 2 párrafos):
### Marco normativo
La norma principal, su objeto, ámbito de aplicación, definiciones clave y sujetos alcanzados.
### Institucionalidad y fiscalización
Los organismos o autoridades que intervienen, sus atribuciones y cómo se articula la supervisión.
### Derechos y obligaciones
Los derechos o garantías reconocidos y los deberes impuestos a los sujetos obligados, con los mecanismos o instrumentos específicos.
### Sanciones, plazos y vigencia
El régimen de infracciones y sanciones, los plazos relevantes y la entrada en vigencia o normas transitorias.

Extensión total de la sección: entre 450 y 650 palabras.`;
    maxTokens = 2200;
  } else if (tipo === "introduccion") {
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: "Se requiere 'items'." });
    const bloque = items
      .map((it) => `- ${it.pais} — ${it.titulo}: ${it.descripcion || "(sin descripción)"}${it.puntos && it.puntos.length > 0 ? `\n  Disposiciones destacadas: ${it.puntos.slice(0, 3).join(" | ")}` : ""}`)
      .join("\n");
    prompt = `${ESTILO}

SECCIÓN A REDACTAR: resumen e introducción del informe, que compara los regímenes de ${items.map((i) => i.pais).join(", ")}.

Material (normas analizadas):
${bloque}

Estructura obligatoria:
### Resumen
Un único párrafo de 100 a 140 palabras que sintetice qué se compara y los principales hallazgos que surgen del material.
### Introducción
Tres párrafos: (1) contexto general y relevancia de la materia; (2) objetivos de la regulación en esta materia; (3) propósito, alcance y fuentes del análisis comparado, mencionando las normas analizadas por país.

Extensión total: entre 350 y 450 palabras.`;
    maxTokens = 1800;
  } else if (tipo === "conclusiones") {
    if (!Array.isArray(seccionesPrevias) || seccionesPrevias.length === 0) return res.status(400).json({ error: "Se requiere 'seccionesPrevias'." });
    const bloque = seccionesPrevias.map((s) => `[${s.pais}]\n${s.texto.slice(0, 2600)}`).join("\n\n");
    const hayChile = seccionesPrevias.some((s) => /chile/i.test(s.pais));
    prompt = `${ESTILO}

SECCIÓN A REDACTAR: conclusiones y análisis comparado, a partir EXCLUSIVAMENTE de las secciones ya redactadas de cada país:

${bloque}

Estructura obligatoria (cada subtítulo seguido de 1 a 2 párrafos):
### Similitudes
Elementos comunes entre los regímenes (principios, instituciones, instrumentos), nombrando los países.
### Diferencias
Divergencias sustantivas de diseño, alcance, institucionalidad y sanciones, nombrando los países.
### Buenas prácticas
Soluciones normativas o institucionales que destacan, indicando en qué país se observan.
### Lecciones para Chile
${hayChile ? "Contrasta el régimen chileno con los demás países analizados y señala qué elementos de estos podría considerar Chile, o qué aspectos del modelo chileno destacan." : "Señala qué elementos de los regímenes analizados podría considerar el legislador chileno."} Formula las lecciones como consideraciones fundadas únicamente en lo expuesto en las secciones anteriores (por ejemplo "podría considerarse..."), sin inventar hechos nuevos. IMPORTANTE: no atribuyas deficiencias ni vacíos a ningún régimen (incluido el chileno) por el simple hecho de que el material extraído no detalle un aspecto; solo contrasta diferencias que consten expresamente en las secciones anteriores y, cuando un aspecto no pueda contrastarse por falta de información, indícalo así.

Extensión total: entre 550 y 750 palabras.`;
    maxTokens = 2600;
  } else {
    return res.status(400).json({ error: "'tipo' inválido." });
  }

  const attempts: AIProviderAttempt[] = [];
  const texto = await generarContenidoUniversalIA(prompt, maxTokens, attempts);
  if (texto && texto.trim().length > 80) {
    return res.json({ texto: texto.trim() });
  }
  res.json({ texto: null, aiDiagnostics: attempts });
});

apiRouter.post("/derecho-comparado/analizar", async (req: Request, res: Response) => {
  const { query, resultado } = req.body as { query?: string; resultado?: ResultadoComparado };
  if (!query || !resultado || !resultado.titulo) {
    return res.status(400).json({ error: "Se requiere 'query' y 'resultado'." });
  }

  // Para normas chilenas de LeyChile, el texto articulado completo (vía la
  // API oficial opt=7) da mucho más de donde citar textualmente que el HTML
  // genérico de la página de navegación -- se prefiere ese cuando aplica.
  const textoNormaCompleto = resultado.pais === "Chile" && resultado.url
    ? await fetchTextoNormaLeyChileCompleto(resultado.url)
    : null;
  const lecturaGenerica = textoNormaCompleto || !resultado.url ? null : await fetchTextoFuenteConProveniencia(resultado.url, query);
  const textoFuente = textoNormaCompleto || lecturaGenerica?.texto || null;
  // Huella SHA-256 y datos de la respuesta original cuando el texto vino de una API oficial.
  const proveniencia = lecturaGenerica?.proveniencia;

  const diagnosticoIA: AIProviderAttempt[] = [];
  if (textoFuente) {
    const prompt = `Eres un analista de Asesoría Técnica Parlamentaria de la Biblioteca del Congreso Nacional de Chile, redactando la sección de un país en un informe de legislación comparada. A continuación se entrega el TEXTO REAL extraído de la fuente oficial "${resultado.titulo}" (${resultado.pais}), en relación a la materia "${query}".

Texto de la fuente:
"""
${textoFuente}
"""

Primero evalúa si el texto entregado corresponde efectivamente al CUERPO de la norma (artículos, disposiciones) o si en cambio es una página de archivo, índice, buscador, menú de navegación u otro contenido que NO contiene el texto legal sustantivo (esto pasa con frecuencia en portales de repositorios oficiales extranjeros).

Responde ÚNICAMENTE con un objeto JSON válido, compacto, sin texto adicional, con uno de estos dos esquemas:

- Si el texto SÍ contiene disposiciones sustantivas: {"disponible":true,"puntos":["- Artículo 8: Registro de mascotas: Establece la obligación de inscribir a los animales en un registro municipal dentro de los 30 días siguientes a su adquisición.", "..."]}
  Identifica entre 8 y 12 artículos, secciones o disposiciones sustantivos EN RELACIÓN A LA MATERIA CONSULTADA, basándote EXCLUSIVAMENTE en el texto entregado. Procura cubrir, cuando el texto lo permita, ejes distintos: objeto y ámbito de aplicación, definiciones clave, sujetos obligados y destinatarios, derechos o garantías, obligaciones y deberes, autoridad u organismo competente, fiscalización, infracciones y sanciones, procedimientos y plazos, y entrada en vigencia o normas transitorias. Cada punto identifica el artículo o sección (número o nombre tal como aparece en el texto) seguido de una explicación de 1 a 3 oraciones en prosa de qué prohíbe, permite, obliga o establece, incluyendo cifras, plazos, montos y nombres de organismos EXACTAMENTE como aparecen. Para al menos 4 de esos puntos, incluye una cita textual breve (máx. 30 palabras) entre comillas del pasaje exacto del texto -- no la parafrasees, cópiala literal.
- Si el texto NO contiene disposiciones sustantivas (es una página de archivo/índice/buscador/menú): {"disponible":false,"motivo":"Explicación breve de qué es efectivamente el texto obtenido (ej. página de índice del archivo oficial) y que no permite identificar disposiciones sobre la materia consultada."}

Redacta SIEMPRE en español, incluso si el texto de la fuente original está en otro idioma (portugués, inglés, alemán, francés, etc.): traduce tu explicación de cada disposición al español. Las citas textuales entre comillas puedes mantenerlas en el idioma original del texto, agregando inmediatamente después su traducción al español entre paréntesis.

No inventes disposiciones que no estén en el texto entregado bajo ninguna circunstancia.`;

    // 1200 se quedaba corto para el análisis más profundo con citas literales
    // que ahora se pide (antes 600, ya se había subido una vez por el mismo
    // problema con modelos de razonamiento que gastan presupuesto "pensando"
    // antes de responder -- ver nota en generarConGroq/aiService.ts).
    // Hasta 2 intentos: la extracción por IA falla de forma intermitente (cuota,
    // respuesta truncada o no JSON) y caer a la heurística deja la sección de la
    // norma sin artículos concretos; un segundo intento suele resolverlo.
    for (let intento = 1; intento <= 2; intento++) {
      const textoIA = await generarContenidoUniversalIA(prompt, 3500, diagnosticoIA);
      if (!textoIA) continue;
      let parsed: { disponible?: boolean; puntos?: string[]; motivo?: string } | null = null;
      try {
        parsed = safeJsonParse<{ disponible?: boolean; puntos?: string[]; motivo?: string }>(textoIA);
      } catch {
        // Respuesta truncada: se rescatan los puntos (strings) completos que sí llegaron.
        const m = textoIA.match(/"puntos"\s*:\s*\[([\s\S]*)/);
        if (m) {
          const rescatados = [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) => {
            try { return JSON.parse('"' + x[1] + '"') as string; } catch { return ""; }
          }).filter((x) => x.length > 20);
          if (rescatados.length >= 3) parsed = { disponible: true, puntos: rescatados };
        }
      }
      if (parsed && parsed.disponible === false) {
        // La IA determinó honestamente que la fuente obtenida no es el texto
        // de la norma (ej. una página de archivo/índice) -- se muestra como
        // "no disponible" con el motivo, en vez de listar ese comentario
        // meta como si fueran puntos reales de análisis normativo.
        return res.json({
          puntos: [],
          disponible: false,
          mensaje: parsed.motivo || "La fuente obtenida no contiene el texto de la norma; revisa el enlace oficial directamente."
        });
      }
      if (parsed && parsed.disponible && Array.isArray(parsed.puntos) && parsed.puntos.length > 0) {
        const puntos = parsed.puntos.map((l) => String(l).replace(/^[-•]\s*/, "").trim()).filter((l) => l.length > 0);
        if (puntos.length > 0) {
          return res.json({ puntos, disponible: true, proveniencia });
        }
      }
    }
  }

  const puntosHeuristicos = extraerPuntosHeuristicos(query, resultado, textoFuente);
  res.json({ puntos: puntosHeuristicos, disponible: true, heuristico: true, aiDiagnostics: diagnosticoIA, proveniencia });
});

// Redacta un análisis comparativo REAL entre las normas que el usuario
// seleccionó para comparar, a partir de los puntos ya extraídos del texto
// real de cada una (por /derecho-comparado/analizar) -- no de los títulos.
// Reemplaza la antigua ficha "Se trata de una ley que regula..." (genérica,
// basada solo en el título) por una síntesis que efectivamente compara el
// contenido real entre los países seleccionados.
apiRouter.post("/derecho-comparado/sintetizar-comparacion", async (req: Request, res: Response) => {
  const { query, items } = req.body as {
    query?: string;
    items?: Array<{ pais: string; titulo: string; puntos: string[] }>;
  };
  if (!query || !Array.isArray(items) || items.length < 2) {
    return res.status(400).json({ error: "Se requiere 'query' y al menos 2 'items' con sus puntos." });
  }

  const bloque = items
    .map((it, i) => `${i + 1}. [${it.pais}] ${it.titulo}\n${(it.puntos || []).map((p) => `   - ${p}`).join("\n")}`)
    .join("\n\n");

  const prompt = `Actúa como un analista de Asesoría Técnica Parlamentaria de la Biblioteca del Congreso Nacional de Chile, redactando un análisis comparado sobre "${query}". A continuación se entregan los puntos REALES ya extraídos del texto de cada norma seleccionada por el usuario para comparar:

${bloque}

Redacta un análisis comparativo en prosa formal (entre 500 y 700 palabras -- desarróllalo con el mismo nivel de profundidad que un informe de Asesoría Técnica Parlamentaria de la BCN, no un resumen breve), en tercera persona, sin emojis ni viñetas, organizado en dos o tres párrafos, que efectivamente COMPARE el contenido entre estas jurisdicciones: qué enfoques comparten, en qué difieren sustantivamente (alcance, mecanismos, órgano fiscalizador, sanciones, plazos, etc. según lo que digan los puntos entregados), y qué podría ser relevante considerar para Chile a partir de ese contraste. Cuando alguno de los puntos entregados incluya una cita textual entre comillas, incorpórala literalmente en tu análisis (sin alterarla) para respaldar la comparación, en vez de solo parafrasearla.

USA EXCLUSIVAMENTE los puntos entregados arriba; no inventes disposiciones, cifras, citas ni mecanismos que no estén respaldados por ellos. No menciones sentencias, fallos judiciales ni jurisprudencia de ningún tribunal salvo que aparezcan explícitamente citados en los puntos entregados -- no tienes acceso a bases de jurisprudencia y no debes inventar casos ni referencias judiciales. Si los puntos no permiten comparar algún aspecto, omítelo en vez de inventarlo.

Responde solo con el análisis, sin encabezados ni markdown.`;

  // Con hasta 8 paises seleccionados (antes el tope era 4) el bloque de
  // puntos entregados a la IA es mas largo, asi que se sube el presupuesto
  // de salida para no truncar el analisis comparativo a mitad de oracion.
  const texto = await generarContenidoUniversalIA(prompt, 2000);
  if (texto) {
    return res.json({ analisis: texto });
  }

  const paises = items.map((it) => it.pais).join(", ");
  res.json({ analisis: `No fue posible generar el análisis comparativo con IA en este momento. Se seleccionaron ${items.length} normas de ${paises} sobre "${query}"; revisa los puntos sustantivos de cada una más abajo.` });
});

// Genera la "lectura jurídica" (la fila de análisis al pie de cada dimensión
// en la Matriz Comparada) a partir de los datos REALES ya obtenidos -- antes
// esas filas se habían reducido a frases fijas que solo explicaban qué
// significa el campo (ej. "Jerarquía normativa real según la fuente
// consultada"), en vez de dar una lectura jurídica comparativa real como
// hacían las matrices de ejemplo. Se pide una síntesis breve por dimensión,
// basada exclusivamente en lo ya extraído (descripción oficial y puntos
// reales de cada norma), nunca inventando contenido no respaldado por ellos.
apiRouter.post("/derecho-comparado/lectura-matriz", async (req: Request, res: Response) => {
  const { query, items } = req.body as {
    query?: string;
    items?: Array<{ pais: string; descripcion?: string; puntos?: string[] }>;
  };
  if (!query || !Array.isArray(items) || items.length < 2) {
    return res.status(400).json({ error: "Se requiere 'query' y al menos 2 'items'." });
  }

  const bloqueObjeto = items.map((it) => `- [${it.pais}] ${it.descripcion || "(sin descripción disponible)"}`).join("\n");
  const bloquePuntos = items
    .map((it) => `- [${it.pais}] ${(it.puntos && it.puntos.length > 0) ? it.puntos.join(" | ") : "(sin puntos extraídos del texto de esta norma todavía)"}`)
    .join("\n");

  const prompt = `Actúa como un analista de Asesoría Técnica Parlamentaria de la Biblioteca del Congreso Nacional de Chile, redactando la "lectura jurídica" al pie de dos filas de una matriz comparada sobre "${query}".

Descripciones oficiales del objeto y ámbito de cada norma:
${bloqueObjeto}

Puntos/disposiciones reales ya extraídos del texto de cada norma:
${bloquePuntos}

Responde ÚNICAMENTE con un objeto JSON válido, compacto, sin texto adicional, con este esquema exacto:
{"lecturaObjeto":"...","lecturaDisposiciones":"..."}

- "lecturaObjeto": una oración (máx. 35 palabras) que sintetice, a partir de las descripciones entregadas, qué enfoque comparten o en qué difieren sustantivamente las jurisdicciones en el objeto y ámbito de la norma.
- "lecturaDisposiciones": una oración (máx. 35 palabras) que sintetice, a partir de los puntos/disposiciones entregados, qué mecanismo, obligación o diferencia sustantiva más relevante surge al comparar esas disposiciones entre países. Si para la mayoría de los países no hay puntos extraídos todavía, responde exactamente: "Aún no hay suficientes disposiciones extraídas de los países seleccionados para una lectura jurídica comparativa; genera el análisis por país primero."

USA EXCLUSIVAMENTE lo entregado arriba; no inventes mecanismos, cifras, órganos fiscalizadores ni disposiciones que no estén respaldados por ese contenido.`;

  const texto = await generarContenidoUniversalIA(prompt, 800);
  if (texto) {
    const parsed = safeJsonParse<{ lecturaObjeto?: string; lecturaDisposiciones?: string }>(texto);
    if (parsed && (parsed.lecturaObjeto || parsed.lecturaDisposiciones)) {
      return res.json({
        lecturaObjeto: parsed.lecturaObjeto || undefined,
        lecturaDisposiciones: parsed.lecturaDisposiciones || undefined
      });
    }
  }

  res.json({});
});

// Matriz temática real: en vez de filas administrativas fijas (Tipo, Fecha,
// Fuente -- ya visibles en la cabecera de cada columna), identifica las
// dimensiones jurídicas SUSTANTIVAS realmente comparables para esta materia
// específica (ej. "Titularidad", "Plazo y silencio", "Órgano garante" para
// acceso a información pública; serían otras para protección de datos o
// tenencia de mascotas) a partir de los puntos reales ya extraídos de cada
// norma, con una celda por país basada exclusivamente en esos puntos.
apiRouter.post("/derecho-comparado/matriz-tematica", async (req: Request, res: Response) => {
  const { query, items } = req.body as {
    query?: string;
    items?: Array<{ pais: string; titulo: string; puntos?: string[]; descripcion?: string }>;
  };
  if (!query || !Array.isArray(items) || items.length < 2) {
    return res.status(400).json({ error: "Se requiere 'query' y al menos 2 'items'." });
  }

  const conPuntos = items.filter((it) => it.puntos && it.puntos.length > 0);
  if (conPuntos.length < 2) {
    return res.json({ dimensiones: [] });
  }

  const bloque = conPuntos
    .map((it) => `[${it.pais}] ${it.titulo}\nDescripción: ${it.descripcion || "(sin descripción)"}\nDisposiciones reales:\n${(it.puntos || []).map((p) => `  - ${p}`).join("\n")}`)
    .join("\n\n");

  const prompt = `Actúa como un analista de Asesoría Técnica Parlamentaria de la Biblioteca del Congreso Nacional de Chile, construyendo una MATRIZ COMPARADA TEMÁTICA sobre "${query}" entre las siguientes jurisdicciones, a partir de las disposiciones REALES ya extraídas del texto de cada norma:

${bloque}

Identifica entre 8 y 10 DIMENSIONES JURÍDICAS SUSTANTIVAS que sean genuinamente comparables entre estas jurisdicciones para esta materia específica. Ejes típicos que puedes adaptar a la materia (usa solo los que tengan respaldo en las disposiciones entregadas, y agrega otros propios de ESA materia): objeto y ámbito de aplicación; definiciones clave; sujetos obligados y destinatarios; derechos y garantías; obligaciones y deberes; autoridad u organismo competente; fiscalización y control; infracciones y sanciones; procedimientos y plazos; entrada en vigencia y normas transitorias. Ordénalas de lo más general a lo más específico. Para otra materia las dimensiones deben ser las que correspondan sustantivamente a ESA materia, no una lista genérica fija.

Responde ÚNICAMENTE con un arreglo JSON válido, compacto, sin texto adicional, con este esquema exacto:
[{"dimension":"Nombre corto de la dimensión (2-4 palabras)","valores":{"NombrePais1":"Celda argumentada (35 a 70 palabras) basada en sus disposiciones reales","NombrePais2":"..."},"lecturaJuridica":"Análisis comparativo de 2 oraciones (máx. 60 palabras): qué tienen en común los países y en qué difieren sustantivamente en esta dimensión, nombrándolos"}]

Cómo redactar cada celda (esto es lo que da valor a la matriz):
- Cita el artículo, sección o disposición concreta cuando aparezca en los puntos entregados (ej. "Art. 8:", "Sección 3").
- Incluye los datos específicos que consten: plazos, montos, porcentajes, nombres exactos de organismos, umbrales y excepciones.
- Si los puntos incluyen una cita textual entre comillas pertinente a la dimensión, incorpórala literalmente entre comillas.
- Redacta en prosa clara de 2 a 3 oraciones; no uses frases vagas como "regula aspectos relacionados".

Reglas estrictas:
- Usa EXCLUSIVAMENTE las disposiciones y descripciones entregadas arriba para cada país; no inventes plazos, órganos, cifras ni mecanismos que no estén respaldados por ese contenido.
- Si para un país no hay disposición real que permita llenar una dimensión, escribe exactamente "No especificado en las disposiciones disponibles." en su celda -- nunca inventes contenido de relleno.
- Los nombres de país en "valores" deben ser EXACTAMENTE iguales a los nombres de país entregados arriba (mismo texto).
- No repitas como dimensión el tipo de norma, la fecha ni la fuente (esos datos ya se muestran aparte).`;

  // Con hasta 8 paises seleccionados cada dimension trae mas celdas, asi que
  // se sube el presupuesto de salida para no truncar el JSON a mitad de un
  // pais (antes 2500, pensado para un maximo de 4).
  const texto = await generarContenidoUniversalIA(prompt, 8000);
  if (texto) {
    type DimMatriz = { dimension?: string; valores?: Record<string, string>; lecturaJuridica?: string };
    let parsed: DimMatriz[] | null = null;
    try {
      parsed = safeJsonParse<DimMatriz[]>(texto);
    } catch {
      // Con 8-10 dimensiones argumentadas la respuesta es larga y puede quedar
      // truncada a mitad de una dimensión: se rescatan las dimensiones que sí
      // llegaron completas en vez de descartar toda la matriz.
      parsed = rescatarObjetosJson<DimMatriz>(texto);
    }
    if (Array.isArray(parsed) && parsed.length > 0) {
      const dimensiones = parsed
        .filter((d) => d.dimension && d.valores)
        .map((d) => ({ dimension: d.dimension!, valores: d.valores!, lecturaJuridica: d.lecturaJuridica || "" }));
      if (dimensiones.length > 0) {
        return res.json({ dimensiones });
      }
    }
  }

  res.json({ dimensiones: [] });
});

apiRouter.get("/leychile/buscar", async (req: Request, res: Response) => {
  const q = req.query.q ? String(req.query.q).trim() : "";
  if (!q) {
    return res.json({ success: true, total: 0, resultados: [] });
  }
  try {
    const normas = await buscarChile(q);
    res.json({
      success: true,
      query: q,
      total: normas.length,
      fuente: "LeyChile — Biblioteca del Congreso Nacional (API Oficial BCN)",
      resultados: normas
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Error al consultar LeyChile" });
  }
});

apiRouter.get("/leychile/norma/:num", async (req: Request, res: Response) => {
  const num = req.params.num;
  try {
    const norma = await buscarLeyChilePorNumero(num);
    if (!norma) {
      return res.status(404).json({ success: false, message: `No se encontró la ley ${num} en LeyChile.` });
    }
    res.json({ success: true, norma });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || "Error al consultar LeyChile" });
  }
});

// ============================================================================
// 7. YOUTUBE SEARCH & GENERADOR DE INFORMES DE COMISIÓN
// ============================================================================
apiRouter.get("/comisiones/sesion/youtube-search", async (req: Request, res: Response) => {
  const query = String(req.query.query || "").trim();
  const fecha = req.query.fecha ? String(req.query.fecha) : undefined;
  const camara = req.query.camara === "senado" ? "senado" : "diputados";
  if (!query) return res.status(400).json({ error: "Se requiere 'query' (nombre de la comisión)." });
  try {
    const videos = await buscarVideosSesion(query, fecha, camara);
    res.json({ success: true, disponible: true, videos, fuente: "YouTube Data API (canal oficial)" });
  } catch (err: any) {
    const noConfig = err instanceof YouTubeNoConfigurado;
    if (!noConfig) console.error("Error in /comisiones/sesion/youtube-search:", err);
    res.json({ success: false, disponible: false, videos: [], motivo: err?.message || "Error al buscar videos en YouTube" });
  }
});

// Duración y partes de análisis de un video (YouTube Data API).
apiRouter.get("/videos/:id/detalle", async (req: Request, res: Response) => {
  const id = String(req.params.id || "");
  if (!/^[\w-]{11}$/.test(id)) return res.status(400).json({ error: "Identificador de video no válido." });
  if (!youtubeApiConfigurada()) {
    return res.json({ id, segundos: null, partes: null, motivo: "Falta configurar YOUTUBE_API_KEY; se analizará sin conocer la duración." });
  }
  try {
    const det = (await detallesVideos([id]))[id];
    if (!det) return res.json({ id, segundos: null, partes: null, motivo: "YouTube no encontró el video." });
    const partes = det.segundos ? Math.max(1, Math.ceil(det.segundos / SEGUNDOS_POR_PARTE)) : null;
    const partesTranscripcion = det.segundos ? Math.max(1, Math.ceil(det.segundos / SEGUNDOS_POR_PARTE_TRANSCRIPCION)) : null;
    res.json({ id, ...det, partes, segundosPorParte: SEGUNDOS_POR_PARTE, partesTranscripcion, segundosPorParteTranscripcion: SEGUNDOS_POR_PARTE_TRANSCRIPCION });
  } catch (err: any) {
    res.json({ id, segundos: null, partes: null, motivo: err?.message || String(err) });
  }
});

// Análisis con IA (Gemini) de una parte del video: expositores con su minuto,
// resumen, acuerdos y votaciones. Transcripción automática, no oficial.
// Con modo=transcripcion entrega, en cambio, el texto de lo dicho por tramos de 10 minutos
// (segmentos con minuto, orador y texto); en ese modo "parte" cuenta tramos de 10 minutos.
apiRouter.get("/videos/:id/analisis", async (req: Request, res: Response) => {
  const id = String(req.params.id || "");
  const parte = Math.max(0, parseInt(String(req.query.parte || "0"), 10) || 0);
  const duracionRaw = req.query.duracion ? parseInt(String(req.query.duracion), 10) : NaN;
  const modoTranscripcion = req.query.modo === "transcripcion";
  try {
    const r = await (modoTranscripcion ? transcribirParteVideo : analizarParteVideo)({
      videoId: id,
      parte,
      duracion: isFinite(duracionRaw) && duracionRaw > 0 ? duracionRaw : null,
      comision: req.query.comision ? String(req.query.comision).slice(0, 200) : undefined,
      fecha: req.query.fecha ? String(req.query.fecha).slice(0, 80) : undefined,
      materia: req.query.materia ? String(req.query.materia).slice(0, 600) : undefined
    });
    res.json(r);
  } catch (err: any) {
    res.json({ disponible: false, motivo: err?.message || String(err), parte });
  }
});

apiRouter.post("/comisiones/sesion/generar-informe", async (req: Request, res: Response) => {
  const {
    comisionNombre = "Comisión Parlamentaria",
    sesionMateria = "Materia en discusión",
    sesionFecha = "Fecha no informada",
    boletinId = "S/B",
    videoId = "",
    videoTitle = "",
    invitados = "",
    tabla = [],
    acuerdosTexto = [],
    actaTexto = "",
    analisisVideo = ""
  } = req.body;

  const videoContext = videoTitle ? `\n- Video / Transmisión Oficial de la Sesión: "${videoTitle}" (YouTube ID: ${videoId})` : "";

  // Contenido curado y verificado de la sesión (invitados, tabla de la citación,
  // acuerdos y acta) que ya existe en el catálogo de la comisión. Antes esta ruta
  // NUNCA recibía estos campos desde el cliente -- solo la materia general -- por
  // lo que tanto la IA como el respaldo sin IA terminaban rellenando el informe
  // con generalidades sin sustancia ("Ministros de Estado del Ramo: Presentación
  // de antecedentes técnicos...") en vez de contenido real de la sesión.
  let invitadosList: string = typeof invitados === "string" ? invitados : "";
  let tablaList: string[] = Array.isArray(tabla) ? tabla : [];
  let acuerdosList: string[] = Array.isArray(acuerdosTexto) ? acuerdosTexto : [];
  let actaTextoStr: string = typeof actaTexto === "string" ? actaTexto : "";

  // Sesiones del Senado: se usa el registro oficial de la sesión en senado.cl
  // (aspectos considerados, acuerdos, invitados por punto de tabla).
  const sesIdMatch = String(req.body?.sesionId || "").match(/^ses-sen-hist-(\d+)$/);
  const metaCom = req.body?.comisionId ? findComisionMetaById(String(req.body.comisionId)) : null;
  const senComId = String(req.body?.senadoComisionId || metaCom?.senadoId || "");
  const senSesId = String(req.body?.senadoSesionId || sesIdMatch?.[1] || "");
  let fuenteOficialSesion = "";
  if (senComId && senSesId) {
    const det = await detalleSesionSenado(senComId, senSesId);
    if (det.disponible && det.puntos && det.puntos.length > 0) {
      fuenteOficialSesion = det.url || "";
      tablaList = det.puntos.map(p => `${p.boletin ? `Boletín ${p.boletin}: ` : ""}${p.tema}`);
      actaTextoStr = det.puntos.map(p => `Punto ${p.numero}${p.boletin ? ` (Boletín ${p.boletin})` : ""}: ${p.aspectos}`).filter(Boolean).join("\n");
      acuerdosList = det.puntos.map(p => p.acuerdos).filter(a => a && !/^pendiente\.?$/i.test(a));
      invitadosList = Array.from(new Set(det.puntos.map(p => p.invitados).filter(Boolean))).join("\n");
    }
  }

  const curatedParts: string[] = [];
  if (invitadosList) curatedParts.push(`Invitados y expositores convocados a la sesión: ${invitadosList}`);
  if (tablaList.length > 0) curatedParts.push(`Puntos de la tabla / pauta de la sesión:\n${tablaList.map((t, i) => `${i + 1}. ${t}`).join("\n")}`);
  if (actaTextoStr) curatedParts.push(`Resumen oficial del acta de la sesión: ${actaTextoStr}`);
  if (acuerdosList.length > 0) curatedParts.push(`Acuerdos efectivamente adoptados en la sesión:\n${acuerdosList.map((a, i) => `${i + 1}. ${a}`).join("\n")}`);
  const curatedBlock = curatedParts.length > 0
    ? `\n\nContenido verificado de la sesión (usa esto como fuente principal para las intervenciones, el debate y los acuerdos; no lo sustituyas por generalidades):\n${curatedParts.join("\n\n")}`
    : "";

  // Traer la transcripción real (subtítulos, normalmente auto-generados) del video
  // de la sesión como capa adicional, cuando esté disponible. YouTube bloquea la
  // mayoría de las peticiones de subtítulos hechas desde servidor (sin sesión de
  // navegador), así que esto suele fallar -- por eso el contenido curado de arriba
  // es la fuente principal y no depende de que esto funcione.
  // Análisis del video ya generado por el cliente (Gemini, con minutos), si existe.
  const analisisTxt = typeof analisisVideo === "string" ? analisisVideo.slice(0, 20000) : "";
  const transcript = analisisTxt ? { text: analisisTxt, auto: true, truncated: analisisVideo.length > 20000 } : null;

  const transcriptBlock = transcript
    ? `\n\nAnálisis del video oficial de la sesión (generado automáticamente del video oficial, con marcas de tiempo [H:MM:SS]${transcript.truncated ? ", truncada por extensión" : ""}):\n"""\n${transcript.text}\n"""\n\nÚsala como fuente principal para citas textuales de intervenciones, con su marca de tiempo entre paréntesis.`
    : "";

  // Solo hay CONTENIDO REAL de lo dicho en sala si existe transcripción de la
  // transmisión o un acta/acuerdos con texto sustantivo (no basta con la sola
  // lista de invitados o la tabla, que no dicen qué planteó cada uno).
  const hayContenidoRealDeIntervenciones = !!transcript || !!actaTextoStr || acuerdosList.length > 0;
  const fuentesDisponibles = curatedParts.length > 0 || transcript;

  // Sin ninguna fuente real (ni acta, ni acuerdos, ni análisis del video) no se
  // redacta un informe: la IA solo produciría texto genérico. Se entrega una ficha
  // con lo que sí se sabe y dónde verificar.
  if (!hayContenidoRealDeIntervenciones) {
    const ficha = `# FICHA DE LA SESIÓN
**Comisión:** ${comisionNombre}
**Fecha:** ${sesionFecha}
${boletinId && boletinId !== "S/B" ? `**Boletín:** ${boletinId}\n` : ""}
## Materia citada
${sesionMateria}
${tablaList.length ? `\n## Tabla\n${tablaList.map(t => `* ${t}`).join("\n")}\n` : ""}${invitadosList ? `\n## Invitados según la citación\n${invitadosList}\n` : ""}
## ⚠️ Sin registro de lo ocurrido en la sesión
No hay acta, acuerdos ni análisis del video disponibles para esta sesión, por lo que no se generó un informe: la IA solo podría suponer lo que se dijo.
${videoTitle ? `\nPuede revisar la transmisión oficial: "${videoTitle}".` : ""}${fuenteOficialSesion ? `\nRegistro oficial: ${fuenteOficialSesion}` : ""}`;
    return res.json({ success: true, sinFuentes: true, documento: { reportContent: [ficha], boletinId, sesionFecha, comisionNombre, videoTitle, videoId, transcriptAvailable: false }, reportContent: [ficha], transcriptAvailable: false });
  }

  const prompt = `Actúa como un analista legislativo experto de la Biblioteca del Congreso Nacional de Chile.
Redacta un informe técnico de 3 secciones/páginas de la sesión parlamentaria para ser publicado en el expediente del proyecto de ley.

Información de la Sesión:
- Comisión: ${comisionNombre}
- Fecha de la Sesión: ${sesionFecha}
- Boletín de Ley Asociado: ${boletinId}
- Materia/Tabla en Discusión: ${sesionMateria}${videoContext}${curatedBlock}${transcriptBlock}

REGLA MÁS IMPORTANTE DE TODO EL INFORME: este documento debe reflejar EXCLUSIVAMENTE lo que efectivamente se planteó/dijo en la sesión según las fuentes entregadas arriba (transcripción, acta, acuerdos y tabla). Queda PROHIBIDO inventar, suponer o "reconstruir" lo que un expositor probablemente habría dicho según su cargo o institución -- eso no es información real de la sesión, es una interpretación tuya, y no se puede publicar como si fuera lo ocurrido.

Instrucciones:
${hayContenidoRealDeIntervenciones
    ? `Hay contenido verificado sobre lo ocurrido en la sesión (transcripción y/o acta y/o acuerdos). Para la sección de intervenciones (PÁGINA 2), redacta ÚNICAMENTE lo que esas fuentes efectivamente registran: qué planteó, señaló o expuso cada persona o institución, citando o parafraseando de cerca el contenido real (usa comillas y marca de tiempo [MM:SS] cuando cites literalmente la transcripción). Si el acta/transcripción no registra el planteamiento de alguno de los invitados listados, dilo explícitamente ("no hay registro verificado de su intervención en el acta ni en la transcripción disponible") en vez de suponerlo. No agregues ningún expositor, cita o postura que no esté respaldada por el contenido verificado entregado.`
    : `Solo se dispone de la lista de invitados y la tabla/materia de la sesión -- NO hay transcripción, acta ni acuerdos con contenido real de lo dicho en sala. En la PÁGINA 2, NO redactes planteamientos, posturas ni intervenciones de los invitados (ni siquiera como "probables" o "esperables"): limítate a listar quiénes fueron convocados y sobre qué materia, e indica explícitamente que el detalle de lo efectivamente planteado por cada uno debe verificarse contra el acta oficial o la transmisión, ya que no hay fuente verificada de lo dicho en sala disponible para este informe.`}
No inventes nombres de personas que no estén en la lista de invitados entregada.

FORMATO DE SALIDA (muy importante, respétalo exactamente):
- No agregues ningún título, encabezado ni texto introductorio antes de "PÁGINA 1".
- Separa el documento en exactamente 3 páginas usando el delimitador "===PAGINA===" en su propia línea, SIN encabezados markdown ("##") para separar páginas -- solo ese delimitador literal.
- Tu respuesta debe tener exactamente 2 apariciones de "===PAGINA===" (después de la página 1 y después de la página 2), ni más ni menos.
- Usa la siguiente estructura como plantilla de contenido, no como texto literal a copiar:

PÁGINA 1:
# SÍNTESIS LEGISLATIVA Y ANTECEDENTES GENERALES
**Comisión:** ${comisionNombre}
**Fecha:** ${sesionFecha}
**Boletín:** ${boletinId}
## I. OBJETO Y MATERIA DE LA CONVOCATORIA
(Detalle técnico del proyecto, contexto y fundamentación, basado en la tabla y el acta de la sesión)
## II. AUTORIDADES, MINISTROS Y EXPOSITORES CONVOCADOS
(Nombres y cargos de los invitados entregados; agrupa por tipo de institución)

===PAGINA===

PÁGINA 2:
# FOCO DEL DEBATE PARLAMENTARIO Y AUDIENCIAS
## III. INTERVENCIONES Y PRINCIPALES EJES DE LA DISCUSIÓN
* **Planteamientos efectivamente registrados:** (Para cada invitado del que el acta, los acuerdos o la transcripción registren contenido real, resume lo que efectivamente planteó/señaló, citando de cerca la fuente; si no hay registro verificado de un invitado, dilo explícitamente en vez de suponerlo)
* **Puntos Críticos y Diagnóstico:** (Aspectos normativos, impacto presupuestario y estándares legales efectivamente planteados en la sesión, según el acta y los acuerdos -- no según supuestos)
* **Observaciones y Cuestionamientos de los Parlamentarios:** (Solo si están registrados en el acta/acuerdos entregados; si no hay registro, indícalo)

===PAGINA===

PÁGINA 3:
# RESOLUCIONES, ACUERDOS Y ESTADO DE TRAMITACIÓN
## IV. ACUERDOS ADOPTADOS POR LA COMISIÓN
* (Transcribe y desarrolla cada acuerdo entregado; si no hay acuerdos verificados, indícalo explícitamente en vez de inventarlos)
## V. PRÓXIMOS PASOS EN EL PROCESO LEGISLATIVO
(Siguiente trámite constitucional, citaciones subsiguientes o paso a Sala)
🔗 *Documento oficial vinculado a la sesión audiovisual (${videoTitle || "Canal Oficial del Congreso"})*`;

  let reportPages: string[] = [];
  const aiAttempts: AIProviderAttempt[] = [];
  try {
    const reportText = await generarContenidoUniversalIA(prompt, 3500, aiAttempts);
    if (reportText) {
      if (reportText.includes("===PAGINA===")) {
        reportPages = reportText.split("===PAGINA===").map((p: string) => p.trim()).filter(Boolean);
      } else {
        // El modelo no usó el delimitador literal pedido -- a veces lo reemplaza
        // por un encabezado markdown ("## PÁGINA N") y otras veces por texto
        // plano sin "#" ("PÁGINA N:"). Se intenta dividir por cualquiera de los
        // dos patrones en vez de fabricar páginas de relleno que no
        // reflejarían el contenido real ya generado.
        const porEncabezado = reportText.split(/\n#{0,3}\s*P[ÁA]GINA\s*\d\s*:?\s*\n?/i).map((p: string) => p.trim()).filter(Boolean);
        reportPages = porEncabezado.length >= 2 ? porEncabezado : [reportText];
      }
    }
  } catch (err) {
    console.warn("Could not generate AI report with LLM:", err);
  }

  if (reportPages.length === 0) {
    // Ningún proveedor de IA respondió (sin claves configuradas, cuota agotada, o
    // error de red). En vez de simular un informe con contenido genérico que
    // aparenta describir una sesión real sin serlo, se deja explícito que el
    // informe no pudo generarse y qué se puede revisar manualmente mientras tanto.
    const p1 = `# SÍNTESIS LEGISLATIVA Y ANTECEDENTES GENERALES
**Comisión:** ${comisionNombre}
**Fecha:** ${sesionFecha}
**Boletín:** ${boletinId}
${videoTitle ? `**Transmisión Oficial:** ${videoTitle}` : ""}

## ⚠️ Informe no disponible
No fue posible generar el informe con inteligencia artificial en este momento (proveedor de IA no configurado, sin cuota disponible, o error de red).

**Materia de la sesión:**
> "${sesionMateria}"

Vuelve a intentarlo en unos minutos. Mientras tanto, puedes revisar la transmisión oficial${videoTitle ? ` ("${videoTitle}")` : ""} directamente en el canal de YouTube del Congreso.`;

    const p2 = `# FOCO DEL DEBATE PARLAMENTARIO Y AUDIENCIAS
## Intervenciones no disponibles
Este informe no pudo redactarse automáticamente, por lo que no contiene citas ni intervenciones reales de la sesión. Revisa la transmisión oficial para conocer el detalle del debate.`;

    const p3 = `# RESOLUCIONES, ACUERDOS Y ESTADO DE TRAMITACIÓN
## Acuerdos no disponibles
Los acuerdos de esta sesión no pudieron sintetizarse automáticamente. Consulta el acta oficial o la transmisión de la sesión (Boletín N° ${boletinId}) para conocer las resoluciones adoptadas.`;

    reportPages = [p1, p2, p3];
  }

  const documentObj = {
    reportContent: reportPages,
    boletinId,
    sesionFecha,
    comisionNombre,
    videoTitle,
    videoId,
    transcriptAvailable: !!transcript
  };

  res.json({
    success: true,
    documento: documentObj,
    reportContent: reportPages,
    transcriptAvailable: !!transcript,
    // Diagnóstico de qué proveedor de IA se usó (o por qué falló cada uno). Nunca
    // incluye claves ni contenido del prompt, solo mensajes de error.
    aiDiagnostics: aiAttempts
  });
});

// ============================================================================
// 8. COPILOTO LEGISLATIVO CHAT
// ============================================================================
apiRouter.post("/copiloto/chat", async (req: Request, res: Response) => {
  try {
    const { mensaje, contextoBoletin, contextoComision, historial } = req.body;
    if (!mensaje || typeof mensaje !== "string") {
      return res.status(400).json({ error: "El campo 'mensaje' es requerido." });
    }

    const respuestaCopiloto = await responderCopilotoLegislativo({
      mensaje,
      contextoBoletin,
      contextoComision,
      historial
    });

    res.json(respuestaCopiloto);
  } catch (error: any) {
    console.error("Error en Copiloto Legislativo:", error);
    res.status(500).json({ error: error?.message || "Error al procesar consulta" });
  }
});

// ============================================================================
// 9. STATISTICS++ DATA ENGINE (OUR WORLD IN DATA & BCN SIIT)
// ============================================================================
apiRouter.get("/statistics/topics", (_req: Request, res: Response) => {
  try {
    const topics = getOWIDTopics();
    res.json(topics);
  } catch (error: any) {
    console.error("Error en /statistics/topics:", error);
    res.status(500).json({ error: "Error al obtener tópicos estadísticos" });
  }
});

apiRouter.get("/statistics/indicator/:id?", (req: Request, res: Response) => {
  try {
    const id = req.params.id || (req.query.id as string);
    const indicator = getOWIDIndicator(id);
    res.json(indicator);
  } catch (error: any) {
    console.error("Error en /statistics/indicator:", error);
    res.status(500).json({ error: "Error al obtener indicador" });
  }
});

// Series reales (Banco Mundial) que reemplazan a las escritas a mano en el cliente.
apiRouter.get("/statistics/en-vivo", async (_req: Request, res: Response) => {
  try {
    res.json(await getIndicadoresVivos());
  } catch (error: any) {
    console.error("Error en /statistics/en-vivo:", error);
    res.json({});
  }
});

// Diagnóstico de fuentes abiertas: recursos de un dataset de datos.gob.cl y muestra de un CSV.
apiRouter.get("/statistics/fuentes/dataset/:slug", async (req: Request, res: Response) => {
  try {
    res.json(await ckanDataset(String(req.params.slug)));
  } catch (e: any) {
    res.status(502).json({ error: e?.message || "error" });
  }
});
apiRouter.get("/statistics/fuentes/muestra", async (req: Request, res: Response) => {
  try {
    res.json(await muestraCsv(String(req.query.url || "")));
  } catch (e: any) {
    res.status(502).json({ error: e?.message || "error" });
  }
});

// Dato vigente publicado por el INE (desocupación, informalidad, IPC mensual).
apiRouter.get("/statistics/ine-vigente", async (_req: Request, res: Response) => {
  try {
    res.json(await getIneVigente());
  } catch (error: any) {
    console.error("Error en /statistics/ine-vigente:", error);
    res.json({ desocupacion: null, informalidad: null, ipcMensual: null });
  }
});

apiRouter.get("/statistics/all",(_req: Request, res: Response) => {
  try {
    const all = getAllOWIDIndicators();
    res.json(all);
  } catch (error: any) {
    console.error("Error en /statistics/all:", error);
    res.status(500).json({ error: "Error al listar indicadores" });
  }
});

// Redacta el informe en prosa de un dataset subido por el usuario (CSV/Excel)
// EXCLUSIVAMENTE a partir de las estadísticas ya calculadas de forma
// determinística en el cliente (min/max/promedio/nulos/etc. por columna) --
// nunca se le pide a la IA que calcule cifras, solo que las describa.
apiRouter.post("/statistics/analizar-dataset", async (req: Request, res: Response) => {
  const { nombre, totalFilas, columnas } = req.body as {
    nombre?: string;
    totalFilas?: number;
    columnas?: Array<Record<string, any>>;
  };
  if (!nombre || !totalFilas || !Array.isArray(columnas) || columnas.length === 0) {
    return res.status(400).json({ error: "Se requiere 'nombre', 'totalFilas' y un arreglo 'columnas' no vacío." });
  }

  const columnasTexto = columnas
    .map((c) => {
      if (c.tipo === "numerico") {
        return `- ${c.nombre} (numérico): mín=${c.min}, máx=${c.max}, promedio=${c.promedio}, mediana=${c.mediana}, desviación estándar=${c.desviacionEstandar}, valores nulos=${c.nulos}`;
      }
      if (c.tipo === "fecha") {
        return `- ${c.nombre} (fecha): rango entre ${c.fechaMin} y ${c.fechaMax}, valores nulos=${c.nulos}`;
      }
      const top = (c.topValores || []).map((t: any) => `${t.valor} (${t.conteo})`).join(", ");
      return `- ${c.nombre} (categórico): ${c.valoresUnicos} valores únicos, más frecuentes: ${top || "N/D"}, valores nulos=${c.nulos}`;
    })
    .join("\n");

  const prompt = `Actúa como un analista de datos legislativos. A continuación se entregan las estadísticas REALES, YA CALCULADAS, de un dataset llamado "${nombre}" con ${totalFilas} filas y ${columnas.length} columnas, subido por un analista parlamentario.

Estadísticas por columna:
${columnasTexto}

Redacta un informe breve (máx. 220 palabras) en prosa formal, en tercera persona, sin emojis ni viñetas, describiendo el contenido del dataset: qué tipo de información parece contener (según los nombres y rangos de las columnas), qué patrones o particularidades destacan de las cifras entregadas (ej. columnas con muchos valores nulos, rangos inusuales, categorías dominantes), y qué utilidad podría tener para el análisis legislativo o de políticas públicas.

USA EXCLUSIVAMENTE las cifras entregadas arriba. No inventes valores, columnas ni conclusiones que no se desprendan directamente de esas estadísticas. Si el propósito del dataset no es evidente a partir de los nombres de columna, dilo explícitamente en vez de adivinar.

Responde solo con el informe, sin encabezados ni markdown.`;

  const texto = await generarContenidoUniversalIA(prompt, 600);
  if (texto) {
    return res.json({ informe: texto });
  }

  const columnasNumericas = columnas.filter((c) => c.tipo === "numerico").length;
  const columnasFecha = columnas.filter((c) => c.tipo === "fecha").length;
  const columnasCategoricas = columnas.filter((c) => c.tipo === "categorico").length;
  const fallback = `El dataset "${nombre}" contiene ${totalFilas} filas y ${columnas.length} columnas (${columnasNumericas} numéricas, ${columnasFecha} de fecha, ${columnasCategoricas} categóricas). No fue posible generar un análisis narrativo con IA en este momento; revisa las estadísticas por columna listadas más abajo.`;
  res.json({ informe: fallback });
});

// ============================================================================
// 9.5 DATA.EUROPA.EU (PORTAL OFICIAL DE DATOS ABIERTOS DE LA UE)
// ============================================================================
// El endpoint oficial de búsqueda (https://data.europa.eu/api/hub/search/search)
// documenta un parámetro "facets" para filtrar por país, pero probado en vivo
// NO filtra realmente (el "count" no cambia sin importar el valor) -- parece
// un desfase entre el spec OpenAPI publicado y la versión desplegada. Por eso
// el filtro por país se aplica ACÁ, en el backend, sobre los resultados ya
// obtenidos (cada resultado sí trae un "country.id" confiable).
interface EuroDatasetDistribucion {
  id: string;
  titulo: string;
  formato: string;
  url: string;
  tamanoBytes?: number;
}
interface EuroDatasetResultado {
  id: string;
  titulo: string;
  descripcion: string;
  pais: string;
  paisLabel: string;
  publicador?: string;
  landingPage?: string;
  distribuciones: EuroDatasetDistribucion[];
}

function primerTextoIdioma(campo: any): string {
  if (!campo) return "";
  if (typeof campo === "string") return campo;
  return campo.es || campo.en || Object.values(campo)[0] as string || "";
}

apiRouter.get("/opendata/buscar", async (req: Request, res: Response) => {
  const q = req.query.q ? String(req.query.q).trim() : "";
  const pais = req.query.pais ? String(req.query.pais).trim().toLowerCase() : "";
  if (!q) {
    return res.status(400).json({ error: "Se requiere el parámetro 'q'." });
  }

  try {
    // Se piden hasta 100 resultados sin filtrar (el límite real de países UE
    // suele quedar cubierto en ese rango para una búsqueda temática) y se
    // filtra por país en memoria, ya que el filtro del lado del servidor de
    // la API no funciona de forma confiable.
    const url = `https://data.europa.eu/api/hub/search/search?q=${encodeURIComponent(q)}&limit=100`;
    const apiRes = await fetchConTimeout(url, 12000);
    if (!apiRes.ok) {
      return res.status(502).json({ error: `data.europa.eu respondió HTTP ${apiRes.status}` });
    }
    const data: any = await apiRes.json();
    let resultadosCrudos: any[] = data?.result?.results || [];

    if (pais) {
      resultadosCrudos = resultadosCrudos.filter((r) => (r.country?.id || "").toLowerCase() === pais);
    }

    const resultados: EuroDatasetResultado[] = resultadosCrudos.slice(0, 30).map((r) => ({
      id: r.id || r.identifier?.[0] || "",
      titulo: primerTextoIdioma(r.title) || "(sin título)",
      descripcion: primerTextoIdioma(r.description).slice(0, 300),
      pais: r.country?.id || "",
      paisLabel: r.country?.label || "",
      publicador: r.publisher?.name,
      landingPage: r.landing_page,
      distribuciones: (r.distributions || [])
        .filter((d: any) => Array.isArray(d.access_url) && d.access_url.length > 0)
        .map((d: any) => ({
          id: d.id,
          titulo: primerTextoIdioma(d.title) || d.format?.label || "Distribución",
          formato: d.format?.id || d.format?.label || "Desconocido",
          url: d.access_url[0],
          tamanoBytes: d.byte_size
        }))
        // Solo CSV/XLS(X) -- el analizador de datasets del frontend
        // (parseDatasetFile) solo sabe leer esos dos formatos; JSON y
        // JSON-STAT (habituales en data.europa.eu) fallarían al importar.
        .filter((d: EuroDatasetDistribucion) => /\bcsv\b|\bxlsx?\b/i.test(d.formato))
    })).filter((r) => r.distribuciones.length > 0);

    res.json({ total: data?.result?.count || 0, resultados });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "No fue posible consultar data.europa.eu." });
  }
});

// Proxy de descarga: los access_url de las distribuciones (portales de
// terceros, uno distinto por cada país/organismo) no traen cabeceras CORS,
// así que el navegador no puede descargarlos directamente -- este endpoint
// los descarga en el servidor y se los entrega al frontend desde el mismo
// origen. Restringido a http(s) y con límites de tamaño/tiempo para no
// convertirlo en un proxy abierto arbitrario.
apiRouter.get("/opendata/descargar", async (req: Request, res: Response) => {
  const url = req.query.url ? String(req.query.url) : "";
  const nombre = req.query.nombre ? String(req.query.nombre) : "descarga";
  if (!url || !/^https?:\/\//i.test(url)) {
    return res.status(400).json({ error: "Se requiere un parámetro 'url' http(s) válido." });
  }
  let host = "";
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return res.status(400).json({ error: "URL inválida." });
  }
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local") || /^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.)/.test(host)) {
    return res.status(400).json({ error: "No se permite descargar desde direcciones internas." });
  }

  try {
    const fileRes = await fetchConTimeout(url, 20000);
    if (!fileRes.ok) {
      return res.status(502).json({ error: `La fuente respondió HTTP ${fileRes.status}` });
    }
    const contentLength = fileRes.headers.get("content-length");
    if (contentLength && Number(contentLength) > 30 * 1024 * 1024) {
      return res.status(413).json({ error: "El archivo supera el límite de 30MB permitido para importar." });
    }
    const buffer = Buffer.from(await fileRes.arrayBuffer());
    if (buffer.length > 30 * 1024 * 1024) {
      return res.status(413).json({ error: "El archivo supera el límite de 30MB permitido para importar." });
    }
    res.setHeader("Content-Type", fileRes.headers.get("content-type") || "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename="${nombre.replace(/[^\w.\-]/g, "_")}"`);
    res.send(buffer);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "No fue posible descargar el archivo." });
  }
});

// ============================================================================
// 10. FAOSTAT (NACIONES UNIDAS - AGRICULTURA & ALIMENTACIÓN)
// ============================================================================
apiRouter.get("/fao/groups", async (_req: Request, res: Response) => {
  try {
    const groups = await getFAOGroupsAndDomains();
    res.json({ success: true, count: groups.length, data: groups });
  } catch (error: any) {
    console.error("Error en /fao/groups:", error);
    res.status(500).json({ error: "Error al consultar grupos FAOSTAT" });
  }
});

apiRouter.get("/fao/data/:domain", async (req: Request, res: Response) => {
  try {
    const domain = req.params.domain || "QCL";
    const params: Record<string, string | number> = {
      area: (req.query.area as string) || "40",
      year: (req.query.year as string) || "2022"
    };
    if (req.query.item) params.item = String(req.query.item);
    if (req.query.element) params.element = String(req.query.element);

    const records = await queryFAOData(domain, params);
    res.json({ success: true, domain, count: records.length, data: records });
  } catch (error: any) {
    console.error(`Error en /fao/data/${req.params.domain}:`, error);
    res.status(500).json({ error: "Error al consultar datos FAOSTAT" });
  }
});

// ============================================================================
// 11. SERVEL (SERVICIO ELECTORAL & ELECCIONES HISTÓRICAS)
// ============================================================================
apiRouter.get("/servel/presidenciales", (_req: Request, res: Response) => {
  try {
    const data = getServelPresidenciales();
    res.json({ success: true, total: data.length, data });
  } catch (error: any) {
    console.error("Error en /servel/presidenciales:", error);
    res.status(500).json({ error: "Error al obtener elecciones presidenciales SERVEL" });
  }
});

apiRouter.get("/servel/plebiscitos", (_req: Request, res: Response) => {
  try {
    const data = getServelPlebiscitos();
    res.json({ success: true, total: data.length, data });
  } catch (error: any) {
    console.error("Error en /servel/plebiscitos:", error);
    res.status(500).json({ error: "Error al obtener plebiscitos históricos SERVEL" });
  }
});

apiRouter.get("/servel/participacion-regional", (_req: Request, res: Response) => {
  try {
    const data = getServelParticipacionRegional();
    res.json({ success: true, total: data.length, data });
  } catch (error: any) {
    console.error("Error en /servel/participacion-regional:", error);
    res.status(500).json({ error: "Error al obtener participación regional SERVEL" });
  }
});

// ============================================================================
// 12. MINEDUC (DATOS ABIERTOS CENTRO DE ESTUDIOS MINEDUC)
// ============================================================================
apiRouter.get("/mineduc/datasets", (_req: Request, res: Response) => {
  try {
    const catalog = getMineducCatalog();
    res.json({ success: true, count: catalog.length, portal: "https://datosabiertos.mineduc.cl/", data: catalog });
  } catch (error: any) {
    console.error("Error en /mineduc/datasets:", error);
    res.status(500).json({ error: "Error al obtener catálogo MINEDUC" });
  }
});

// ============================================================================
// 13. CEAD (CENTRO DE ESTUDIOS Y ANÁLISIS DEL DELITO - SPD)
// ============================================================================
apiRouter.get("/cead/datasets", (_req: Request, res: Response) => {
  try {
    const catalog = getCeadCatalog();
    res.json({ success: true, count: catalog.length, portal: "https://cead.minsegpublica.gob.cl/", data: catalog });
  } catch (error: any) {
    console.error("Error en /cead/datasets:", error);
    res.status(500).json({ error: "Error al obtener catálogo CEAD" });
  }
});

// ============================================================================
// 14. INE (INSTITUTO NACIONAL DE ESTADÍSTICAS - CHILE)
// ============================================================================
apiRouter.get("/ine/datasets", (_req: Request, res: Response) => {
  try {
    const catalog = getIneCatalog();
    res.json({ success: true, count: catalog.length, portal: "https://www.ine.gob.cl/estadisticas-por-tema", data: catalog });
  } catch (error: any) {
    console.error("Error en /ine/datasets:", error);
    res.status(500).json({ error: "Error al obtener catálogo INE" });
  }
});

// ============================================================================
// 15. SERNAPESCA (SERVICIO NACIONAL DE PESCA Y ACUICULTURA)
// ============================================================================
apiRouter.get("/sernapesca/datasets", (_req: Request, res: Response) => {
  try {
    const catalog = getSernapescaCatalog();
    res.json({ success: true, count: catalog.length, portal: "https://www.sernapesca.cl/informes/estadisticas/", data: catalog });
  } catch (error: any) {
    console.error("Error en /sernapesca/datasets:", error);
    res.status(500).json({ error: "Error al obtener catálogo SERNAPESCA" });
  }
});





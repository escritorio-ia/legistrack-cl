// Legislación++ · Citaciones — servicio en segundo plano.
// Senado: cada 3 horas consulta la API pública que usa senado.cl y la envía a la app.
// Cámara: recibe lo que el script de contenido lee cuando TÚ abres la página de citaciones.

const APP_DEFECTO = "https://legistrack-cl.vercel.app";
const SENADO_API = "https://web-back.senado.cl/api/commissions_citations?limit=100";

/** Crea la alarma solo si no existe: recrearla en cada inicio del navegador reinicia el plazo y las largas no llegan a sonar. */
async function asegurarAlarma(nombre, opciones) {
  if (!(await chrome.alarms.get(nombre))) await chrome.alarms.create(nombre, opciones);
}

async function config() {
  const c = await chrome.storage.sync.get({ app: APP_DEFECTO, token: "" });
  return { app: (c.app || APP_DEFECTO).replace(/\/+$/, ""), token: c.token || "" };
}

async function registrar(clave, valor) {
  await chrome.storage.local.set({ [clave]: { ...valor, fecha: new Date().toISOString() } });
}

async function enviar(ruta, cuerpo) {
  const { app, token } = await config();
  if (!token) throw new Error("Falta la clave de importación (abre Opciones de la extensión).");
  const r = await fetch(`${app}${ruta}`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ ...cuerpo, token })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.ok) throw new Error(j.error || `La app respondió HTTP ${r.status}`);
  return j;
}

async function sincronizarSenado() {
  try {
    const r = await fetch(SENADO_API, { headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error(`web-back.senado.cl respondió HTTP ${r.status}`);
    const raw = await r.json();
    const j = await enviar("/api/senado/citaciones/importar", { raw });
    await registrar("senado", { ok: true, detalle: `${j.citaciones} citaciones (${j.dias} días)` });
    await sincronizarSalaSenado();
    return { ok: true, ...j };
  } catch (e) {
    await registrar("senado", { ok: false, detalle: e.message });
    return { ok: false, error: e.message };
  }
}

// Tabla semanal de la Sala del Senado (misma API pública que usa senado.cl).
async function sincronizarSalaSenado() {
  try {
    const r = await fetch("https://web-back.senado.cl/api/weekly_table?limit=100", { headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error(`web-back.senado.cl respondió HTTP ${r.status}`);
    const j = await enviar("/api/senado/sala/importar", { raw: await r.json() });
    await registrar("sala", { ok: true, detalle: `${j.sesiones} sesiones de Sala (${j.puntos} puntos de tabla)` });
  } catch (e) {
    await registrar("sala", { ok: false, detalle: e.message });
  }
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("senado", { periodInMinutes: 180 });
  sincronizarSenado();
});
chrome.runtime.onStartup.addListener(() => {
  asegurarAlarma("senado", { periodInMinutes: 180 });
  sincronizarSenado();
});
chrome.alarms.onAlarm.addListener(a => { if (a.name === "senado") sincronizarSenado(); });

chrome.runtime.onMessage.addListener((msg, _sender, responder) => {
  if (msg?.tipo === "camara") {
    enviar("/api/camara/citaciones/importar", { semana: msg.semana, html: msg.html })
      .then(async j => { await registrar("camara", { ok: true, detalle: `Semana ${j.semana}: ${j.citaciones} citaciones` }); responder({ ok: true, ...j }); })
      .catch(async e => { await registrar("camara", { ok: false, detalle: e.message }); responder({ ok: false, error: e.message }); });
    return true;
  }
  if (msg?.tipo === "camara-resultados") {
    enviar("/api/camara/resultados/importar", { semana: msg.semana, html: msg.html })
      .then(async j => { await registrar("resultados", { ok: true, detalle: `Semana ${j.semana}: ${j.sesiones} sesiones` }); responder({ ok: true, ...j }); })
      .catch(async e => { await registrar("resultados", { ok: false, detalle: e.message }); responder({ ok: false, error: e.message }); });
    return true;
  }
  if (msg?.tipo === "senado-raw") {
    enviar("/api/senado/citaciones/importar", { raw: msg.raw })
      .then(async j => { await registrar("senado", { ok: true, detalle: `${j.citaciones} citaciones (${j.dias} días) desde senado.cl` }); responder({ ok: true }); })
      .catch(async e => { await registrar("senado", { ok: false, detalle: e.message }); responder({ ok: false }); });
    return true;
  }
  if (msg?.tipo === "senado-ahora") {
    sincronizarSenado().then(responder);
    return true;
  }
});

// ---------------------------------------------------------------------------
// Recordatorio de la Cámara: camara.cl no permite lectura automática, así que
// entre viernes y lunes, si hace más de 4 días que no se envían citaciones, se
// avisa con una notificación. Al hacer clic se abre la semana correspondiente
// y el envío ocurre al cargar la página (con una persona mirando).
// ---------------------------------------------------------------------------
function semanaISO(fecha) {
  const d = new Date(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()));
  const dia = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dia);
  const inicio = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const n = Math.ceil(((d - inicio) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-${String(n).padStart(2, "0")}`;
}

function urlSemanaCamara() {
  const hoy = new Date();
  // De viernes a domingo interesa la semana siguiente; el lunes, la que empieza.
  const objetivo = new Date(hoy);
  if ([5, 6, 0].includes(hoy.getDay())) objetivo.setDate(hoy.getDate() + (8 - (hoy.getDay() || 7)));
  return `https://www.camara.cl/legislacion/comisiones/citaciones_semana.aspx?prmSemana=${semanaISO(objetivo)}`;
}

async function revisarRecordatorioCamara() {
  const dia = new Date().getDay();
  if (![5, 6, 0, 1].includes(dia)) return;
  const { camara, ultimoAviso } = await chrome.storage.local.get(["camara", "ultimoAviso"]);
  const ultimoEnvio = camara?.ok ? new Date(camara.fecha).getTime() : 0;
  if (Date.now() - ultimoEnvio < 4 * 86400000) return;
  if (ultimoAviso && Date.now() - ultimoAviso < 12 * 3600000) return;
  await chrome.storage.local.set({ ultimoAviso: Date.now() });
  chrome.notifications.create("recordatorio-camara", {
    type: "basic",
    iconUrl: "icono128.png",
    title: "Legislación++: citaciones de la Cámara",
    message: "Hay una semana de citaciones por enviar. Haz clic para abrirla; se envía sola al cargar.",
    priority: 1
  });
}

chrome.notifications.onClicked.addListener(id => {
  if (id !== "recordatorio-camara") return;
  chrome.tabs.create({ url: urlSemanaCamara() });
  // Resultados de la semana recién terminada (lo realizado en cada sesión).
  const pasada = new Date(); pasada.setDate(pasada.getDate() - ([5, 6, 0].includes(pasada.getDay()) ? 0 : 7));
  chrome.tabs.create({ url: `https://www.camara.cl/legislacion/comisiones/resultados_semana.aspx?prmSemana=${semanaISO(pasada)}`, active: false });
  chrome.notifications.clear(id);
});

chrome.alarms.onAlarm.addListener(a => { if (a.name === "recordatorio-camara") revisarRecordatorioCamara(); });
chrome.runtime.onInstalled.addListener(() => chrome.alarms.create("recordatorio-camara", { periodInMinutes: 120 }));
chrome.runtime.onStartup.addListener(() => { asegurarAlarma("recordatorio-camara", { periodInMinutes: 120 }); revisarRecordatorioCamara(); });

// ---------------------------------------------------------------------------
// Sesiones de comisiones del Senado (historial): cada 12 horas se piden las 100
// sesiones más recientes de cada comisión a la API pública que usa senado.cl
// y se envían a la app.
// ---------------------------------------------------------------------------
// Detalle (puntos, aspectos, acuerdos, invitados) de las sesiones de los últimos 60
// días que aún no se han enviado. Las ya enviadas se recuerdan para no repetir.
function fechaDMY(f) { const m = String(f || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; }

/**
 * Anota qué detalles ya están en la app. Se marcan uno a uno según lo que el servidor confirma, para que uno que falla
 * no obligue a repetir el lote entero. Una sesión sin detalle publicado se vuelve a pedir después de 3 días.
 */
const ESPERA_SIN_DETALLE = 3 * 86400000;
const tieneDetalle = (raw) => !!(Array.isArray(raw?.data) ? raw.data[0] : raw);
const detallePendiente = (enviados, vacios, id) => !enviados[id] && !(vacios[id] && Date.now() - vacios[id] < ESPERA_SIN_DETALLE);
async function anotarVacio(vacios, id) { vacios[id] = Date.now(); await chrome.storage.local.set({ detallesSenadoVacios: vacios }); }
async function enviarLoteDetalles(lote, enviados) {
  const res = await enviar("/api/senado/sesiones/detalle/importar", { detalles: lote });
  // Un servidor anterior no dice cuáles guardó: ahí solo se marcan si están todos.
  const ids = Array.isArray(res.guardadas) ? res.guardadas : res.detalles === lote.length ? lote.map((x) => x.idSesion) : [];
  for (const id of ids) enviados[id] = Date.now();
  await chrome.storage.local.set({ detallesSenadoV2: enviados });
  return res.detalles || 0;
}

async function enviarDetallesRecientes(idComision, filas) {
  const limite = Date.now() - 60 * 86400000;
  const { detallesSenadoV2: detallesSenado = {}, detallesSenadoVacios: vacios = {} } = await chrome.storage.local.get(["detallesSenadoV2", "detallesSenadoVacios"]);
  const pendientes = filas.filter(f => { const d = fechaDMY(f.FECHA); return d && d.getTime() >= limite && d.getTime() <= Date.now() && detallePendiente(detallesSenado, vacios, f.ID_SESION); }).slice(0, 15);
  const lote = [];
  for (const f of pendientes) {
    try {
      const r = await fetch(`https://web-back.senado.cl/api/commission_session?id_sesion=${f.ID_SESION}`, { headers: { Accept: "application/json" } });
      if (r.ok) {
        const raw = await r.json();
        if (tieneDetalle(raw)) lote.push({ idComision, idSesion: String(f.ID_SESION), raw });
        else await anotarVacio(vacios, f.ID_SESION);
      }
    } catch { /* se reintenta en la próxima sincronización */ }
    await new Promise(r => setTimeout(r, 300));
  }
  if (lote.length === 0) return 0;
  try { return await enviarLoteDetalles(lote, detallesSenado); } catch { return 0; }
}

async function sincronizarSesionesSenado() {
  try {
    const { app } = await config();
    const { ids } = await (await fetch(`${app}/api/senado/comisiones-ids`)).json();
    let ok = 0, total = 0, errores = 0, detallesEnviados = 0;
    for (const id of ids || []) {
      try {
        const r = await fetch(`https://web-back.senado.cl/api/commission_sessions?id_comision=${id}&limit=100&offset=0&sort=fecha&order=desc`, { headers: { Accept: "application/json" } });
        if (!r.ok) { errores++; continue; }
        const j = await r.json();
        const filas = j?.data?.data || [];
        if (filas.length === 0) continue;
        const res = await enviar("/api/senado/sesiones/importar", { idComision: String(id), sesiones: filas });
        ok++; total += res.sesiones || 0;
        detallesEnviados += await enviarDetallesRecientes(String(id), filas);
      } catch { errores++; }
      await new Promise(r => setTimeout(r, 400)); // sin apuro: no cargar el servidor del Senado
    }
    await registrar("sesiones", { ok: ok > 0, detalle: `${total} sesiones de ${ok} comisiones; ${detallesEnviados} detalles nuevos${errores ? ` (${errores} con error)` : ""}` });
  } catch (e) {
    await registrar("sesiones", { ok: false, detalle: e.message });
  }
}

chrome.alarms.onAlarm.addListener(a => { if (a.name === "sesiones-senado") sincronizarSesionesSenado(); });
chrome.runtime.onInstalled.addListener(() => { chrome.alarms.create("sesiones-senado", { periodInMinutes: 720 }); sincronizarSesionesSenado(); });
chrome.runtime.onStartup.addListener(async () => {
  await asegurarAlarma("sesiones-senado", { periodInMinutes: 720 });
  // Si el navegador estuvo cerrado cuando tocaba, se hace ahora.
  const { sesiones } = await chrome.storage.local.get("sesiones");
  if (!sesiones?.fecha || Date.now() - Date.parse(sesiones.fecha) > 12 * 3600 * 1000) sincronizarSesionesSenado();
});
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "sesiones-ahora") { sincronizarSesionesSenado().then(() => responder({ ok: true })); return true; }
});

// ---------------------------------------------------------------------------
// Transcripción automática de sesiones: ver el estado, iniciar o detener desde la extensión.
// Mientras el navegador está abierto, cada 10 minutos da un empujón a la cadena (por si se detuvo).
// ---------------------------------------------------------------------------
async function transcripcion(accion) {
  try {
    const j = await enviar("/api/transcripcion/automatica/extension", { accion });
    await chrome.storage.local.set({ transcripcion: { ...j, fecha: new Date().toISOString() } });
    return j;
  } catch (e) {
    const err = { ok: false, error: e.message, fecha: new Date().toISOString() };
    await chrome.storage.local.set({ transcripcion: err });
    return err;
  }
}
chrome.alarms.onAlarm.addListener(a => { if (a.name === "transcripcion") transcripcion("paso"); });
chrome.runtime.onInstalled.addListener(() => chrome.alarms.create("transcripcion", { periodInMinutes: 10 }));
chrome.runtime.onStartup.addListener(() => { asegurarAlarma("transcripcion", { periodInMinutes: 10 }); transcripcion("paso"); });
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "transcripcion") { transcripcion(msg.accion || "estado").then(responder); return true; }
});

// Actas oficiales de sesiones de comisión de la Cámara (las lee actas.js al abrir la página de sesiones).
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "camara-sesion") {
    enviar("/api/camara/sesion/importar", msg.sesion)
      .then(async (j) => { await registrar("actas", { ok: true, detalle: `Sesión del ${j.fecha}: ${j.puntos} punto(s), ${j.votaciones} votación(es)${j.acta ? ", acta" : ""}${j.cuenta ? ", cuenta" : ""}` }); responder({ ok: true, ...j }); })
      .catch(async (e) => { await registrar("actas", { ok: false, detalle: e.message }); responder({ ok: false, error: e.message }); });
    return true;
  }
});

// ---------------------------------------------------------------------------
// Recorrido de sesiones de la Cámara: abre en una pestaña la página "Sesiones" de cada comisión y, mes a mes
// hacia atrás, deja que actas.js envíe citación, cuenta, asistencia, acta, votación y resultado de cada sesión.
// Se inicia y detiene desde la ventanita de la extensión. Una página a la vez, con pausas.
// ---------------------------------------------------------------------------
const URL_SESIONES = (prm) => `https://www.camara.cl/legislacion/comisiones/sesiones.aspx?prmID=${prm}&prmIdTipo=2101`;
const URL_DOCUMENTOS = (prm) => `https://www.camara.cl/legislacion/comisiones/documentos.aspx?prmID=${prm}`;
function mesesHaciaAtras(n) {
  const out = [], d = new Date();
  for (let i = 1; i < n; i++) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push({ mes: x.getMonth() + 1, anio: x.getFullYear() }); }
  return out; // el mes actual es el que la página muestra al abrir
}
const clavePagina = (prm, mes, anio, fase) => `${prm}:${fase === "documentos" ? "doc:" : ""}${anio}-${String(mes).padStart(2, "0")}`;
/** Meses pendientes de una comisión: los meses pasados ya recorridos no se repiten; el mes en curso, una vez al día.
 *  Un mes pasado cuenta como recorrido solo si se revisó al menos 10 días después de terminar (las actas se publican
 *  días después de la sesión: así las de fin de mes no se pierden). */
async function mesesPendientes(prm, meses, fase) {
  const { camaraPaginasHechas = {} } = await chrome.storage.local.get("camaraPaginasHechas");
  return mesesHaciaAtras(meses).filter((m) => {
    const f = camaraPaginasHechas[clavePagina(prm, m.mes, m.anio, fase)];
    if (!f) return true;
    const finMes = new Date(m.anio, m.mes, 1).getTime(); // primer día del mes siguiente
    return Date.parse(f) < finMes + 10 * 86400000;
  });
}
async function marcarPagina(prm, mes, anio, fase) {
  if (!prm || !mes || !anio) return;
  const { camaraPaginasHechas = {} } = await chrome.storage.local.get("camaraPaginasHechas");
  camaraPaginasHechas[clavePagina(prm, mes, anio, fase)] = new Date().toISOString();
  await chrome.storage.local.set({ camaraPaginasHechas });
}
async function mesActualHecho(prm, fase) {
  const d = new Date();
  const { camaraPaginasHechas = {} } = await chrome.storage.local.get("camaraPaginasHechas");
  const f = camaraPaginasHechas[clavePagina(prm, d.getMonth() + 1, d.getFullYear(), fase)];
  return f && Date.now() - Date.parse(f) < 20 * 3600 * 1000;
}
/** Plan de una comisión: primero sus páginas de sesiones, después las de documentos (solo lo pendiente). */
async function planComision(c, meses) {
  const ses = await mesesPendientes(c.prmID, meses, "sesiones");
  const doc = await mesesPendientes(c.prmID, meses, "documentos");
  const sesHoy = !(await mesActualHecho(c.prmID, "sesiones")), docHoy = !(await mesActualHecho(c.prmID, "documentos"));
  if (!ses.length && !doc.length && !sesHoy && !docHoy) return null;
  const empiezaEnSesiones = ses.length || sesHoy;
  return { prmID: c.prmID, nombre: c.nombre, fase: empiezaEnSesiones ? "sesiones" : "documentos", restantes: empiezaEnSesiones ? ses : doc, restantesDoc: (doc.length || docHoy) ? doc : null };
}
async function leerRecorrido() { return (await chrome.storage.local.get("recorrido")).recorrido || null; }
async function guardarRecorrido(r) { await chrome.storage.local.set({ recorrido: r }); }
async function iniciarRecorrido(meses, auto = false) {
  // Si hay un recorrido que se detuvo antes de terminar con los mismos meses, se continúa donde quedó.
  const previo = await leerRecorrido();
  let lista;
  if (previo && !previo.activo && previo.actual && previo.cola && !/^Terminado/.test(previo.motivo || "")) {
    // Se retoma donde quedó (aunque se pidan otros meses: el plan de cada comisión se recalcula).
    lista = [previo.actual, ...previo.cola].map((c) => ({ prmID: c.prmID, nombre: c.nombre }));
  } else {
    const { app } = await config();
    const resp = await fetch(`${app}/api/camara/comisiones-prm`);
    const cuerpo = await resp.text();
    try { lista = JSON.parse(cuerpo).comisiones || []; }
    catch { throw new Error(`La app (${app}) no entregó la lista de comisiones (HTTP ${resp.status}). Revisa que esté publicada la última versión y la dirección en Opciones.`); }
  }
  // Primero las comisiones revisadas hace más tiempo (o nunca): así cada recorrido sigue donde quedó el anterior.
  const { camaraComisionVisitada = {} } = await chrome.storage.local.get("camaraComisionVisitada");
  lista = [...lista].sort((a, b) => (camaraComisionVisitada[a.prmID] || 0) - (camaraComisionVisitada[b.prmID] || 0));
  // Solo comisiones con algo pendiente (un mes pasado no recorrido, o el mes en curso no revisado hoy).
  const conPendientes = [];
  for (const c of lista) { const pl = await planComision(c, meses); if (pl) conPendientes.push(pl); }
  if (!conPendientes.length) {
    const r = { activo: false, meses, total: 0, hechas: 0, cola: [], motivo: "Terminado: no hay páginas nuevas por revisar en ese período", fin: new Date().toISOString() };
    await guardarRecorrido(r);
    return r;
  }
  const p0 = conPendientes[0];
  await marcarComisionVisitada(p0.prmID);
  const tab = await chrome.tabs.create({ url: p0.fase === "documentos" ? URL_DOCUMENTOS(p0.prmID) : URL_SESIONES(p0.prmID), active: false });
  const r = { activo: true, auto, meses, total: conPendientes.length, hechas: 0, cola: conPendientes.slice(1), actual: conPendientes[0], tabId: tab.id, inicio: new Date().toISOString(), ultimaSenal: Date.now() };
  await guardarRecorrido(r);
  chrome.alarms.create("recorrido-vigilancia", { periodInMinutes: 2 });
  return r;
}
async function detenerRecorrido(motivo) {
  const r = await leerRecorrido();
  if (!r) return null;
  r.activo = false; r.fin = new Date().toISOString(); r.motivo = motivo || "Detenido";
  await guardarRecorrido(r);
  chrome.alarms.clear("recorrido-vigilancia");
  if (r.tabId) chrome.tabs.remove(r.tabId).catch(() => {});
  return r;
}
async function marcarComisionVisitada(prm) {
  if (!prm) return;
  const { camaraComisionVisitada = {} } = await chrome.storage.local.get("camaraComisionVisitada");
  camaraComisionVisitada[prm] = Date.now();
  await chrome.storage.local.set({ camaraComisionVisitada });
}
async function avanzarComision(r) {
  await marcarComisionVisitada(r.actual?.prmID);
  r.hechas++;
  const sig = r.cola.shift();
  if (!sig) { await guardarRecorrido(r); return detenerRecorrido(`Terminado: ${r.hechas} comisiones revisadas`); }
  const pl = sig.fase ? sig : await planComision(sig, r.meses);
  if (!pl) return avanzarComision(r);
  r.actual = pl;
  await marcarComisionVisitada(pl.prmID); // si se interrumpe aquí, el próximo recorrido parte por otras
  r.ultimaSenal = Date.now();
  await guardarRecorrido(r);
  await new Promise((ok) => setTimeout(ok, 3000));
  chrome.tabs.update(r.tabId, { url: pl.fase === "documentos" ? URL_DOCUMENTOS(pl.prmID) : URL_SESIONES(pl.prmID) }).catch(() => detenerRecorrido("Se cerró la pestaña del recorrido"));
}
chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  if (msg?.tipo === "recorrido-latido") {
    // La página sigue trabajando (muchas sesiones o actas pesadas): el vigilante no debe saltarla.
    (async () => { const r = await leerRecorrido(); if (r?.activo && sender.tab?.id === r.tabId) { r.ultimaSenal = Date.now(); await guardarRecorrido(r); } responder({ ok: true }); })();
    return true;
  }
  if (msg?.tipo === "recorrido-siguiente") {
    (async () => {
      const r = await leerRecorrido();
      if (!r?.activo || sender.tab?.id !== r.tabId || r.actual?.prmID !== msg.prmID) return responder({ accion: "nada" });
      // La página (comisión y mes) queda como revisada solo si todo se guardó bien; si algo falló, se repite otro día.
      const fase = msg.fase || "sesiones";
      if ((r.actual.fase || "sesiones") !== fase) return responder({ accion: "nada" });
      if (msg.completo) await marcarPagina(msg.prmID, msg.mes, msg.anio, fase);
      r.ultimaSenal = Date.now();
      const m = r.actual.restantes.shift();
      await guardarRecorrido(r);
      if (m) return responder({ accion: "mes", mes: m.mes, anio: m.anio });
      responder({ accion: "nada" });
      // Terminadas las sesiones de esta comisión, sigue con su página de documentos (presentaciones, comparados).
      if (fase === "sesiones" && r.actual.restantesDoc) {
        r.actual.fase = "documentos"; r.actual.restantes = r.actual.restantesDoc; r.actual.restantesDoc = null;
        await guardarRecorrido(r);
        await new Promise((ok) => setTimeout(ok, 2500));
        chrome.tabs.update(r.tabId, { url: URL_DOCUMENTOS(r.actual.prmID) }).catch(() => detenerRecorrido("Se cerró la pestaña del recorrido"));
        return;
      }
      await avanzarComision(r);
    })();
    return true;
  }
  if (msg?.tipo === "recorrido") {
    (async () => {
      try {
        if (msg.accion === "iniciar") return responder({ ok: true, recorrido: await iniciarRecorrido(Number(msg.meses) || 1) });
        if (msg.accion === "detener") return responder({ ok: true, recorrido: await detenerRecorrido("Detenido por el usuario") });
        responder({ ok: true, recorrido: await leerRecorrido() });
      } catch (e) { responder({ ok: false, error: e.message }); }
    })();
    return true;
  }
});
// Vigilancia: si una página no responde en 4 minutos (sin sesiones, error de carga), se pasa a la siguiente comisión.
chrome.alarms.onAlarm.addListener(async (a) => {
  if (a.name !== "recorrido-vigilancia") return;
  const r = await leerRecorrido();
  if (!r?.activo) return chrome.alarms.clear("recorrido-vigilancia");
  if (Date.now() - (r.ultimaSenal || 0) > 4 * 60 * 1000) await avanzarComision(r);
});
chrome.tabs.onRemoved.addListener(async (id) => { const r = await leerRecorrido(); if (r?.activo && r.tabId === id) detenerRecorrido("Se cerró la pestaña del recorrido"); });

// Revisión diaria automática de la Cámara: una vez al día, con el navegador abierto, recorre en una pestaña de fondo
// el mes en curso y el anterior (actas y documentos nuevos) y la cierra al terminar. Sin botones.
// Se puede apagar en la ventanita de la extensión ("Revisión diaria automática").
const hoyLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
async function revisionDiariaCamara() {
  const { camaraAuto = true, camaraAutoUltima = "" } = await chrome.storage.local.get(["camaraAuto", "camaraAutoUltima"]);
  if (!camaraAuto || camaraAutoUltima === hoyLocal()) return;
  if (new Date().getHours() < 8) return; // no antes de las 8 de la mañana
  const previo = await leerRecorrido();
  if (previo?.activo) return; // hay un recorrido en curso (manual o automático)
  await chrome.storage.local.set({ camaraAutoUltima: hoyLocal() });
  try { await iniciarRecorrido(2, true); }
  catch (e) { await chrome.storage.local.set({ camaraAutoUltima: "" }); await registrar("actas", { ok: false, detalle: `Revisión diaria: ${e.message}` }); }
}
// Listas oficiales de proyectos por comisión (tramitacion.senado.cl, ac=boletin_x_fecha; cubre Senado y Cámara):
// el sitio no responde a los servidores de Vercel, así que se leen desde el navegador una vez al día y se guardan.
async function sincronizarProyectosComisiones(forzar = false) {
  const { proyectosComisionUltima = "" } = await chrome.storage.local.get("proyectosComisionUltima");
  if (!forzar && proyectosComisionUltima === hoyLocal()) return;
  await chrome.storage.local.set({ proyectosComisionUltima: hoyLocal() });
  const { app } = await config();
  let lista = [];
  try { lista = (await (await fetch(`${app}/api/comisiones/tramitacion-ids`)).json()).comisiones || []; }
  catch (e) { await chrome.storage.local.set({ proyectosComisionUltima: "" }); await registrar("proyectos", { ok: false, detalle: `No se obtuvo la lista de comisiones: ${e.message}` }); return; }
  let ok = 0, proyectos = 0, errores = 0;
  for (const c of lista) {
    try {
      const r = await fetch(`https://tramitacion.senado.cl/appsenado/index.php?mo=tramitacion&ac=boletin_x_fecha&comiid=${c.comiid}`);
      if (!r.ok) { errores++; continue; }
      const bytes = await r.arrayBuffer();
      const tipo = r.headers.get("content-type") || "";
      let charset = (tipo.match(/charset=([\w-]+)/i) || [])[1];
      if (!charset) { const cabeza = new TextDecoder("latin1").decode(bytes.slice(0, 2000)); charset = (cabeza.match(/charset=["']?([\w-]+)/i) || [])[1] || "utf-8"; }
      let html; try { html = new TextDecoder(charset).decode(bytes); } catch { html = new TextDecoder("utf-8").decode(bytes); }
      const j = await enviar("/api/comision/proyectos/importar", { comisionId: c.comisionId, comiid: c.comiid, nombre: c.nombre, html });
      ok++; proyectos += j.proyectos || 0;
    } catch { errores++; }
    await new Promise((res) => setTimeout(res, 1200)); // sin apuro: no cargar el sitio del Senado
  }
  await registrar("proyectos", { ok: errores === 0, detalle: `${ok} comisiones · ${proyectos} proyectos${errores ? ` · ${errores} con error` : ""}` });
}

// ---------------------------------------------------------------------------
// Fichas de tramitación de cada proyecto (estado, etapa, urgencia, autores, trámites): el servicio público del
// Senado no responde a los servidores de la app, así que se piden desde aquí, de a pocas y con pausa.
// Primero los proyectos abiertos en la app sin ficha; luego los tratados en comisión (se renuevan cada 7 días).
// ---------------------------------------------------------------------------
async function sincronizarFichasProyectos(forzar = false) {
  const { fichasUltima = 0, fichasEnCurso = 0 } = await chrome.storage.local.get(["fichasUltima", "fichasEnCurso"]);
  if (Date.now() - fichasEnCurso < 15 * 60 * 1000) return; // otra pasada en curso
  if (!forzar && Date.now() - fichasUltima < 2 * 60 * 60 * 1000) return; // una pasada cada 2 horas
  await chrome.storage.local.set({ fichasEnCurso: Date.now() });
  const { app } = await config();
  let lista = [];
  try { lista = (await (await fetch(`${app}/api/proyectos/fichas/pendientes?n=60`)).json()).boletines || []; }
  catch (e) { await registrar("fichas", { ok: false, detalle: `No se obtuvo la lista de proyectos: ${e.message}` }); await chrome.storage.local.set({ fichasEnCurso: 0 }); return; }
  let ok = 0, errores = 0, cambios = 0;
  for (const b of lista) {
    try {
      const digits = String(b).split("-")[0].replace(/\D/g, "");
      const r = await fetch(`https://tramitacion.senado.cl/wspublico/tramitacion.php?boletin=${digits}`);
      if (!r.ok) { errores++; continue; }
      const bytes = await r.arrayBuffer();
      const cabeza = new TextDecoder("latin1").decode(bytes.slice(0, 300));
      const charset = ((r.headers.get("content-type") || "").match(/charset=([\w-]+)/i) || cabeza.match(/encoding=["']([\w-]+)/i) || [])[1] || "utf-8";
      let xml; try { xml = new TextDecoder(charset).decode(bytes); } catch { xml = new TextDecoder("utf-8").decode(bytes); }
      // Aunque no traiga <proyecto>, se envía: la app la marca como fallida y no la vuelve a pedir por 3 días.
      const j = await enviar("/api/proyectos/fichas/importar", { boletin: b, xml: xml.includes("<proyecto>") ? xml : "" });
      if (j.ok) { ok++; if (j.cambio) cambios++; } else errores++;
    } catch { errores++; }
    await chrome.storage.local.set({ fichasEnCurso: Date.now() });
    await new Promise((res) => setTimeout(res, 1500)); // sin apuro: no cargar el sitio del Senado
  }
  await chrome.storage.local.set({ fichasUltima: Date.now(), fichasEnCurso: 0 });
  // Unas pocas fichas que el Senado no entrega son normales (se reintentan a los 3 días): solo es falla si no llegó ninguna.
  await registrar("fichas", { ok: ok > 0 || lista.length === 0, detalle: `${ok} fichas de proyectos${cambios ? ` · ${cambios} con cambios` : ""}${errores ? ` · ${errores} con error` : ""}` });
}
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "fichas-proyectos") { sincronizarFichasProyectos(true).then(() => responder({ ok: true })); return true; }
});

chrome.alarms.onAlarm.addListener((a) => { if (a.name === "camara-diaria") { revisionDiariaCamara(); sincronizarProyectosComisiones(); sincronizarFichasProyectos(); } });
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "proyectos-comisiones") { sincronizarProyectosComisiones(true).then(() => responder({ ok: true })); return true; }
});
chrome.runtime.onInstalled.addListener(() => chrome.alarms.create("camara-diaria", { delayInMinutes: 3, periodInMinutes: 30 }));
chrome.runtime.onStartup.addListener(() => asegurarAlarma("camara-diaria", { delayInMinutes: 3, periodInMinutes: 30 }));
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "camara-auto") {
    (async () => {
      if (typeof msg.activo === "boolean") await chrome.storage.local.set({ camaraAuto: msg.activo });
      const { camaraAuto = true, camaraAutoUltima = "" } = await chrome.storage.local.get(["camaraAuto", "camaraAutoUltima"]);
      responder({ ok: true, activo: camaraAuto, ultima: camaraAutoUltima });
    })();
    return true;
  }
});

// ---------------------------------------------------------------------------
// Rescate de sesiones del Senado (equivalente al de la Cámara): el Senado publica cada sesión de comisión con sus
// puntos (tabla, aspectos considerados y acuerdos) y las presentaciones de los invitados, en la misma API pública que
// usa senado.cl. Aquí se envían TODAS las sesiones del período elegido (no solo los últimos 60 días), con su detalle.
// ---------------------------------------------------------------------------
async function rescatarSenado(meses) {
  const { app } = await config();
  const { ids } = await (await fetch(`${app}/api/senado/comisiones-ids`)).json();
  const limite = new Date(); limite.setMonth(limite.getMonth() - meses); limite.setDate(1);
  const estado = { activo: true, meses, total: (ids || []).length, hechas: 0, sesiones: 0, detalles: 0, errores: 0, inicio: new Date().toISOString() };
  await chrome.storage.local.set({ rescateSenado: estado });
  const { detallesSenadoV2: detallesSenado = {}, detallesSenadoVacios: vacios = {} } = await chrome.storage.local.get(["detallesSenadoV2", "detallesSenadoVacios"]);
  const { senadoComisionesHechasV2: senadoComisionesHechas = {} } = await chrome.storage.local.get("senadoComisionesHechasV2");
  for (const id of ids || []) {
    if (!(await chrome.storage.local.get("rescateSenado")).rescateSenado?.activo) break;
    // Comisión ya rescatada en los últimos 3 días con al menos los mismos meses: no se repite.
    const hecha = senadoComisionesHechas[id];
    if (hecha && hecha.meses >= meses && Date.now() - Date.parse(hecha.fecha) < 3 * 86400000) { estado.hechas++; estado.omitidas = (estado.omitidas || 0) + 1; continue; }
    let erroresAntes = estado.errores;
    try {
      // Sesiones de la comisión, por páginas, hasta llegar a la fecha límite.
      let filas = [];
      for (let offset = 0; offset < 600; offset += 100) {
        const r = await fetch(`https://web-back.senado.cl/api/commission_sessions?id_comision=${id}&limit=100&offset=${offset}&sort=fecha&order=desc`, { headers: { Accept: "application/json" } });
        if (!r.ok) { estado.errores++; break; } // se guarda lo leído, pero la comisión no queda como completa
        const pag = (await r.json())?.data?.data || [];
        filas.push(...pag);
        const ultima = fechaDMY(pag[pag.length - 1]?.FECHA);
        if (pag.length < 100 || (ultima && ultima < limite)) break;
        await new Promise((ok) => setTimeout(ok, 500));
      }
      if (filas.length) {
        const res = await enviar("/api/senado/sesiones/importar", { idComision: String(id), sesiones: filas });
        estado.sesiones += res.sesiones || 0;
        // Detalle (puntos, aspectos, acuerdos, presentaciones) de las sesiones realizadas del período, de a 10 por envío.
        const pendientes = filas.filter((f) => { const d = fechaDMY(f.FECHA); return d && d >= limite && d.getTime() <= Date.now() && f.FRACASADA !== "Si" && detallePendiente(detallesSenado, vacios, f.ID_SESION); });
        for (let i = 0; i < pendientes.length; i += 10) {
          const lote = [];
          for (const f of pendientes.slice(i, i + 10)) {
            try {
              const r = await fetch(`https://web-back.senado.cl/api/commission_session?id_sesion=${f.ID_SESION}`, { headers: { Accept: "application/json" } });
              if (!r.ok) estado.errores++;
              else {
                const raw = await r.json();
                if (tieneDetalle(raw)) lote.push({ idComision: String(id), idSesion: String(f.ID_SESION), raw });
                else await anotarVacio(vacios, f.ID_SESION);
              }
            } catch { estado.errores++; /* se reintenta en otro rescate */ }
            await new Promise((ok) => setTimeout(ok, 400)); // sin apuro: no cargar el servidor del Senado
          }
          if (!lote.length) continue;
          try {
            const n = await enviarLoteDetalles(lote, detallesSenado);
            if (n !== lote.length) estado.errores++; // los que faltaron se reintentan en otro rescate
            estado.detalles += n;
          } catch { estado.errores++; }
        }
      }
    } catch { estado.errores++; }
    estado.hechas++;
    if (estado.errores === erroresAntes) {
      senadoComisionesHechas[id] = { fecha: new Date().toISOString(), meses };
      await chrome.storage.local.set({ senadoComisionesHechasV2: senadoComisionesHechas });
    }
    // Si se detuvo mientras se leía esta comisión, no se vuelve a marcar como activo.
    if (!(await chrome.storage.local.get("rescateSenado")).rescateSenado?.activo) break;
    await chrome.storage.local.set({ rescateSenado: { ...estado } });
  }
  estado.activo = false; estado.fin = new Date().toISOString();
  await chrome.storage.local.set({ rescateSenado: estado });
  return estado;
}
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "rescate-senado") {
    (async () => {
      if (msg.accion === "iniciar") { rescatarSenado(Number(msg.meses) || 3); await new Promise((ok) => setTimeout(ok, 800)); }
      if (msg.accion === "detener") { const { rescateSenado: r } = await chrome.storage.local.get("rescateSenado"); if (r) await chrome.storage.local.set({ rescateSenado: { ...r, activo: false, fin: new Date().toISOString(), motivo: "Detenido por el usuario" } }); }
      responder({ ok: true, estado: (await chrome.storage.local.get("rescateSenado")).rescateSenado || null });
    })();
    return true;
  }
});

// Documentos de comisión de la Cámara (los lee documentos.js al abrir la página "Documentos" de una comisión).
chrome.runtime.onMessage.addListener((msg, _s, responder) => {
  if (msg?.tipo === "camara-documentos") {
    enviar("/api/camara/documentos/importar", msg.datos)
      .then(async (j) => { await registrar("documentos", { ok: true, detalle: `${j.documentos} documento(s) de comisión` }); responder({ ok: true, ...j }); })
      .catch(async (e) => { await registrar("documentos", { ok: false, detalle: e.message }); responder({ ok: false, error: e.message }); });
    return true;
  }
});

function pintar(id, v) {
  const el = document.getElementById(id);
  if (!v) { el.textContent = "Sin envíos todavía."; return; }
  el.className = v.ok ? "ok" : "err";
  el.textContent = `${v.ok ? "✓" : "✗"} ${v.detalle} · ${new Date(v.fecha).toLocaleString("es-CL")}`;
}
async function refrescar() {
  const d = await chrome.storage.local.get(["senado", "camara", "sesiones", "resultados", "sala", "actas", "documentos", "proyectos", "fichas"]);
  pintar("senado", d.senado); pintar("camara", d.camara); pintar("sesiones", d.sesiones); pintar("resultados", d.resultados); pintar("sala", d.sala); pintar("actas", d.actas); pintar("documentos", d.documentos); pintar("proyectos", d.proyectos); pintar("fichas", d.fichas);
}
document.getElementById("sync").onclick = async () => {
  document.getElementById("senado").textContent = "Sincronizando…";
  await chrome.runtime.sendMessage({ tipo: "senado-ahora" });
  refrescar();
};
document.getElementById("opc").onclick = (e) => { e.preventDefault(); chrome.runtime.openOptionsPage(); };
refrescar();

document.getElementById("syncSes").onclick = async () => {
  document.getElementById("sesiones").textContent = "Sincronizando (1-2 minutos)…";
  await chrome.runtime.sendMessage({ tipo: "sesiones-ahora" });
  refrescar();
};

// Transcripción automática
const ACCIONES = { transcribir: "Transcribió", informe: "Redactó informe", sin_video: "Sin video", ya_transcrita: "Ya estaba transcrita", nada: "No queda nada", tope: "Tope diario alcanzado", ocupado: "Paso en curso", error: "Error" };
function pintarTranscripcion(t) {
  const el = document.getElementById("trEstado");
  if (!t) { el.textContent = "Sin consultar todavía."; return; }
  if (!t.ok) { el.className = "err"; el.textContent = `✗ ${t.error}`; return; }
  el.className = t.activa ? "ok" : "gris";
  const u = t.ultimoPaso;
  el.textContent = `${!t.servidor ? "Desactivada en el servidor" : t.activa ? "● En marcha" : "Detenida"} · hoy ${t.tramosHoy} de ${t.maxTramosDia} tramos`
    + (u ? ` · último: ${ACCIONES[u.accion] || u.accion}${u.sesion ? " (" + u.sesion + ")" : ""}` : "");
  document.getElementById("trIniciar").style.display = t.activa ? "none" : "";
  document.getElementById("trDetener").style.display = t.activa ? "" : "none";
}
async function transcripcionPopup(accion) {
  document.getElementById("trEstado").textContent = "Consultando…";
  pintarTranscripcion(await chrome.runtime.sendMessage({ tipo: "transcripcion", accion }));
}
document.getElementById("trIniciar").onclick = () => transcripcionPopup("iniciar");
document.getElementById("trDetener").onclick = () => transcripcionPopup("detener");
transcripcionPopup("estado");

// Recorrido de sesiones de la Cámara
function pintarRecorrido(r) {
  const el = document.getElementById("recEstado");
  if (!r) { el.textContent = "Sin recorridos todavía."; }
  else if (r.activo) { el.className = "ok"; el.textContent = `● ${r.auto ? "Revisión diaria: " : ""}Recorriendo ${r.actual?.fase === "documentos" ? "documentos" : "sesiones"}: ${r.actual?.nombre || ""} (${r.hechas + 1} de ${r.total} comisiones)`; }
  else { el.className = "gris"; el.textContent = `${r.motivo || "Detenido"}${r.fin ? " · " + new Date(r.fin).toLocaleString("es-CL") : ""}`; }
  document.getElementById("recIniciar").style.display = r?.activo ? "none" : "";
  document.getElementById("recDetener").style.display = r?.activo ? "" : "none";
}
async function recorrido(accion) {
  const r = await chrome.runtime.sendMessage({ tipo: "recorrido", accion, meses: document.getElementById("recMeses").value });
  if (r && !r.ok) { document.getElementById("recEstado").className = "err"; document.getElementById("recEstado").textContent = `✗ ${r.error}`; return; }
  pintarRecorrido(r?.recorrido);
}
document.getElementById("recIniciar").onclick = () => recorrido("iniciar");
document.getElementById("recDetener").onclick = () => recorrido("detener");
recorrido("estado");
async function camaraAuto(activo) {
  const r = await chrome.runtime.sendMessage({ tipo: "camara-auto", ...(typeof activo === "boolean" ? { activo } : {}) });
  if (!r?.ok) return;
  document.getElementById("recAuto").checked = r.activo;
  document.getElementById("recAutoInfo").textContent = r.activo ? (r.ultima ? `Última revisión automática: ${r.ultima}` : "La primera revisión automática parte en unos minutos.") : "Apagada: solo se rescata al pulsar el botón.";
}
document.getElementById("recAuto").onchange = (e) => camaraAuto(e.target.checked);
camaraAuto();

// Rescate de sesiones del Senado
function pintarSenado(e) {
  const el = document.getElementById("senEstado");
  if (!e) el.textContent = "Sin rescates todavía.";
  else if (e.activo) { el.className = "ok"; el.textContent = `● Rescatando: ${e.hechas} de ${e.total} comisiones · ${e.sesiones} sesiones · ${e.detalles} detalles`; }
  else { el.className = "gris"; el.textContent = `${e.motivo || "Terminado"}: ${e.hechas} de ${e.total} comisiones${e.omitidas ? ` (${e.omitidas} ya estaban al día)` : ""} · ${e.sesiones} sesiones · ${e.detalles} detalles${e.errores ? ` · ${e.errores} con error` : ""}`; }
  document.getElementById("senIniciar").style.display = e?.activo ? "none" : "";
  document.getElementById("senDetener").style.display = e?.activo ? "" : "none";
}
async function rescateSenado(accion) {
  const r = await chrome.runtime.sendMessage({ tipo: "rescate-senado", accion, meses: document.getElementById("recMeses").value });
  pintarSenado(r?.estado);
}
document.getElementById("senIniciar").onclick = () => rescateSenado("iniciar");
document.getElementById("senDetener").onclick = () => rescateSenado("detener");
rescateSenado("estado");
setInterval(() => rescateSenado("estado"), 5000);

document.getElementById("proySync").onclick = async () => {
  document.getElementById("proyectos").textContent = "Leyendo las listas oficiales (toma unos minutos)…";
  await chrome.runtime.sendMessage({ tipo: "proyectos-comisiones" });
  location.reload();
};

document.getElementById("fichasSync").onclick = async () => {
  document.getElementById("fichas").textContent = "Leyendo las fichas oficiales (unos 2 minutos)…";
  await chrome.runtime.sendMessage({ tipo: "fichas-proyectos" });
  location.reload();
};

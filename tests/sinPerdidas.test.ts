import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

process.env.VITE_FIREBASE_PROJECT_ID = "proyecto-prueba";
process.env.VITE_FIREBASE_API_KEY = "clave-prueba";
delete process.env.FIREBASE_SERVICE_ACCOUNT;

/** Firestore en memoria: entiende leer, escribir con máscara, listar y commit. Nada sale a la red. */
const docs = new Map<string, any>();
let falla: (url: string) => boolean = () => false;
const resp = (d: any, status = 200) => new Response(JSON.stringify(d), { status, headers: { "Content-Type": "application/json" } });
globalThis.fetch = (async (u: any, init: any = {}) => {
  const url = new URL(String(u));
  if (url.hostname !== "firestore.googleapis.com" || falla(String(u))) return resp({}, 503);
  const ruta = decodeURIComponent(url.pathname.split("/documents")[1] || "");
  const cuerpo = init.body ? JSON.parse(init.body) : {};
  const nombre = (r: string) => `projects/proyecto-prueba/databases/(default)/documents${r}`;
  if (ruta === ":commit") { for (const w of cuerpo.writes) docs.set(w.update.name.split("/documents")[1], w.update.fields); return resp({}); }
  if (ruta === ":batchGet") return resp(cuerpo.documents.map((d: string) => { const r = d.split("/documents")[1]; return docs.has(r) ? { found: { name: d, fields: docs.get(r) } } : { missing: d }; }));
  if (ruta === ":runQuery") return resp([]);
  if (init.method === "PATCH") {
    const mascara = url.searchParams.getAll("updateMask.fieldPaths");
    docs.set(ruta, mascara.length ? { ...docs.get(ruta), ...cuerpo.fields } : cuerpo.fields);
    return resp({});
  }
  if (ruta.split("/").length === 2) return resp({ documents: [...docs].filter(([k]) => k.startsWith(`${ruta}/`)).map(([k, fields]) => ({ name: nombre(k), fields })) });
  return docs.has(ruta) ? resp({ name: nombre(ruta), fields: docs.get(ruta) }) : resp({}, 404);
}) as any;
beforeEach(() => { docs.clear(); falla = () => false; });

const sesionSala = (extra: any = {}) => ({ id: "cd-1", camara: "Cámara", numero: "10", fecha: "2026-05-04", horaInicio: "10:00", horaTermino: "", tipo: "Ordinaria", estado: "Celebrada", puntos: [], votaciones: [], boletines: [], ...extra }) as any;
const votacion = { id: "v1", fecha: "2026-05-04T11:00", descripcion: "Boletín N° 18885-05", boletin: "18885-05", si: 80, no: 10, abstencion: 1, quorum: "", resultado: "Aprobado", tipo: "" };

test("Sala: una lectura sin votaciones ni asistencia no borra las guardadas", async () => {
  const { guardarSesionesSala } = await import("../server/services/salaService");
  await guardarSesionesSala([sesionSala({ votaciones: [votacion], asistencia: { asisten: 120, total: 155 }, boletines: ["18885-05"] })]);
  await guardarSesionesSala([sesionSala({ horaTermino: "13:00" })]);
  const d = JSON.parse(docs.get("/sesiones_sala/cd-1").datos.stringValue);
  assert.equal(d.horaTermino, "13:00");
  assert.equal(d.votaciones.length, 1);
  assert.equal(d.asistencia.asisten, 120);
  assert.deepEqual(d.boletines, ["18885-05"]);
});

test("Sala: si no se pueden leer las sesiones guardadas, no se escribe encima", async () => {
  const { guardarSesionesSala } = await import("../server/services/salaService");
  await guardarSesionesSala([sesionSala({ votaciones: [votacion] })]);
  falla = (u) => /sesiones_sala\?|batchGet/.test(u);
  await assert.rejects(() => guardarSesionesSala([sesionSala()]));
  assert.equal(JSON.parse(docs.get("/sesiones_sala/cd-1").datos.stringValue).votaciones.length, 1);
});

test("Senado: importar las sesiones recientes conserva las antiguas", async () => {
  const { importarSesionesSenado } = await import("../server/services/senadoService");
  await importarSesionesSenado("190", [{ ID_SESION: 1, FECHA: "01/04/2026" }, { ID_SESION: 2, FECHA: "08/04/2026" }]);
  await importarSesionesSenado("190", [{ ID_SESION: 2, FECHA: "09/04/2026" }, { ID_SESION: 3, FECHA: "15/04/2026" }]);
  const l = JSON.parse(docs.get("/sesiones_senado/190").payload.stringValue);
  assert.deepEqual(l.map((x: any) => x.idSesion).sort(), [1, 2, 3]);
  assert.equal(l.find((x: any) => x.idSesion === 2).fecha, "09/04/2026");
});

test("Acta de la Cámara: un reenvío incompleto no borra el acta, la cuenta ni la asistencia", async () => {
  const { importarSesionCamara } = await import("../server/services/actasCamaraService");
  docs.set("/actas_camara/77", { texto: { stringValue: "texto del acta" }, cuenta: { stringValue: "cuenta" }, asistencia: { stringValue: "asistieron" }, docId: { stringValue: "5" }, url: { stringValue: "https://www.camara.cl/verDoc.aspx?prmID=5" }, boletines: { arrayValue: { values: [{ stringValue: "18885-05" }] } } });
  await importarSesionCamara({ comisionPrmId: "1", sesionId: "77", fecha: "04/05/2026", termino: "12:00" });
  const d = docs.get("/actas_camara/77");
  assert.equal(d.texto.stringValue, "texto del acta");
  assert.equal(d.cuenta.stringValue, "cuenta");
  assert.equal(d.asistencia.stringValue, "asistieron");
  assert.equal(d.docId.stringValue, "5");
  assert.match(d.url.stringValue, /verDoc/);
  assert.equal(d.boletines.arrayValue.values.length, 1);
  assert.equal(d.termino.stringValue, "12:00");
});

test("puntos: un acuerdo ya guardado no se pierde si ahora el punto viene sin resultado", async () => {
  const { unirPuntos } = await import("../server/services/conservarDatos");
  const r = unirPuntos([{ texto: "Proyecto A", resultado: "Aprobado" }], [{ texto: "Proyecto A", resultado: "" }, { texto: "Proyecto B", resultado: "" }]);
  assert.deepEqual(r.map((x: any) => x.resultado), ["Aprobado", ""]);
  assert.equal(unirPuntos([{ texto: "Proyecto A", resultado: "x" }], []).length, 1);
});

test("video: dos sesiones del mismo día no usan el mismo video", async () => {
  const { elegirVideo } = await import("../server/services/conservarDatos");
  const videos = [{ id: "a", title: "Comisión de Salud 04/05/2026" }, { id: "b", title: "Comisión de Salud 04/05/2026 (tarde)" }, { id: "c", title: "otra fecha" }];
  const conFecha = (t: string) => t.includes("04/05/2026");
  assert.equal(elegirVideo(videos, conFecha, new Set())?.id, "a");
  assert.equal(elegirVideo(videos, conFecha, new Set(["a"]))?.id, "b");
  assert.equal(elegirVideo(videos, conFecha, new Set(["a", "b"])), null);
});

test("caché: un «no disponible» no reemplaza un dato bueno reciente", async () => {
  const { cache } = await import("../server/services/cacheService");
  cache.set("t1", { disponible: true, n: 1 }, -1);
  await cache.wrap("t1", 60000, async () => ({ disponible: false, n: 0 }));
  await new Promise((r) => setTimeout(r, 5));
  assert.equal((await cache.wrap("t1", 60000, async () => ({ disponible: false, n: 0 }))).n, 1);
});

test("caché: un «no disponible» dura poco aunque el plazo sea largo", async () => {
  const { cache } = await import("../server/services/cacheService");
  const ahora = Date.now;
  await cache.wrap("t2", 24 * 3600 * 1000, async () => ({ disponible: false }) as any);
  Date.now = () => ahora() + 2 * 60 * 1000;
  try {
    await cache.wrap("t2", 1000, async () => ({ disponible: true }) as any);
    await new Promise((r) => setTimeout(r, 5));
    assert.equal(cache.getStale<any>("t2").data.disponible, true);
  } finally { Date.now = ahora; }
});

test("historial: comisiones del mismo nombre en distinta cámara no se mezclan", async () => {
  const { mismaComisionYCamara } = await import("../server/services/historialService");
  assert.equal(mismaComisionYCamara({ nombre: "Comisión de Salud", camara: "Cámara" }, "Comisión de Salud", "Senado"), false);
  assert.equal(mismaComisionYCamara({ nombre: "Comisión de Salud", camara: "Cámara" }, "Comisión de Salud", "Cámara"), true);
  assert.equal(mismaComisionYCamara({ nombre: "Comisión de Salud", camara: "Cámara" }, "Comisión de Salud", ""), true);
});

test("historial: si fallan las fuentes, se conserva el guardado", async () => {
  const { construirHistorial } = await import("../server/services/historialService");
  const { aFirestore } = await import("../server/services/firestoreRest");
  const previo = { disponible: true, boletin: "18885-05", firma: "anterior", comisiones: [{ nombre: "Comisión de Salud" }], sala: [] };
  docs.set("/historial_proyectos/18885-05", { historial: aFirestore(previo) });
  falla = (u) => /runQuery/.test(u);
  const h: any = await construirHistorial("18885-05");
  assert.equal(h.comisiones.length, 1);
  assert.equal(docs.get("/historial_proyectos/18885-05").historial.mapValue.fields.firma.stringValue, "anterior");
});

test("detalles del Senado: se informa cuáles se guardaron, no solo cuántos", async () => {
  const { importarDetallesSesionesSenado } = await import("../server/services/senadoService");
  const r = await importarDetallesSesionesSenado([
    { idComision: "188", idSesion: "901", raw: { data: [{ FECHA: "01/12/2026", PUNTOS: [] }] } },
    { idComision: "188", idSesion: "902", raw: { data: [] } },
  ]);
  assert.deepEqual(r.filter((x) => x === "902"), []);
  assert.deepEqual(r, ["901"]);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { parsearCitacionesCamaraHtml } from "../server/services/camaraService";
import { aportesCitacionesCamara, aportesResultadosCamara, combinarSesion } from "../server/services/registroSesionesService";
import { isSesionRealizada, proximaSesionDe } from "../src/utils/dateUtils";

const fila = (comision: string) => `<tr><td>${comision}</td><td>15:00 a 18:00</td><td>Sala 1</td><td colspan="2"><table><tr><td class="w40">Tema</td><td class="w30">Invitado</td></tr></table></td></tr>`;
const html = `<article class="grid-12 citaciones"><p class="fecha">JUEVES, 17 DE DICIEMBRE DE 2026</p><table>${fila("Recursos Hídricos y Desertificación<br><span>Suspendida</span>")}${fila("Cultura")}</table></article>`;

test("citación de la Cámara: «Suspendida» es el estado, no parte del nombre", () => {
  const [a, b] = parsearCitacionesCamaraHtml(html).todas;
  assert.equal(a.comisionNombre, "Recursos Hídricos y Desertificación");
  assert.equal(a.suspendida, true);
  assert.equal(b.comisionNombre, "Cultura");
  assert.equal(!!b.suspendida, false);
});

test("citaciones guardadas antes de este cambio también se reconocen", async () => {
  const { conSuspension } = await import("../src/utils/citaciones");
  const c = conSuspension({ comisionNombre: "Trabajo y Seguridad Social Suspendida", hora: "15:00" });
  assert.equal(c.comisionNombre, "Trabajo y Seguridad Social");
  assert.equal(c.suspendida, true);
  assert.equal(conSuspension({ comisionNombre: "Cultura" }).suspendida, undefined);
  assert.equal(conSuspension({ comision: "Comisión de Hacienda" } as any).comisionNombre, undefined);
});

test("registro: una citación suspendida no cuenta como sesión realizada, salvo que haya resultado oficial", () => {
  const [a] = aportesCitacionesCamara([{ comisionNombre: "Cultura", comisionSlug: "cultura-artes-y-comunicaciones", suspendida: true, fecha: "jueves 17 de diciembre de 2026", hora: "15:00 a 18:00", materia: "Tema" }]);
  const doc = (x: any) => ({ camara: { stringValue: "Cámara" }, fecha: { stringValue: "2026-12-17" }, citacion: { stringValue: JSON.stringify(a.datos) }, ...x });
  const s = combinarSesion(a.id, doc({}));
  assert.equal(s.fracasada, true);
  assert.equal(s.resultado, "Sesión suspendida");
  const r = combinarSesion(a.id, doc({ resultado: { stringValue: JSON.stringify({ resultado: "Se aprobó" }) } }));
  assert.equal(r.fracasada, false);
  assert.equal(r.resultado, "Se aprobó");
  assert.equal(aportesResultadosCamara([{ comisionNombre: "Cultura", suspendida: true, fecha: "17/12/2026", resultado: "x" }]).length, 0);
});

test("ficha de comisión: una suspendida no es la próxima sesión ni una realizada", () => {
  const futuro = (d: number) => new Date(Date.now() + d * 86400000).toISOString().slice(0, 10);
  assert.equal(proximaSesionDe([{ fecha: futuro(3), suspendida: true }, { fecha: futuro(5) }] as any)?.fecha, futuro(5));
  assert.equal(isSesionRealizada({ fecha: "2026-01-05", completada: true, suspendida: true } as any), false);
  assert.equal(isSesionRealizada({ fecha: "2026-01-05", suspendida: true, videoUrl: "https://youtube.com/x" } as any), true);
});

test("informe de comisión y métricas: las sesiones no realizadas no se cuentan", async () => {
  const { calcularInformeComision } = await import("../src/utils/informeComision");
  const { calcularMetricasBoletin } = await import("../src/utils/metricasBoletin");
  const s = (fecha: string, fracasada = false) => ({ id: fecha, camara: "Cámara", comisionNombre: "Cultura", fecha, boletines: ["18576-06"], fuentes: [], hora: null, lugar: null, citacionNumero: null, materia: null, puntos: [], invitados: null, resultado: null, enlaces: [], fracasada });
  const lista = [s("2026-12-01"), s("2026-12-10", true), s("2026-12-22", true)];
  const hoy = new Date(2026, 11, 17);
  const inf = calcularInformeComision(lista, [], null, hoy), m = calcularMetricasBoletin("18576-06", lista, [], hoy);
  assert.deepEqual([inf.realizadas, inf.programadas, inf.ultima], [1, 0, "2026-12-01"]);
  assert.deepEqual([m.realizadas, m.programadas, m.ultima], [1, 0, "2026-12-01"]);
});

test("proyectos de una comisión: solo «En tramitación» cuenta como en trámite", async () => {
  const { contarEnTramite, enTramitacion, tramitacionCerrada } = await import("../src/utils/tramitacion");
  const p = ["En tramitación", "Publicado", "Archivado", "Retirado", "Inconstitucional", "No informado"].map((estado) => ({ estado }));
  assert.equal(contarEnTramite(p), 1);
  assert.equal(enTramitacion({ estado: "Tramitación terminada" }), false);
  assert.equal(tramitacionCerrada({ estado: "Publicado como Ley" }), true);
  assert.equal(tramitacionCerrada({ estado: "No informado" }), false);
});

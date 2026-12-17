import { test } from "node:test";
import assert from "node:assert/strict";
import { MATERIA_COMISION_MAP, generateDynamicProyecto } from "../src/utils/proyectosResolver";
import { aplicarModificacion } from "../src/utils/aplicarModificacion";
import { horarioCalendario } from "../src/utils/calendarioSesion";
import { sintesisDeInforme } from "../src/utils/sintesisInforme";
import { proximaSesionDe } from "../src/utils/dateUtils";
import { elegirSesion } from "../server/services/registroSesionesService";
import { extraerPuntosHeuristicos } from "../server/services/comparadoService";

test("el sufijo del boletín da la materia oficial", () => {
  const esperado: Record<string, RegExp> = { "01": /agricultura/i, "02": /defensa/i, "08": /miner/i, "10": /exteriores|internacional/i, "11": /salud/i, "15": /transporte/i, "18": /familia/i, "19": /ciencia/i, "24": /cultura/i, "29": /deporte/i, "33": /h[ií]dric/i };
  for (const [s, re] of Object.entries(esperado)) assert.match(MATERIA_COMISION_MAP[s]?.materia || "", re, s);
});
test("un boletín desconocido no recibe iniciativa ni cámara supuestas", () => {
  const p = generateDynamicProyecto("99999-07");
  assert.equal(p.iniciativa, "No informado"); assert.equal(p.camaraOrigen, "No informado");
});

const texto = (r: ReturnType<typeof aplicarModificacion>) => r.ok ? r.partes.filter((p) => p.tipo !== "del").map((p) => p.t).join("") : null;
const ART = "Artículo 1. El plazo será de diez días hábiles contados desde la notificación.";
test("modificación: un reemplazo simple se aplica", () => {
  assert.equal(texto(aplicarModificacion(ART, 'Reemplázase la palabra "diez" por "quince".')), ART.replace("diez", "quince"));
});
test("modificación: varias a la vez no se aplican a medias", () => {
  assert.equal(aplicarModificacion(ART, 'Reemplázase "diez" por "quince" y "hábiles" por "corridos".').ok, false);
  assert.equal(aplicarModificacion(ART, 'Suprímense las palabras "hábiles" y "diez".').ok, false);
  assert.equal(aplicarModificacion(ART, 'Suprímese "hábiles" y agrégase al final del artículo "Es improrrogable.".').ok, false);
});
test("modificación: a continuación o antes de una expresión", () => {
  const esperado = ART.replace("días hábiles", "días hábiles administrativos");
  assert.equal(texto(aplicarModificacion(ART, 'Agrégase, a continuación de la palabra "hábiles", la palabra "administrativos".')), esperado);
  assert.equal(texto(aplicarModificacion(ART, 'Agrégase la palabra "administrativos" después de la palabra "hábiles".')), esperado);
  assert.equal(texto(aplicarModificacion(ART, 'Intercálase, antes de la palabra "contados", la expresión "administrativos,".')), ART.replace("contados", "administrativos, contados"));
  assert.equal(aplicarModificacion(ART, 'Agrégase, a continuación de la palabra "inexistente", la palabra "x".').ok, false);
});

test("calendario: sin hora oficial el evento es de todo el día y sin término no se supone uno", () => {
  assert.deepEqual(horarioCalendario("2026-12-31", ""), { todoElDia: true, inicio: "20261231", fin: "20270101" });
  assert.deepEqual(horarioCalendario("17 de diciembre de 2026", "10:30 a 13:00 hrs."), { todoElDia: false, inicio: "20261217T103000", fin: "20261217T130000" });
  assert.deepEqual(horarioCalendario("2026-12-17", "15:00"), { todoElDia: false, inicio: "20261217T150000", fin: "20261217T150000" });
  assert.equal(horarioCalendario("Por confirmar", "10:00"), null);
});

test("síntesis: usa el informe y devuelve null si la IA no lo generó", () => {
  assert.equal(sintesisDeInforme({ generado: false, reportContent: ["# Informe no disponible para esta sesión"] }), null);
  assert.equal(sintesisDeInforme({ generado: true, reportContent: ["# T\nLa comisión aprobó el artículo primero del proyecto.", "Se acordó citar al ministro la próxima semana."] }),
    "La comisión aprobó el artículo primero del proyecto. Se acordó citar al ministro la próxima semana.");
  assert.equal(sintesisDeInforme({ error: "x" }), null);
});

test("próxima sesión: la futura más cercana", () => {
  const f = (d: number) => new Date(Date.now() + d * 86400000).toISOString().slice(0, 10);
  assert.equal(proximaSesionDe([{ fecha: f(20) }, { fecha: f(3) }, { fecha: "Por definir" }, { fecha: f(-4) }])?.fecha, f(3));
  assert.equal(proximaSesionDe([{ fecha: f(-4) }]), undefined);
});

test("sesión del registro: no se mezclan cámaras ni sesiones del mismo día", () => {
  const s = (camara: string, hora: string, nombre = "Comisión de Salud") => ({ camara, hora, comisionNombre: nombre, fuentes: ["citacion"], fecha: "2026-11-03" }) as any;
  const dia = [s("Cámara", "10:00"), s("Senado", "10:00"), s("Senado", "16:00")];
  assert.equal(elegirSesion(dia, "Comisión de Salud", { camara: "Senado", hora: "16:00" })?.hora, "16:00");
  assert.equal(elegirSesion(dia, "Comisión de Salud", { camara: "Cámara" })?.camara, "Cámara");
  assert.equal(elegirSesion([dia[0]], "Comisión de Salud", { camara: "Senado" }), null);
  assert.equal(elegirSesion(dia, "Comisión de Salud", {}), null, "sin cámara y con dos posibles no se adivina");
  assert.equal(elegirSesion(dia, "Comisión de Salud", { camara: "Senado" }), null, "dos sesiones el mismo día y sin hora");
  assert.equal(elegirSesion([s("Cámara", "", "Comisión de Trabajo"), s("Cámara", "", "Comisión de Trabajo y Seguridad Social")], "Comisión de Trabajo y Seguridad Social", { camara: "Cámara" })?.comisionNombre, "Comisión de Trabajo y Seguridad Social");
});

test("comparado: sin contenido extraído no se agregan puntos genéricos", () => {
  const r = extraerPuntosHeuristicos("aguas", { pais: "España", fuente: "BOE", titulo: "Ley", origen: "oficial" } as any, null);
  assert.deepEqual(r, []);
});

test("registro: una sesión fracasada del Senado no figura como realizada", async () => {
  const { combinarSesion } = await import("../server/services/registroSesionesService");
  const r = combinarSesion("sr-x-2026-05-04-1000", { historia: { stringValue: JSON.stringify({ inicio: "10:00", fracasada: true }) }, fecha: { stringValue: "2026-05-04" } });
  assert.equal(r.fracasada, true);
  assert.equal(r.resultado, "Sesión fracasada");
});

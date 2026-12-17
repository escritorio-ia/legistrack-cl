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

test("votación: el servicio por proyecto de la Cámara rotula «Unánime» lo que fue rechazado", async () => {
  const { resultadoVotacionProyecto } = await import("../src/utils/sala");
  assert.equal(resultadoVotacionProyecto("Unánime", 60, 55), "Rechazado");
  assert.equal(resultadoVotacionProyecto("Aprobado", 80, 10), "Aprobado");
  assert.equal(resultadoVotacionProyecto("Unánime", 120, 0), "Resultado no informado");
  assert.equal(resultadoVotacionProyecto("", 1, 0), "Resultado no informado");
});

test("boletines: los «S» del Senado no son proyectos de ley con ese número", async () => {
  const { boletinesEnTexto, normalizarBoletin, primerBoletin } = await import("../src/utils/boletines");
  assert.deepEqual(boletinesEnTexto("1.- Bol.N°S  2785-05 Oficio; 2.- Boletín S 2.783-05; 3.- Bol. N° 18.885-05; boletines 16553-12"), ["18885-05", "16553-12"]);
  assert.equal(normalizarBoletin("S 2785-05"), "");
  assert.equal(normalizarBoletin("16.621-13"), "16621-13");
  assert.equal(primerBoletin("Bol.N°S 2785-05 y Bol. 16.621-13"), "16.621-13");
  assert.equal(primerBoletin("sin número"), "");
});

test("sesión del registro: «9:00» y «09:00» son la misma hora", () => {
  const s = (hora: string) => ({ camara: "Senado", comisionNombre: "Comisión de Salud", hora }) as any;
  assert.equal(elegirSesion([s("9:00 a 11:00"), s("15:00 a 17:00")], "Comisión de Salud", { hora: "09:00" })?.hora, "9:00 a 11:00");
  assert.equal(elegirSesion([s("19:00 a 21:00"), s("9:00 a 11:00")], "Comisión de Salud", { hora: "9:00" })?.hora, "9:00 a 11:00");
});

test("boletines: solo está «en tabla» el proyecto cuyo número aparece completo", async () => {
  const { citaElBoletin } = await import("../src/utils/boletines");
  const tabla = "1.- Bol.N°S  2785-05 Nombramiento; 2.- Boletín N° 18.885-05";
  assert.equal(citaElBoletin(tabla, "278-09"), false);
  assert.equal(citaElBoletin(tabla, "2785-05"), false);
  assert.equal(citaElBoletin(tabla, "18885-05"), true);
  assert.equal(citaElBoletin(tabla, "18.885-05"), true);
});

test("citación del Senado: un asunto «S» no queda vinculado al proyecto de ley del mismo número", async () => {
  const { parsearCitacionesSenado } = await import("../server/services/senadoService");
  const r = parsearCitacionesSenado({ data: [{ FECHA: "22/12/2026", CITACIONES: [{ ID_CITACION: 1, ID_COMISION: 188, COMINOMBRE: "Hacienda",
    MATERIA: "1.- Bol.N°S  2785-05 Oficio\n2.- Bol.N° 18.885-05 Combustibles", PUNTOS_PROPUESTOS: [{ NUMERO_BOLETIN: " 2785-05" }, { NUMERO_BOLETIN: "18885-05" }] }] }] });
  assert.deepEqual(r.citaciones[0].boletines, ["18885-05"]);
});

test("registro: una sesión fracasada no se funde con la citación de otra sesión del mismo día", async () => {
  const { unirSesionesLeidas } = await import("../server/services/registroSesionesService");
  const s = (x: any) => ({ camara: "Senado", comisionId: "senado-188", comisionNombre: "Hacienda", fecha: "2026-12-01", boletines: [], enlaces: [], resultado: null, fracasada: false, ...x }) as any;
  const r = unirSesionesLeidas([s({ id: "a", fuentes: ["citación oficial"] }), s({ id: "b", fuentes: ["registro de sesiones del Senado"], resultado: "Sesión fracasada", fracasada: true })]);
  assert.equal(r.length, 2);
  assert.equal(r.find((x) => x.id === "a")?.resultado, null);
  const u = unirSesionesLeidas([s({ id: "a", fuentes: ["citación oficial"] }), s({ id: "b", fuentes: ["resultado oficial"], resultado: "Aprobado" })]);
  assert.equal(u.length, 1);
  assert.equal(u[0].resultado, "Aprobado");
});

test("historial: una fuente que tarda y después falla se avisa una sola vez", async () => {
  const { conTiempo } = await import("../server/services/historialService");
  let avisos = 0;
  const v = await conTiempo(new Promise<number>((_, no) => setTimeout(() => no(new Error("tarde")), 30)), 5, -1, () => { avisos++; });
  await new Promise((ok) => setTimeout(ok, 50));
  assert.equal(v, -1);
  assert.equal(avisos, 1);
});

test("transcripción: la cadena se detiene sin saldo, sin cuota o si falla la búsqueda", async () => {
  const { quedaTrabajo } = await import("../server/services/transcripcionAutomaticaService");
  for (const accion of ["nada", "ocupado", "sin_credito", "cuota", "error_busqueda"]) assert.equal(quedaTrabajo({ ok: true, accion } as any), false, accion);
  assert.equal(quedaTrabajo({ ok: true, accion: "tramo" } as any), true);
  assert.equal(quedaTrabajo({ ok: false, accion: "tramo" } as any), false);
});

test("tramitación terminada: se reconoce y no se muestra con barra suelta", async () => {
  const { limpiarEtapa, tramitacionTerminada } = await import("../src/utils/tramitacion");
  assert.equal(limpiarEtapa("Tramitación terminada / "), "Tramitación terminada");
  assert.equal(limpiarEtapa("Segundo trámite constitucional (Senado) / Discusión general"), "Segundo trámite constitucional (Senado) / Discusión general");
  assert.equal(tramitacionTerminada({ etapa: "Tramitación terminada" }), true);
  assert.equal(tramitacionTerminada({ etapa: "Primer trámite constitucional" }), false);
});

test("ficha del Senado: cada votación conserva su materia, fecha y resultado, y la subetapa vacía no deja una barra", async () => {
  const { proyectoDesdeXmlSenado } = await import("../server/services/senadoService");
  const { parseSenateXmlToProyecto } = await import("../src/utils/senadoClientApi");
  const voto = (tema: string) => `<votacion><SESION>39/372</SESION><FECHA>30/07/2024</FECHA><TEMA>${tema}</TEMA><SI>33</SI><NO>4</NO><ABSTENCION>0</ABSTENCION><QUORUM>Q.C.</QUORUM><TIPOVOTACION>Discusión general</TIPOVOTACION><ETAPA>Segundo trámite constitucional</ETAPA></votacion>`;
  const xml = `<proyectos><proyecto><descripcion><boletin>16621-05</boletin><titulo>Obligaciones tributarias</titulo><fecha_ingreso>29/01/2024</fecha_ingreso><iniciativa>Mensaje</iniciativa><camara_origen>C.Diputados</camara_origen><etapa>Tramitación terminada</etapa><subetapa> /  </subetapa><estado>Publicado</estado></descripcion>
    <votaciones>${voto("Cumplimiento tributario (Boletín N° 16.621-05). APROBADO.")}${voto("Crea un ministerio (discusión en general).")}</votaciones></proyecto></proyectos>`;
  for (const p of [proyectoDesdeXmlSenado(xml, "16621"), parseSenateXmlToProyecto(xml, "16621")]) {
    assert.equal(p?.votaciones?.length, 2);
    assert.equal(p!.votaciones![0].materia, "Cumplimiento tributario (Boletín N° 16.621-05).");
    assert.equal(p!.votaciones![0].fecha, "2024-07-30");
    assert.equal(p!.votaciones![0].resultado, "Aprobado");
    assert.equal(p!.votaciones![1].resultado, "Resultado no informado");
    assert.equal(p!.subetapa || "", "");
  }
});

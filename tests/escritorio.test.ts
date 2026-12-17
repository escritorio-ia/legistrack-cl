import { test } from "node:test";
import assert from "node:assert/strict";
import * as citaciones from "../src/utils/citaciones";
import * as salud from "../server/services/saludFuentesService";

const { resumenCitaciones, yaTermino } = citaciones as any;
const ahora = new Date(2026, 11, 17, 15, 20);

test("escritorio: las citaciones por venir se separan de las pasadas y de las suspendidas", () => {
  const cam = [
    { comisionNombre: "Cultura", fecha: "JUEVES, 17 DE DICIEMBRE DE 2026" },
    { comisionNombre: "Recursos Hídricos Suspendida", fecha: "JUEVES, 17 DE DICIEMBRE DE 2026" },
    { comisionNombre: "Hacienda", fecha: "LUNES, 21 DE DICIEMBRE DE 2026" },
    { comisionNombre: "Salud", fecha: "MIÉRCOLES, 16 DE DICIEMBRE DE 2026" },
  ];
  const sen = [{ comision: "Comisión de Hacienda", fecha: "17/12/2026" }, { comision: "Comisión de Salud", fecha: "15/12/2026" }];
  assert.deepEqual(resumenCitaciones(cam, sen, ahora), { hoyC: 1, hoyS: 1, suspHoy: 1, proxC: 2, proxS: 1, anteriores: 2 });
});

test("una sesión de hoy termina cuando pasa su hora de término citada", () => {
  const hoy = new Date(2026, 11, 17, 23, 59, 59);
  assert.equal(yaTermino({ fecha: hoy, hora: "09:20 a 11:00" }, ahora), true);
  assert.equal(yaTermino({ fecha: hoy, hora: "15:00 a 18:00" }, ahora), false);
  assert.equal(yaTermino({ fecha: new Date(2026, 11, 21), hora: "09:20 a 11:00" }, ahora), false);
  assert.equal(yaTermino({ fecha: new Date(2026, 11, 16), hora: "" }, ahora), true);
});

test("sin hora de término informada, se da un margen amplio antes de considerarla terminada", () => {
  const hoy = new Date(2026, 11, 17);
  assert.equal(yaTermino({ fecha: hoy, hora: "14:00" }, ahora), false);
  assert.equal(yaTermino({ fecha: hoy, hora: "09:00" }, ahora), true);
  assert.equal(yaTermino({ fecha: hoy, hora: "" }, ahora), false);
  assert.equal(yaTermino({ fecha: null, hora: "09:00" }, ahora), false);
});

test("estado de las fuentes: quien no administra ve qué falta, sin instrucciones técnicas", () => {
  const hace7 = new Date(Date.now() - 7 * 86400000).toISOString();
  const pub = (salud as any).fuentesSinDetalleTecnico([
    { fuente: "Actas de la Cámara (extensión)", estado: "falla", ultima: hace7, detalle: "120 actas · último envío hace 7 días", accion: "Revise la extensión (chrome://extensions)." },
    { fuente: "Cuota de Firestore (hoy)", estado: "atrasada", ultima: null, detalle: "46.000 de 50.000 lecturas", accion: "En pausa" },
    { fuente: "Transcripción automática (Gemini)", estado: "falla", ultima: hace7, detalle: "Gemini sin saldo", accion: "Recargar el saldo en Google AI Studio." },
    { fuente: "Base de datos (Firestore)", estado: "falla", ultima: null, detalle: "HTTP 429", accion: "Activar el plan Blaze" },
  ]);
  assert.deepEqual(pub.map((f: any) => [f.fuente, f.estado, f.detalle]), [
    ["Actas de la Cámara", "falla", "último dato hace 7 días"],
    ["Transcripción automática", "falla", "en pausa"],
    ["Base de datos", "falla", "no responde por ahora"],
  ]);
  assert.doesNotMatch(JSON.stringify(pub), /chrome|Gemini|Firestore|Blaze|AI Studio|saldo|extensi/i);
});

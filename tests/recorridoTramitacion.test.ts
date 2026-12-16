import { test } from "node:test";
import assert from "node:assert/strict";
import { construirRecorrido, duracionLarga, aTiempo } from "../src/utils/recorridoTramitacion";

const proyecto = {
  fechaIngreso: "01/03/2022", estado: "Publicado", etapa: "Tramitación terminada",
  timeline: [
    { fecha: "01/03/2022", titulo: "Primer trámite constitucional", descripcion: "Cuenta de proyecto. Pasa a Comisión de Salud." },
    { fecha: "10/03/2022", titulo: "Primer trámite constitucional", descripcion: "S.E. el Presidente de la República hace presente la urgencia Suma." },
    { fecha: "01/12/2022", titulo: "Primer trámite constitucional", descripcion: "Proyecto aprobado en general y particular." },
    { fecha: "05/12/2022", titulo: "Segundo trámite constitucional", descripcion: "Cuenta de proyecto." },
    { fecha: "20/01/2023", titulo: "Segundo trámite constitucional", descripcion: "Oficio de ley al Ejecutivo." },
  ],
  votaciones: [{ fecha: "01/12/2022", si: 30, no: 2, abstenciones: 1 }],
};

test("fechas oficiales en dd/mm/aaaa e ISO", () => {
  assert.equal(aTiempo("05/12/2022"), Date.UTC(2022, 11, 5));
  assert.equal(aTiempo("2022-12-05"), Date.UTC(2022, 11, 5));
  assert.equal(aTiempo("No informado"), null);
});

test("recorrido de un proyecto terminado: tramos, votos, urgencias y silencios", () => {
  const r = construirRecorrido(proyecto)!;
  assert.ok(r);
  assert.equal(r.enCurso, false);
  assert.equal(r.tramos.length, 2);
  assert.equal(r.tramos[0].dias, 275);
  assert.deepEqual(r.tramos[0].comisiones, ["Salud"]);
  assert.equal(r.tramos[0].voto?.si, 30);
  assert.equal(r.mensajesUrgencia, 1);
  assert.equal(r.urgencias.length, 1); // sin retiro: abierta hasta el fin
  assert.ok(r.silencios.some((s) => s.dias >= 120 && s.donde === "en la Comisión de Salud"));
});

test("sin fechas no se inventa un recorrido", () => {
  assert.equal(construirRecorrido({ timeline: [] }), null);
});

test("duración legible", () => {
  assert.equal(duracionLarga(10), "10 días");
  assert.equal(duracionLarga(400), "1 año y 1 mes");
});

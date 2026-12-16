import { test } from "node:test";
import assert from "node:assert/strict";
import { faseOficial, boletinNormal } from "../server/services/fichasProyectoService";

test("fase según etapa y subetapa oficiales", () => {
  assert.equal(faseOficial("Tramitación terminada", ""), "Terminado");
  assert.equal(faseOficial("Segundo trámite constitucional", "Primer informe de comisión de Hacienda"), "Primer informe de comisión");
  assert.equal(faseOficial("Primer trámite", "Discusión general"), "Discusión en Sala");
  assert.equal(faseOficial("Comisión Mixta", ""), "Comisión Mixta");
  assert.equal(faseOficial("No informado", ""), "");
});

test("boletín normalizado sin inventar sufijo", () => {
  assert.equal(boletinNormal("18.928-7"), "18928-07");
  assert.equal(boletinNormal("18928"), "");
});

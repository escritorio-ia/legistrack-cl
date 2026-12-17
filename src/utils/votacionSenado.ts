/**
 * Materia y resultado de una votación de la ficha oficial del Senado (wspublico/tramitacion.php). La materia viene en
 * <TEMA>, y el resultado, solo a veces, como última palabra de ese texto ("… (Boletín N° 16.621-05). APROBADO.").
 * Si no viene no se deduce del conteo: el quórum puede exigir más que la mayoría.
 */
export function datosVotacionSenado(leer: (etiqueta: string) => string): { materia: string; resultado: string } {
  const texto = (leer("TEMA") || leer("MATERIA")).replace(/\s+/g, " ").trim();
  const FINAL = /\b(aprobad|rechazad)[oa]s?[\s.]*$/i;
  const final = (texto.match(FINAL) || [])[1]?.toLowerCase();
  const materia = texto.replace(FINAL, "").trim(); // el resultado se muestra aparte
  return {
    materia: materia || "Materia no informada",
    resultado: final ? (final === "aprobad" ? "Aprobado" : "Rechazado") : leer("RESULTADO").trim() || "Resultado no informado",
  };
}

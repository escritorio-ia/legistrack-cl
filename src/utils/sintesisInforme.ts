/**
 * Primeras oraciones del informe que devuelve /api/comisiones/sesion/generar-informe, para proponerlas como síntesis.
 * null si la IA no redactó el informe: el servidor entrega entonces un aviso, que no es contenido de la sesión.
 */
export function sintesisDeInforme(data: any, maximo = 3): string | null {
  const paginas = data?.generado && Array.isArray(data.reportContent) ? data.reportContent : [];
  const oraciones = paginas.join("\n").split("\n")
    .filter((l: string) => !/^\s*#/.test(l) && !/^\s*\*\*[^*]+:\*\*/.test(l)) // títulos y datos de encabezado
    .map((l: string) => l.replace(/[*`]/g, "").replace(/^\s*[-•>]\s*/, "").trim())
    .flatMap((l: string) => l.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/))
    .map((o: string) => o.trim()).filter((o: string) => o.length > 15).slice(0, maximo)
    .map((o: string) => (/[.!?:]$/.test(o) ? o : `${o}.`));
  return oraciones.length ? oraciones.join(" ") : null;
}

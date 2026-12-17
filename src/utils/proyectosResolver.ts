/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Proyecto } from "../types";
import { TODAS_COMISIONES_DETALLE, getProyectosForComision } from "../data/comisionesData";
// La antigua "base maestra" precargada (proyectosRealData.ts) se eliminó: tenía resúmenes y materias generados,
// no oficiales. Ahora la base es el listado oficial de mociones y mensajes de la Cámara (datos abiertos), que el
// servidor registra aquí con registrarIndiceOficial(); el estado y la tramitación salen de la ficha oficial de cada uno.

/**
 * Sufijo del boletín (-XX) -> materia y comisión de ingreso, según los proyectos radicados en cada comisión en el
 * listado oficial. Los sufijos con muy pocos proyectos, o repartidos entre comisiones (20, 23, 26, 27, 32, 36), quedan
 * fuera: se muestran «Sin clasificar». La comisión de ingreso no es la comisión donde el proyecto está hoy.
 */
export const MATERIA_COMISION_MAP: Record<string, { comision: string; materia: string }> = {
  "01": { comision: "Comisión de Agricultura, Silvicultura y Desarrollo Rural", materia: "Agricultura, Silvicultura y Desarrollo Rural" },
  "02": { comision: "Comisión de Defensa Nacional", materia: "Defensa Nacional y Fuerzas Armadas" },
  "03": { comision: "Comisión de Economía, Fomento; Micro, Pequeña y Mediana Empresa, Protección de los Consumidores y Turismo", materia: "Economía y Fomento Productivo" },
  "04": { comision: "Comisión de Educación", materia: "Educación y Formación Técnico-Profesional" },
  "05": { comision: "Comisión de Hacienda", materia: "Finanzas Públicas y Tributación" },
  "06": { comision: "Comisión de Gobierno Interior, Nacionalidad, Ciudadanía y Regionalización", materia: "Gobierno Interior y Descentralización" },
  "07": { comision: "Comisión de Constitución, Legislación, Justicia y Reglamento", materia: "Derecho Constitucional y Justicia" },
  "08": { comision: "Comisión de Minería y Energía", materia: "Minería y Energía" },
  "09": { comision: "Comisión de Obras Públicas, Transportes y Telecomunicaciones", materia: "Obras Públicas" },
  "10": { comision: "Comisión de Relaciones Exteriores, Asuntos Interparlamentarios e Integración Latinoamericana", materia: "Relaciones Internacionales y Tratados" },
  "11": { comision: "Comisión de Salud", materia: "Salud Pública y Medicamentos" },
  "12": { comision: "Comisión de Medio Ambiente y Recursos Naturales", materia: "Medio Ambiente y Cambio Climático" },
  "13": { comision: "Comisión de Trabajo y Previsión Social", materia: "Legislación Laboral y Previsión Social" },
  "14": { comision: "Comisión de Vivienda, Desarrollo Urbano y Bienes Nacionales", materia: "Vivienda, Urbanismo y Territorio" },
  "15": { comision: "Comisión de Obras Públicas, Transportes y Telecomunicaciones", materia: "Transportes y Telecomunicaciones" },
  "16": { comision: "Comisión de Régimen Interno y Administración", materia: "Régimen Interno del Congreso" },
  "17": { comision: "Comisión de Derechos Humanos y Pueblos Originarios", materia: "Derechos Humanos y Pueblos Originarios" },
  "18": { comision: "Comisión de la Familia", materia: "Familia" },
  "19": { comision: "Comisión de Futuro, Ciencias, Tecnología, Conocimiento e Innovación", materia: "Ciencia, Tecnología e Innovación" },
  "21": { comision: "Comisión de Pesca, Acuicultura e Intereses Marítimos", materia: "Pesca, Acuicultura e Intereses Marítimos" },
  "22": { comision: "Comisión de Bomberos", materia: "Bomberos" },
  "24": { comision: "Comisión de Cultura, Artes y Comunicaciones", materia: "Cultura, Artes y Comunicaciones" },
  "25": { comision: "Comisión de Seguridad Ciudadana", materia: "Seguridad Pública" },
  "29": { comision: "Comisión de Deportes y Recreación", materia: "Deportes y Actividad Física" },
  "31": { comision: "Comisión de Desarrollo Social, Superación de la Pobreza y Planificación", materia: "Desarrollo Social y Superación de la Pobreza" },
  "33": { comision: "Comisión de Recursos Hídricos y Desertificación", materia: "Recursos Hídricos y Desertificación" },
  "34": { comision: "Comisión de Mujeres y Equidad de Género", materia: "Mujeres y Equidad de Género" },
  "35": { comision: "Comisión de Personas Mayores y Discapacidad", materia: "Personas Mayores y Discapacidad" },
  "37": { comision: "Comisión de Cultura, Patrimonio, Artes, Deportes y Recreación del Senado", materia: "Cultura y Patrimonio" }
};

export function cleanBulletin(id: string): string {
  return id.replace(/[\.\s]/g, "").trim().toLowerCase();
}

/**
 * Detecta si una consulta de búsqueda tiene FORMA de número de boletín real
 * (ej. "21020", "21.020-07", "21020-07"), y no solo "contiene algún número de
 * 3+ dígitos en algún lugar". Antes, cualquier texto con un año o cifra de 3+
 * dígitos (ej. "reforma previsional 2024") se trataba como búsqueda de
 * boletín, saltándose los filtros de estado/cámara/materia e intentando
 * resolver un boletín que no existía. Un boletín real NUNCA tiene letras, así
 * que exigir que la consulta sea solo dígitos/puntos/guiones/espacios es
 * suficiente para distinguir ambos casos.
 */
export function esPatronBoletin(raw: string): boolean {
  const q = (raw || "").trim();
  if (!q) return false;
  if (!/^[\d.\-\s]+$/.test(q)) return false;
  const soloNumeros = q.replace(/[^0-9]/g, "");
  return soloNumeros.length >= 3;
}

// ---------------------------------------------------------------------------
// Listado oficial (opendata.camara.cl): boletín, título, fecha de ingreso, tipo y cámara de origen. Solo eso es
// oficial en el listado: el estado, la etapa y la materia NO se deducen ("No informado" hasta abrir la ficha).
// ---------------------------------------------------------------------------
let indiceOficial: Proyecto[] = [];
export type ItemIndiceOficial = [string, string, string, string, string?];
export function proyectoDesdeIndice(x: ItemIndiceOficial): Proyecto {
  const { formatted, baseNum } = formatBulletinNumber(x[0]);
  return {
    id: formatted,
    titulo: x[1],
    resumen: "",
    estado: "No informado",
    etapa: "No informado",
    fechaIngreso: x[2] || "",
    materia: "No informada",
    autores: "No informado",
    iniciativa: /mensaje/i.test(x[3] || "") ? "Mensaje" : "Moción",
    patrocinantes: 0,
    urgencia: "No informada",
    camaraOrigen: x[4] === "Senado" ? "Senado" : x[4] === "Diputados" ? "Diputados" : "No informado",
    comisionActual: "No informada",
    comisionesHistoricas: [],
    linkCongreso: `https://tramitacion.senado.cl/appsenado/templates/tramitacion/index.php?boletin_ini=${encodeURIComponent(baseNum)}`,
    timeline: [],
    documentos: [],
    votaciones: [],
    fuente: "listado oficial de la Cámara (datos abiertos)",
  } as Proyecto;
}
export function registrarIndiceOficial(items: ItemIndiceOficial[]) {
  indiceOficial = items.filter((x) => x && x[0] && x[1]).map(proyectoDesdeIndice);
}
export const indiceOficialRegistrado = () => indiceOficial.length > 0;

/**
 * Returns the entire master consolidated list of all real Chilean legislative projects.
 */
export function getAllMasterProyectos(): Proyecto[] {
  const allMap = new Map<string, Proyecto>();

  // 1. Listado oficial de la Cámara (si ya se registró en este proceso).
  for (const p of indiceOficial) {
    const cleanId = cleanBulletin(p.id);
    if (!allMap.has(cleanId)) allMap.set(cleanId, p);
  }

  // 2. Add commission-indexed projects
  for (const com of TODAS_COMISIONES_DETALLE) {
    const list = getProyectosForComision(com);
    for (const p of list) {
      const cleanId = cleanBulletin(p.id);
      if (!allMap.has(cleanId)) {
        allMap.set(cleanId, p);
      }
    }
  }

  return Array.from(allMap.values());
}

/**
 * Searches across all indexed master projects and returns the match.
 */
export function findPreloadedProyecto(id: string): Proyecto | null {
  const cleanTarget = cleanBulletin(id);
  const targetNumbersOnly = id.replace(/[^0-9]/g, "");

  const allProjects = getAllMasterProyectos();

  for (const p of allProjects) {
    const cleanP = cleanBulletin(p.id);
    const pNumbersOnly = p.id.replace(/[^0-9]/g, "");

    if (cleanP === cleanTarget || pNumbersOnly === targetNumbersOnly) {
      return p;
    }
    // Pedido sin sufijo ("18928"): el número base es único, así que basta con que coincida.
    if (!/-/.test(id) && p.id.split("-")[0].replace(/[^0-9]/g, "") === targetNumbersOnly) {
      return p;
    }
  }
  return null;
}

/**
 * Formats a raw bulletin query into standard Chilean format: XX.XXX-YY
 */
export function formatBulletinNumber(raw: string): { formatted: string; baseNum: string; suffix: string } {
  const clean = raw.replace(/[^0-9\-]/g, "");
  const parts = clean.split("-");
  const baseNum = parts[0];
  // Sin sufijo no se supone ninguno (antes se ponía "-07" por defecto, y el boletín quedaba mal).
  const suffix = parts[1] || "";

  let formattedBase = baseNum;
  if (baseNum.length > 3) {
    formattedBase = `${baseNum.slice(0, -3)}.${baseNum.slice(-3)}`;
  }
  const formatted = suffix ? `${formattedBase}-${suffix.padStart(2, "0")}` : formattedBase;

  return { formatted, baseNum, suffix: suffix ? suffix.padStart(2, "0") : "" };
}

/**
 * Ficha mínima y honesta para un boletín que no está en la base local. NO inventa
 * título, autores, fechas, tramitación ni votaciones: solo indica que no hay datos
 * locales y entrega el enlace a la fuente oficial. La vista de detalle intenta luego
 * traer la ficha real desde el Senado (fetchLiveSenateProject) y la reemplaza.
 */
export function generateDynamicProyecto(id: string): Proyecto {
  const { formatted, baseNum } = formatBulletinNumber(id);
  const urlSenado = `https://tramitacion.senado.cl/appsenado/templates/tramitacion/index.php?boletin_ini=${encodeURIComponent(baseNum)}`;

  return {
    id: formatted,
    titulo: `Boletín N° ${formatted}`,
    resumen: "No hay información local para este boletín. Se está consultando la ficha oficial de tramitación del Senado; si no aparece, verifica que el número sea correcto en el sitio oficial.",
    estado: "Sin información",
    etapa: "Sin información",
    fechaIngreso: "",
    materia: "Sin información",
    autores: "No disponible",
    iniciativa: "No informado",
    patrocinantes: 0,
    urgencia: "No informada",
    camaraOrigen: "No informado",
    comisionActual: "Sin información",
    comisionesHistoricas: [],
    linkCongreso: urlSenado,
    timeline: [],
    documentos: [
      {
        id: "doc-oficial",
        titulo: "Consultar ficha oficial de tramitación (Senado)",
        tipo: "Enlace oficial",
        fecha: "",
        url: urlSenado
      }
    ],
    votaciones: []
  };
}

/**
 * Universal project resolver: tries preloaded commission lists -> local match -> dynamic generation.
 */
export function resolveProyecto(id: string): Proyecto {
  const match = findPreloadedProyecto(id);
  if (match) {
    return match;
  }
  return generateDynamicProyecto(id);
}

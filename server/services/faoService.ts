/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cache } from "./cacheService";

// El token de FAOSTAT se lee solo del entorno (FAO_API_TOKEN). Sin token, no se consulta.
const FAO_CONFIG = {
  baseUrl: "https://faostatservices.fao.org/api/v1/en",
  chileAreaCode: "40"
};

async function consultarFAO(ruta: string, cacheKey: string, segundos: number): Promise<any[]> {
  const cached = cache.get<any[]>(cacheKey);
  if (cached) return cached;
  const token = String(process.env.FAO_API_TOKEN || "").trim();
  if (!token) throw new Error("FAOSTAT no está configurado (falta FAO_API_TOKEN).");
  const res = await fetch(`${FAO_CONFIG.baseUrl}/${ruta}`, {
    headers: { "Authorization": `Bearer ${token}`, "Accept": "application/json" },
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) throw new Error(`FAOSTAT respondió HTTP ${res.status}`);
  const data = ((await res.json()) as any)?.data || [];
  cache.set(cacheKey, data, segundos);
  return data;
}

/**
 * Obtiene los grupos y dominios disponibles en FAOSTAT
 */
export async function getFAOGroupsAndDomains(): Promise<any[]> {
  return consultarFAO("groupsanddomains", "faostat_groups_domains", 3600 * 1000);
}

/**
 * Consulta datos específicos de un dominio FAOSTAT
 */
export async function queryFAOData(domain: string, params: Record<string, string | number> = {}): Promise<any[]> {
  const queryParams = new URLSearchParams();
  queryParams.set("area", String(params.area || FAO_CONFIG.chileAreaCode));

  if (params.year) queryParams.set("year", String(params.year));
  if (params.item) queryParams.set("item", String(params.item));
  if (params.element) queryParams.set("element", String(params.element));

  return consultarFAO(`data/${encodeURIComponent(domain)}?${queryParams}`, `faostat_data_${domain}_${queryParams}`, 1800 * 1000);
}

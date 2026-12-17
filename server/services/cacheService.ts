/**
 * In-Memory Smart Cache Service with TTL and Stale-While-Revalidate
 */

interface CacheEntry<T> {
  data: T;
  cachedAt: number;
  ttlMs: number;
  /** Cuándo se obtuvo el dato de la fuente (cachedAt cambia si se prolonga un dato bueno ante una falla). */
  obtenidoEn?: number;
}

/** Respuestas que significan "ahora no se pudo": se reintentan pronto y no reemplazan un dato bueno. */
const noDisponible = (d: any) => d === null || d === undefined || (typeof d === "object" && d.disponible === false);
const TTL_FALLA = 60 * 1000;
const MAX_PROLONGAR = 24 * 60 * 60 * 1000;

class CacheService {
  private cache = new Map<string, CacheEntry<any>>();
  private hits = 0;
  private misses = 0;

  public get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) {
      this.misses++;
      return null;
    }
    const isExpired = Date.now() - entry.cachedAt > entry.ttlMs;
    if (isExpired) {
      this.misses++;
      // Do not immediately delete if we allow stale-while-revalidate, but return null for strict get
      return null;
    }
    this.hits++;
    return entry.data as T;
  }

  public getStale<T>(key: string): { data: T | null; isStale: boolean } {
    const entry = this.cache.get(key);
    if (!entry) {
      this.misses++;
      return { data: null, isStale: false };
    }
    const isStale = Date.now() - entry.cachedAt > entry.ttlMs;
    if (!isStale) this.hits++;
    return { data: entry.data as T, isStale };
  }

  /** Tope de entradas: las búsquedas libres generan claves nuevas, así que sin tope la memoria crecería sin límite. */
  private static readonly MAX_ENTRADAS = 2000;

  public set<T>(key: string, data: T, ttlMs = 5 * 60 * 1000): void {
    if (!this.cache.has(key) && this.cache.size >= CacheService.MAX_ENTRADAS) {
      const ahora = Date.now();
      for (const [k, e] of this.cache) if (ahora - e.cachedAt > e.ttlMs) this.cache.delete(k);
      // Si no había vencidas, se descarta la más antigua (el Map conserva el orden de inserción).
      if (this.cache.size >= CacheService.MAX_ENTRADAS) this.cache.delete(this.cache.keys().next().value as string);
    }
    this.cache.set(key, {
      data,
      cachedAt: Date.now(),
      ttlMs
    });
  }

  public delete(key: string): void {
    this.cache.delete(key);
  }

  public clear(): void {
    this.cache.clear();
  }

  public getStats() {
    return {
      size: this.cache.size,
      hits: this.hits,
      misses: this.misses,
      hitRate: this.hits + this.misses > 0 ? (this.hits / (this.hits + this.misses)).toFixed(2) : "0.00"
    };
  }

  /**
   * Helper that returns cached value or executes fallback function, updating cache in background.
   */
  public async wrap<T>(
    key: string,
    ttlMs: number,
    fetcher: () => Promise<T>
  ): Promise<T> {
    const { data, isStale } = this.getStale<T>(key);
    if (data !== null && !isStale) {
      return data;
    }

    if (data !== null && isStale) {
      // Return stale immediately and refresh in background
      fetcher()
        .then((fresh) => {
          const previa = this.cache.get(key);
          const origen = previa?.obtenidoEn ?? previa?.cachedAt ?? 0;
          // Si la fuente falla, el dato bueno se mantiene hasta un día y se vuelve a intentar en un minuto.
          if (noDisponible(fresh) && !noDisponible(data) && Date.now() - origen < MAX_PROLONGAR) {
            this.set(key, data, TTL_FALLA);
            this.cache.get(key)!.obtenidoEn = origen;
          } else this.set(key, fresh, noDisponible(fresh) ? Math.min(ttlMs, TTL_FALLA) : ttlMs);
        })
        .catch((err) => console.error(`[Cache SWR Error for ${key}]:`, err));
      return data;
    }

    // No data at all, must wait for fresh fetch
    const fresh = await fetcher();
    this.set(key, fresh, noDisponible(fresh) ? Math.min(ttlMs, TTL_FALLA) : ttlMs);
    return fresh;
  }
}

export const cache = new CacheService();

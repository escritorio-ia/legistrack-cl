/** Escape de texto externo (fuentes oficiales, IA, usuarios) antes de ponerlo en un documento HTML, Word o PDF. */
export const escaparHtml = (v: unknown): string => String(v ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Copia de un objeto con todos sus textos y claves escapados. Los campos "url" solo conservan direcciones http(s). */
export function escaparProfundo<T>(v: T, clave = ""): T {
  if (typeof v === "string") return (clave === "url" && !/^https?:\/\//i.test(v.trim()) ? "" : escaparHtml(v)) as any;
  if (Array.isArray(v)) return v.map((x) => escaparProfundo(x, clave)) as any;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [escaparHtml(k), escaparProfundo(x, k)])) as any;
  return v;
}

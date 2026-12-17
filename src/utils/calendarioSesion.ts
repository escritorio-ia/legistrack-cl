import { parseFechaSesion } from "./dateUtils";

/**
 * Fechas de un evento de calendario a partir de la citación oficial. Sin hora oficial el evento es de todo el día;
 * sin hora de término, termina a la misma hora de inicio. null si la fecha no se puede leer: no se supone ninguna.
 */
export function horarioCalendario(fecha?: string, hora?: string): { todoElDia: boolean; inicio: string; fin: string } | null {
  const d = parseFechaSesion(fecha);
  if (!d) return null;
  const dos = (n: number | string) => String(n).padStart(2, "0");
  const dia = (x: Date) => `${x.getFullYear()}${dos(x.getMonth() + 1)}${dos(x.getDate())}`;
  const horas = Array.from(String(hora || "").matchAll(/(\d{1,2})[:.](\d{2})/g)).filter((m) => Number(m[1]) < 24 && Number(m[2]) < 60)
    .map((m) => `${dia(d)}T${dos(m[1])}${m[2]}00`);
  if (horas.length === 0) return { todoElDia: true, inicio: dia(d), fin: dia(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) };
  const fin = horas[1] && horas[1] > horas[0] ? horas[1] : horas[0];
  return { todoElDia: false, inicio: horas[0], fin };
}

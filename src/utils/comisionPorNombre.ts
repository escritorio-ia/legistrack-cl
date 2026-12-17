import { DIPUTADOS_COMISIONES_DETALLE, SENADO_COMISIONES_DETALLE } from "../data/comisionesData";
import { normComision } from "./historial";

/** Identificador de la app para una comisión nombrada en una ficha. null si ninguna calza: no se supone otra. */
export function idComisionPorNombre(nombre: string, camaraPreferida?: string): string | null {
  const n = normComision(nombre);
  if (!n) return null;
  const en = (lista: any[], prefijo: string) => {
    const c = lista.find((x) => normComision(x.nombre) === n);
    return c ? `${prefijo}-${c.id}` : null;
  };
  const cd = en(DIPUTADOS_COMISIONES_DETALLE as any[], "cd"), sen = en(SENADO_COMISIONES_DETALLE as any[], "senado");
  if (/senado/i.test(nombre)) return sen;
  return (camaraPreferida === "Senado" ? sen || cd : cd || sen);
}

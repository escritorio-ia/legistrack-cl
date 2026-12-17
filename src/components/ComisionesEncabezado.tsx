import React, { useEffect, useState } from "react";
import { citacionesVigentes } from "../utils/citaciones";

export interface ProximaSesionCom { fecha: string; hora: string; hoy: boolean }
const MES = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];
const MESC = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const DIAC = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
/** "Comisión de la Familia" / "la Familia" / "Familia" → "familia" (para cruzar citaciones con el directorio). */
export const claveComision = (n: string) => String(n || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/\s*\((camara|senado)\)\s*$/, "").replace(/^comision\s+(especial\s+)?/, "").replace(/^(de\s+la|de\s+los|de\s+las|del|de|la|los|las)\s+/, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

function fechaDe(f: string): Date | null {
  const a = String(f || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (a) return new Date(+a[3], +a[2] - 1, +a[1]);
  const b = String(f || "").toUpperCase().match(/(\d{1,2}) DE ([A-ZÁÉÍÓÚ]+) DE (\d{4})/);
  if (b) { const m = MES.indexOf(b[2].normalize("NFD").replace(/[̀-ͯ]/g, "")); if (m >= 0) return new Date(+b[3], m, +b[1]); }
  return null;
}

/** Encabezado del directorio de comisiones (mismo estilo que Inicio) y próxima sesión de cada comisión según las citaciones. */
export default function ComisionesEncabezado({ total, camara, senado, seguidas, onProximas }: { total: number; camara: number; senado: number; seguidas: number; onProximas: (m: Record<string, ProximaSesionCom>) => void }) {
  const [c, setC] = useState<{ hoy: number; semana: number } | null>(null);
  useEffect(() => {
    fetch("/api/comisiones/citaciones").then((r) => r.json()).then((d) => {
      const hoy0 = new Date(); hoy0.setHours(0, 0, 0, 0);
      const lista = [
        ...citacionesVigentes<any>(d?.camara?.todas || d?.camara?.citaciones).map((x) => ({ ...x, cam: "CD", nombre: x.comisionNombre || x.comision })),
        ...((d?.senado?.citaciones || []) as any[]).map((x) => ({ ...x, cam: "SR", nombre: x.comision || x.comisionNombre })),
      ];
      const mapa: Record<string, ProximaSesionCom> = {};
      const conHoy = new Set<string>(), conSemana = new Set<string>();
      for (const x of lista) {
        const f = fechaDe(x.fecha);
        if (!f || f < hoy0 || !x.nombre) continue;
        const k = `${x.cam}|${claveComision(x.nombre)}`;
        conSemana.add(k);
        const esHoy = f.getTime() === hoy0.getTime();
        if (esHoy) conHoy.add(k);
        const prev = mapa[k];
        const etiqueta = esHoy ? "hoy" : `${DIAC[f.getDay()]} ${f.getDate()} ${MESC[f.getMonth()]}`;
        if (!prev || f.getTime() < (prev as any)._t) mapa[k] = { fecha: etiqueta, hora: String(x.hora || "").replace(/\s*(a|hasta).*$/, ""), hoy: esHoy, _t: f.getTime() } as any;
      }
      onProximas(mapa);
      setC({ hoy: conHoy.size, semana: conSemana.size });
    }).catch(() => setC({ hoy: 0, semana: 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const cifras = [
    { t: "Comisiones", v: total, d: `${camara} Cámara · ${senado} Senado`, k: "text-white" },
    { t: "Sesionan hoy", v: c ? c.hoy : "…", d: "según las citaciones oficiales", k: "text-blue-400" },
    { t: "Citadas esta semana", v: c ? c.semana : "…", d: "con sesión de hoy en adelante", k: "text-emerald-400" },
    { t: "Que sigues", v: seguidas, d: seguidas ? "en Mis comisiones" : "pulsa la estrella de una comisión", k: "text-amber-400" },
  ];
  return (
    <header className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-5 sm:p-7 overflow-hidden shadow-2xl border border-slate-800">
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10">
        <span className="px-3 py-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white rounded-full text-[11px] font-black tracking-wider uppercase inline-flex shadow-md">Legislación++</span>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight mt-2" id="commissions-index-title">Comisiones</h1>
      </div>
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-5 border-t border-slate-800/80">
        {cifras.map((x) => (
          <div key={x.t} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 sm:p-4">
            <span className="text-[10px] uppercase text-slate-400 font-bold block">{x.t}</span>
            <span className={`text-xl sm:text-2xl font-black block mt-0.5 ${x.k}`}>{x.v}</span>
            <span className="text-[11px] text-slate-400 block">{x.d}</span>
          </div>
        ))}
      </div>
    </header>
  );
}

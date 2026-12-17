import React, { useEffect, useState } from "react";
import { citacionesVigentes } from "../utils/citaciones";
import { Globe, TrendingUp, Scale, AlertTriangle, Bell, Radio } from "lucide-react";
import CitacionesCamaraWidget from "../components/CitacionesSemanaWidget";
import MisProyectos from "../components/MisProyectos";

interface EscritorioHubViewProps {
  setView: (view: string) => void;
  setSelectedProyectoId?: (id: string) => void;
  setSelectedComisionId?: (id: string) => void;
  followedProys?: string[];
  followedComs?: string[];
  toggleFollowCom?: (comName: string) => void;
}

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const fechaLarga = (d: Date) => `${DIAS[d.getDay()][0].toUpperCase()}${DIAS[d.getDay()].slice(1)} ${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
const esHoy = (f: string) => {
  const d = new Date(); const dd = String(d.getDate()).padStart(2, "0"), mm = String(d.getMonth() + 1).padStart(2, "0");
  return f === `${dd}/${mm}/${d.getFullYear()}` || new RegExp(`\\b0?${d.getDate()} DE ${MESES[d.getMonth()].toUpperCase()} DE ${d.getFullYear()}`).test(String(f).toUpperCase());
};

/** Inicio: el día en el Congreso (sesiones de hoy, destacadas), proyectos seguidos y alertas, con cifras reales. */
export default function EscritorioHubView({ setView, setSelectedProyectoId, setSelectedComisionId, followedProys = [], followedComs = [], toggleFollowCom }: EscritorioHubViewProps) {
  const [cifras, setCifras] = useState<{ hoyC: number; hoyS: number; semana: number; suspHoy?: number; camaraLeida?: string; senadoLeida?: string } | null>(null);
  const [fichas, setFichas] = useState<number | null>(null);
  const [alertas, setAlertas] = useState<any[] | null>(null);

  useEffect(() => {
    fetch("/api/comisiones/citaciones").then((r) => r.json()).then((d) => {
      const cam: any[] = d?.camara?.todas || d?.camara?.citaciones || [], sen: any[] = d?.senado?.citaciones || [];
      const hoyCam = cam.filter((c) => esHoy(c.fecha)), enPie = citacionesVigentes(hoyCam).length;
      setCifras({ hoyC: enPie, suspHoy: hoyCam.length - enPie, hoyS: sen.filter((c) => esHoy(c.fecha)).length, semana: cam.length + sen.length, camaraLeida: d?.fuentes?.camara?.actualizado, senadoLeida: d?.fuentes?.senado?.actualizado });
    }).catch(() => setCifras({ hoyC: 0, hoyS: 0, semana: 0 }));
    fetch("/api/proyectos/urgencias?boletines=").then((r) => r.json()).then((d) => setFichas(Number(d?.conFicha) || 0)).catch(() => setFichas(null));
    if (followedProys.length) fetch(`/api/alertas?boletines=${encodeURIComponent(followedProys.join(","))}`).then((r) => r.json()).then((a) => setAlertas(Array.isArray(a) ? a : [])).catch(() => setAlertas([]));
    else setAlertas([]);
  }, [followedProys.join(",")]);

  const dias = (iso?: string) => (iso ? (Date.now() - Date.parse(iso)) / 86400000 : Infinity);
  const camaraAtrasada = cifras && dias(cifras.camaraLeida) > 2;
  const fechaCorta = (iso?: string) => (iso ? new Date(iso).toLocaleString("es-CL", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }) : "nunca");

  return (
    <div className="max-w-[1280px] mx-auto w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-5" id="hub-suite-root">
      <header className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-5 sm:p-8 overflow-hidden shadow-2xl border border-slate-800">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="px-3 py-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white rounded-full text-[11px] font-black tracking-wider uppercase inline-flex items-center gap-1.5 shadow-md">Escritorio++</span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mt-2">Hoy en el <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">Congreso</span></h1>
            <p className="text-sm text-slate-300">{fechaLarga(new Date())}</p>
          </div>
        </div>
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mt-5 pt-5 border-t border-slate-800/80">
          {[
            { t: "Sesiones hoy", v: cifras ? cifras.hoyC + cifras.hoyS : "…", d: cifras ? `${cifras.hoyC} Cámara · ${cifras.hoyS} Senado${cifras.suspHoy ? ` · ${cifras.suspHoy} suspendida${cifras.suspHoy > 1 ? "s" : ""}` : ""}` : "cargando", c: "text-white" },
            { t: "Citaciones publicadas", v: cifras ? cifras.semana : "…", d: "semana en curso y próxima", c: "text-blue-400" },
            { t: "Proyectos que sigues", v: followedProys.length, d: alertas === null ? "…" : alertas.length ? `${alertas.length} alerta(s)` : "sin alertas nuevas", c: "text-emerald-400" },
            { t: "Fichas oficiales", v: fichas ?? "…", d: "con tramitación del Senado", c: "text-amber-400" },
          ].map((x) => (
            <div key={x.t} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 sm:p-4">
              <span className="text-[10px] uppercase text-slate-400 font-bold block">{x.t}</span>
              <span className={`text-xl sm:text-2xl font-black block mt-0.5 ${x.c}`}>{x.v}</span>
              <span className="text-[11px] text-slate-400 block">{x.d}</span>
            </div>
          ))}
        </div>
        {camaraAtrasada && (
          <p className="relative z-10 mt-4 text-sm bg-amber-400/10 border border-amber-400/40 text-amber-200 rounded-xl px-3 py-2 flex gap-2"><AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Las citaciones de la Cámara se leyeron por última vez el <b>{fechaCorta(cifras!.camaraLeida)}</b>: puede haber cambios no reflejados. Se actualizan al abrir camara.cl con la extensión activa.</span></p>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-5 items-start">
        <div id="hub-citaciones-widget-section">
          <CitacionesCamaraWidget setView={setView} setSelectedComisionId={setSelectedComisionId} setSelectedProyectoId={setSelectedProyectoId} followedComs={followedComs} followedProys={followedProys} toggleFollowCom={toggleFollowCom} />
        </div>
        <aside className="space-y-5">
          {followedProys.length ? <MisProyectos onAbrir={(id) => { setSelectedProyectoId?.(id); setView("proyecto-detail"); }} /> : (
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
              <h2 className="text-sm font-bold text-slate-800 mb-2">Mis proyectos</h2>
              <p className="text-[13px] text-slate-600 bg-slate-50 rounded-xl p-3">Aún no sigues proyectos. Abre un proyecto y pulsa <b>Seguir</b>: aquí verás dónde está, su última sesión y sus alertas.</p>
            </section>
          )}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
            <h2 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-1.5"><Bell className="w-4 h-4 text-blue-600" /> Alertas recientes</h2>
            {alertas === null ? <p className="text-xs text-slate-500">Cargando…</p> : alertas.length === 0 ? (
              <p className="text-[13px] text-slate-600 bg-slate-50 rounded-xl p-3">{followedProys.length ? "Sin alertas nuevas para los proyectos que sigues." : "Las alertas salen de los proyectos que sigues."}</p>
            ) : (
              <ul className="divide-y divide-slate-100">{alertas.slice(0, 5).map((a: any) => (
                <li key={a.id} className="py-2 text-[13px]"><button onClick={() => { setSelectedProyectoId?.(a.boletinId); setView("proyecto-detail"); }} className="text-left cursor-pointer hover:underline"><b>{a.titulo}</b></button><p className="text-xs text-slate-500">{a.tiempo || a.fecha}</p></li>
              ))}</ul>
            )}
            {alertas && alertas.length > 5 && <button onClick={() => setView("alertas")} className="mt-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer">Ver todas ({alertas.length}) ›</button>}
          </section>
          <button onClick={() => setView("sala")} className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-4 text-left hover:bg-slate-50 cursor-pointer flex items-center gap-2"><Radio className="w-4 h-4 text-red-600" /><span className="text-sm font-bold text-slate-800">Sala en vivo</span><span className="text-xs text-slate-500">sesiones y votaciones</span></button>
        </aside>
      </div>

      <nav className="grid grid-cols-1 sm:grid-cols-3 gap-3" aria-label="Módulos">
        <button onClick={() => setView("dashboard")} className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"><p className="font-bold text-[#0b3a6e] flex items-center gap-1.5"><Scale className="w-4 h-4" /> Legislación++</p><p className="text-xs text-slate-500">Proyectos, comisiones y Sala</p></button>
        <button onClick={() => setView("legislacion-comparada")} className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"><p className="font-bold text-[#0b3a6e] flex items-center gap-1.5"><Globe className="w-4 h-4" /> Derecho Comparado++</p><p className="text-xs text-slate-500">Regulación en otros países</p></button>
        <button onClick={() => setView("static")} className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"><p className="font-bold text-[#0b3a6e] flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> Statistics++</p><p className="text-xs text-slate-500">Series y datos territoriales</p></button>
      </nav>
    </div>
  );
}

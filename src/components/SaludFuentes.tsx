import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertTriangle, XCircle, Activity } from "lucide-react";

interface Fuente { fuente: string; estado: "ok" | "atrasada" | "falla"; ultima: string | null; detalle: string; accion?: string }

/** Estado de cada fuente de datos. Con `soloProblemas` muestra solo un aviso compacto si alguna falla o está atrasada. */
export default function SaludFuentes({ soloProblemas = false }: { soloProblemas?: boolean }) {
  const [f, setF] = useState<Fuente[] | null>(null);
  useEffect(() => { fetch("/api/salud-fuentes").then((r) => r.json()).then((d) => setF(d.fuentes || [])).catch(() => setF([])); }, []);
  if (!f) return null;
  const problemas = f.filter((x) => x.estado !== "ok");
  if (soloProblemas) {
    if (!problemas.length) return null;
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[13px] text-amber-900">
        <p className="font-bold flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> {problemas.length === 1 ? "Una fuente de datos" : `${problemas.length} fuentes de datos`} con problemas: las alertas pueden estar incompletas.{problemas.some((p) => p.accion) ? "" : " Administración ve aquí cómo resolverlo."}</p>
        <ul className="mt-1 space-y-0.5">{problemas.map((p) => <li key={p.fuente}><b>{p.fuente}:</b> {p.detalle}{p.accion ? ` — ${p.accion}` : ""}</li>)}</ul>
      </div>
    );
  }
  const Icono = ({ e }: { e: Fuente["estado"] }) => e === "ok" ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : e === "atrasada" ? <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" /> : <XCircle className="w-4 h-4 text-red-600 shrink-0" />;
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5">
      <h2 className="text-base font-black text-slate-900 flex items-center gap-2"><Activity className="w-5 h-5 text-blue-600" /> Estado de las fuentes</h2>
      <p className="text-[11px] text-slate-500 mb-3">Cuándo llegó por última vez cada dato. Si una fuente se atrasa, administración ve aquí qué hacer.</p>
      <ul className="divide-y divide-slate-100">{f.map((x) => (
        <li key={x.fuente} className="py-2 flex gap-2 text-[13px]"><Icono e={x.estado} /><div><p className="font-semibold text-slate-800">{x.fuente}</p><p className="text-slate-600">{x.detalle}</p>{x.accion && <p className="text-amber-800">{x.accion}</p>}</div></li>
      ))}</ul>
    </section>
  );
}

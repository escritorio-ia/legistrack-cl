import React, { useEffect, useState } from "react";
import { Star, Loader2, Zap } from "lucide-react";

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const fmt = (iso?: string | null) => { if (!iso) return "—"; const [y, m, d] = iso.split("-").map(Number); return y && m && d ? `${d} ${MESES[m - 1]} ${y}` : iso; };
const informado = (t?: string | null) => !!t && !/^\s*(no informad|sin informaci)/i.test(t);
const clave = (id: string) => { const m = String(id).replace(/\./g, "").match(/(\d{3,6})-(\d{1,2})/); return m ? `${m[1]}-${m[2].padStart(2, "0")}` : id; };

interface Fila { id: string; titulo: string; etapa: string; subetapa?: string; urgencia: string; ultima?: string | null }

/** Proyectos que sigue el usuario: dónde están, urgencia y última sesión en comisión (datos oficiales). */
export default function MisProyectos({ onAbrir }: { onAbrir: (id: string) => void }) {
  const [seguidos] = useState<string[]>(() => { try { const v = JSON.parse(localStorage.getItem("followedProys") || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } });
  const [filas, setFilas] = useState<Fila[] | null>(null);

  useEffect(() => {
    if (!seguidos.length) return;
    let vigente = true;
    const lista = seguidos.slice(0, 30);
    Promise.all([
      Promise.all(lista.map((b) => fetch(`/api/proyecto/${encodeURIComponent(b)}`).then((r) => r.json()).catch(() => null))),
      fetch(`/api/proyectos/actividad?boletines=${encodeURIComponent(lista.join(","))}`).then((r) => r.json()).catch(() => ({})),
    ]).then(([proys, act]) => {
      if (!vigente) return;
      const out: Fila[] = lista.map((b, i) => {
        const p: any = proys[i] || {};
        return { id: p.id || b, titulo: /^Bolet[ií]n N°/i.test(p.titulo || "") ? "Título no informado" : p.titulo || "Título no informado", etapa: p.etapa || "No informado", subetapa: p.subetapa, urgencia: p.urgencia || "No informada", ultima: (act as any)[clave(p.id || b)] || null };
      });
      out.sort((a, b) => String(b.ultima || "").localeCompare(String(a.ultima || "")));
      setFilas(out);
    });
    return () => { vigente = false; };
  }, [seguidos]);

  if (!seguidos.length) return null;
  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4" id="mis-proyectos">
      <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 mb-2"><Star className="w-4 h-4 fill-amber-400 text-amber-500" /> Mis proyectos ({seguidos.length})</h2>
      {!filas ? <p className="text-xs text-slate-500 flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Cargando…</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead><tr className="text-left text-xs text-slate-500 border-b border-slate-200"><th className="py-1.5 pr-3 font-semibold">Proyecto</th><th className="py-1.5 pr-3 font-semibold">Dónde está</th><th className="py-1.5 pr-3 font-semibold whitespace-nowrap">Última sesión</th></tr></thead>
            <tbody>{filas.map((f) => (
              <tr key={f.id} onClick={() => onAbrir(f.id)} className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer align-top">
                <td className="py-2 pr-3"><span className="font-mono text-xs font-bold text-slate-500">{f.id}</span>{informado(f.urgencia) && !/sin urgencia/i.test(f.urgencia) && <span className="ml-1.5 text-[11px] font-bold text-amber-700 inline-flex items-center gap-0.5"><Zap className="w-3 h-3 fill-amber-400 text-amber-500" />{f.urgencia}</span>}<p className="line-clamp-2 text-slate-800">{f.titulo}</p></td>
                <td className="py-2 pr-3 text-slate-700">{informado(f.subetapa) ? f.subetapa : informado(f.etapa) ? f.etapa : <span className="text-slate-400">No informado</span>}</td>
                <td className="py-2 pr-3 whitespace-nowrap text-slate-600">{fmt(f.ultima)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

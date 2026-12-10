import React, { useEffect, useRef, useState } from "react";
import { FolderOpen, Loader2, Play, Square, CheckCircle2, AlertTriangle, XCircle, Clock } from "lucide-react";

interface Doc { id: string; titulo: string; carpeta: string; estado?: string; detalle?: string; comision?: string; fecha?: string }
const ETIQUETA: Record<string, string> = { listo: "Informe listo", sin_sesion: "Sin sesión en el registro", error: "Error", formato: "Formato distinto" };

/** Transcripciones externas (Google Drive): lista, estado y redacción de informes con OpenAI, de a una. */
export default function TranscripcionesDrive() {
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [error, setError] = useState("");
  const [corriendo, setCorriendo] = useState(false);
  const [actual, setActual] = useState("");
  const parar = useRef(false);

  const leer = () => fetch("/api/transcripcion/externa/estado").then((r) => r.json()).then((d) => { setDocs(d.docs || []); setError(d.error || ""); }).catch((e) => setError(String(e)));
  useEffect(() => { leer(); }, []);

  const procesar = async () => {
    setCorriendo(true); parar.current = false;
    while (!parar.current) {
      setActual("Leyendo el siguiente documento y redactando el informe con OpenAI (1 a 3 minutos)…");
      const r = await fetch("/api/transcripcion/externa/procesar", { method: "POST" }).then((x) => x.json()).catch((e) => ({ error: String(e) }));
      if (r.error) { setError(r.error); break; }
      await leer();
      if (!r.hecho || !r.quedan) break;
    }
    setActual(""); setCorriendo(false);
  };

  const n = (e: string) => (docs || []).filter((d) => (d.estado || "pendiente") === e).length;
  const Icono = ({ e }: { e?: string }) => e === "listo" ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : e === "error" ? <XCircle className="w-4 h-4 text-red-600 shrink-0" /> : e ? <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" /> : <Clock className="w-4 h-4 text-slate-400 shrink-0" />;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2"><FolderOpen className="w-5 h-5 text-blue-600" /> Transcripciones de Drive</h2>
          <p className="text-[11px] text-slate-500">Se asocian a la sesión del registro oficial y el informe se redacta con OpenAI. Quedan marcadas como "transcripción externa (no revisada)".</p>
        </div>
        {corriendo
          ? <button onClick={() => { parar.current = true; }} className="text-xs font-bold border border-slate-300 rounded-lg px-3 py-1.5 flex items-center gap-1.5 cursor-pointer"><Square className="w-3.5 h-3.5" /> Detener después de la actual</button>
          : <button onClick={procesar} disabled={!docs || n("pendiente") === 0} className="text-xs font-bold bg-[#0b3a6e] text-white rounded-lg px-3 py-1.5 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"><Play className="w-3.5 h-3.5" /> Redactar informes pendientes ({docs ? n("pendiente") : "…"})</button>}
      </div>
      {actual && <p className="text-xs text-blue-800 bg-blue-50 rounded-lg px-3 py-2 mt-3 flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 animate-spin" /> {actual} Deje esta pestaña abierta.</p>}
      {error && <p className="text-xs text-red-700 mt-2">{error}</p>}
      {!docs ? <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Leyendo la carpeta…</p> : (
        <>
          <p className="text-xs text-slate-600 mt-3">{docs.length} documentos · {n("listo")} con informe · {n("pendiente")} pendientes{n("sin_sesion") ? ` · ${n("sin_sesion")} sin sesión en el registro` : ""}{n("error") ? ` · ${n("error")} con error` : ""}{n("formato") ? ` · ${n("formato")} con otro formato` : ""}</p>
          <ul className="mt-2 divide-y divide-slate-100 max-h-80 overflow-y-auto">{docs.map((d) => (
            <li key={d.id} className="py-1.5 flex gap-2 text-[13px]"><Icono e={d.estado} /><div><a href={`https://docs.google.com/document/d/${d.id}`} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">{d.titulo}</a>
              <p className="text-[11px] text-slate-500">{d.estado ? ETIQUETA[d.estado] || d.estado : "Pendiente"}{d.detalle ? ` · ${d.detalle}` : ""}</p></div></li>
          ))}</ul>
        </>
      )}
    </section>
  );
}

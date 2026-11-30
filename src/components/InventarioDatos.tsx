import React, { useEffect, useState } from "react";
import { Database, RefreshCw, Loader2, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

const n = (x: any) => (x === null || x === undefined ? "—" : Number(x).toLocaleString("es-CL"));
const cuando = (iso?: string | null) => iso ? new Date(iso).toLocaleString("es-CL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "nunca";
const fechaCorta = (iso?: string | null) => iso ? new Date(`${iso}T12:00:00`).toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "2-digit" }) : "—";
const ESTADOS: Record<string, string> = { informe_listo: "con informe", transcrita: "transcritas", informe_pendiente: "informe pendiente", transcribiendo: "en cola", buscando_video: "buscando video", sin_video: "sin video", error: "con error" };

/** Inventario de los datos cargados en la base: totales, estado de cada fuente y detalle por comisión. */
export default function InventarioDatos() {
  const [d, setD] = useState<any>(null);
  const [cargando, setCargando] = useState(false);
  const [filtro, setFiltro] = useState<"todas" | "Cámara" | "Senado">("todas");
  const leer = async (forzar = false) => {
    setCargando(true);
    try { setD(await fetch(`/api/inventario${forzar ? "?forzar=1" : ""}`).then((r) => r.json())); } catch { setD({ error: "sin conexión" }); }
    setCargando(false);
  };
  useEffect(() => { leer(); }, []);

  const Tarjeta = ({ titulo, valor, detalle, estado }: { titulo: string; valor: any; detalle?: string; estado: "ok" | "aviso" | "falla" }) => (
    <div className="bg-white border border-slate-200 rounded-xl p-3">
      <p className="text-[10.5px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
        {estado === "ok" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : estado === "aviso" ? <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> : <XCircle className="w-3.5 h-3.5 text-red-600" />}
        {titulo}
      </p>
      <p className="text-xl font-black text-slate-900 mt-0.5 tabular-nums">{valor}</p>
      {detalle && <p className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">{detalle}</p>}
    </div>
  );

  if (!d) return <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Contando los datos cargados…</div>;
  if (d.error) return <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-500">Inventario no disponible: {d.error}</div>;
  const t = d.totales || {};
  const tr = d.transcripcion || {};
  const e = tr.estados || {};
  const od = d.opendataCamara;
  const filas = (d.porComision || []).filter((f: any) => filtro === "todas" || f.camara === filtro);

  return (
    <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2"><Database className="w-5 h-5 text-blue-600" /> Datos cargados</h2>
          <p className="text-[11px] text-slate-500">Conteo directo en la base de datos · actualizado {cuando(d.generado)}</p>
        </div>
        <button onClick={() => leer(true)} disabled={cargando} className="text-xs font-bold bg-white border border-slate-300 hover:bg-slate-100 rounded-lg px-3 py-1.5 flex items-center gap-1.5 cursor-pointer disabled:opacity-50">
          {cargando ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />} Actualizar
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Tarjeta titulo="Registro de sesiones" valor={n(t.registro)} detalle={`${n(t.registroCamara)} Cámara · ${n(t.registroSenado)} Senado`} estado="ok" />
        <Tarjeta titulo="Senado: sesiones con detalle" valor={n(t.senadoDetalle)} detalle="puntos, acuerdos y presentaciones" estado={t.senadoDetalle ? "ok" : "falla"} />
        <Tarjeta titulo="Senado: presentaciones" valor={n(t.presentaciones)} detalle={`${n(t.presPendientes)} en cola para extraer texto`} estado={t.presPendientes ? "aviso" : "ok"} />
        <Tarjeta titulo="Sala: sesiones" valor={n(t.sala)} estado={t.sala ? "ok" : "falla"} />
        <Tarjeta titulo="Cámara: actas de sesión" valor={n(t.camaraActas)} detalle={`${n(t.camaraActasConTexto)} con texto del acta · última ${cuando(d.ultimas?.actaCamara)}`} estado={t.camaraActas ? "aviso" : "falla"} />
        <Tarjeta titulo="Cámara: documentos" valor={n(t.camaraDocumentos)} detalle={`${n(t.camaraDocumentosConTexto)} con texto · último ${cuando(d.ultimas?.documentoCamara)}`} estado={t.camaraDocumentos ? "aviso" : "falla"} />
        <Tarjeta titulo="Cámara: asistencia (datos abiertos)" valor={n(t.camaraConAsistenciaOficial)} detalle={od ? (od.sesiones ? `última sincronización ${cuando(d.ultimas?.opendataCamara)}` : `falla al sincronizar${od.ultimoError ? ` (${od.ultimoError})` : ""}`) : "aún no se sincroniza"} estado={t.camaraConAsistenciaOficial ? "ok" : "falla"} />
        <Tarjeta titulo="Historiales de proyecto" valor={n(t.historiales)} estado="ok" />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-700">
        <p className="font-bold">Transcripción de sesiones: {tr.activa ? "en marcha" : "detenida"}{tr.pausaHasta && Date.parse(tr.pausaHasta) > Date.now() ? ` · en pausa hasta ${cuando(tr.pausaHasta)} (Gemini sin saldo)` : ""}</p>
        <p className="mt-1">{Object.keys(ESTADOS).filter((k) => e[k]).map((k) => `${n(e[k])} ${ESTADOS[k]}`).join(" · ") || "Sin sesiones en la cola."}</p>
        {tr.ultimoPaso && <p className="text-[10.5px] text-slate-500 mt-1">Último paso ({cuando(tr.ultimoPaso.fecha)}): {tr.ultimoPaso.sesion ? `${tr.ultimoPaso.sesion} · ` : ""}{tr.ultimoPaso.detalle}</p>}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-slate-200">
          <p className="text-xs font-bold text-slate-800">Por comisión ({filas.length})</p>
          <div className="flex gap-1 text-[11px]">
            {(["todas", "Cámara", "Senado"] as const).map((k) => (
              <button key={k} onClick={() => setFiltro(k)} className={`px-2 py-0.5 rounded-md border cursor-pointer ${filtro === k ? "bg-blue-600 text-white border-blue-600" : "bg-white border-slate-300 text-slate-600"}`}>{k === "todas" ? "Todas" : k}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead className="bg-slate-50 text-slate-500 text-left">
              <tr>
                <th className="px-3 py-1.5 font-bold">Comisión</th>
                <th className="px-2 py-1.5 font-bold text-right">Actas</th>
                <th className="px-2 py-1.5 font-bold text-right">Con cuenta</th>
                <th className="px-2 py-1.5 font-bold text-right">Documentos</th>
                <th className="px-2 py-1.5 font-bold text-right">Transcritas</th>
                <th className="px-2 py-1.5 font-bold text-right">Con informe</th>
                <th className="px-2 py-1.5 font-bold text-right">En cola</th>
                <th className="px-2 py-1.5 font-bold text-right">Sin video</th>
                <th className="px-3 py-1.5 font-bold">Período</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((f: any) => (
                <tr key={`${f.camara}${f.comision}`} className="border-t border-slate-100">
                  <td className="px-3 py-1.5"><span className="text-slate-400">{f.camara === "Cámara" ? "CD" : "SEN"}</span> {f.comision.replace(/^Comisi[oó]n (de |del )?/i, "")}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{f.conActa || "—"}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{f.conCuenta || "—"}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{f.documentos || "—"}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{f.transcritas || "—"}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{f.conInforme || "—"}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{f.enCola || "—"}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums">{f.sinVideo || "—"}</td>
                  <td className="px-3 py-1.5 text-slate-500 whitespace-nowrap">{f.desde ? `${fechaCorta(f.desde)} – ${fechaCorta(f.hasta)}` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[10px] text-slate-500 px-3 py-2 border-t border-slate-100">Actas y documentos: solo Cámara (los envía la extensión). Las sesiones del Senado con detalle se cuentan arriba en total.</p>
      </div>
    </section>
  );
}

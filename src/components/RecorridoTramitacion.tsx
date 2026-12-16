import React, { useEffect, useMemo, useState } from "react";
import { construirRecorrido, duracionLarga, fechaCorta } from "../utils/recorridoTramitacion";

const DIA = 86400000;
const hm = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`);
const COLOR: Record<string, string> = { listo: "#1f5fbf", rechazo: "#b02a3a", en_curso: "#d08a00" };

/** Pestaña Tramitación: lecturas clave, horas efectivas, pista de tiempo a escala y detalle por trámite. */
export default function RecorridoTramitacion({ proyecto, votacionesCamara = [] }: { proyecto: any; votacionesCamara?: any[] }) {
  const [hist, setHist] = useState<any>(null);
  useEffect(() => {
    let vigente = true;
    setHist(null);
    fetch(`/api/proyecto/${encodeURIComponent(proyecto.id)}/historial?rapido=1`).then((r) => r.json()).then((h) => { if (vigente) setHist(h); }).catch(() => { if (vigente) setHist({}); });
    return () => { vigente = false; };
  }, [proyecto.id]);

  const comisiones: any[] = hist?.comisiones || [];
  const sesiones: string[] = comisiones.flatMap((c) => (c.sesiones || []).map((s: any) => s.fecha));
  const r = useMemo(() => construirRecorrido(proyecto, sesiones, votacionesCamara), [proyecto, sesiones.join(","), votacionesCamara]);
  if (!r) return <p className="text-sm text-slate-500 bg-white border border-slate-200 rounded-2xl p-5">No informado: la ficha oficial de tramitación de este proyecto aún no está cargada.</p>;

  const span = Math.max(DIA, r.fin - r.inicio);
  const pos = (t: number) => `${(((t - r.inicio) / span) * 100).toFixed(2)}%`;
  const ancho = (a: number, b: number) => `${Math.max(0.5, ((b - a) / span) * 100).toFixed(2)}%`;
  const mayorTramo = r.tramos.slice().sort((a, b) => b.dias - a.dias)[0];
  const mayorSilencio = r.silencios.slice().sort((a, b) => b.dias - a.dias)[0];
  const rechazo = r.tramos.find((t) => t.estado === "rechazo");

  // Horas efectivas: minutos medidos en las transcripciones (por comisión, sin otros puntos de la tabla).
  const medidas = comisiones.reduce((s, c) => s + (c.estadistica?.minutosDiscusion || 0), 0);
  const conInforme = comisiones.reduce((s, c) => s + (c.estadistica?.sesionesConInforme || 0), 0);
  const citadas = comisiones.reduce((s, c) => s + Math.max(c.estadistica?.sesionesCitadas || 0, c.estadistica?.sesionesConInforme || 0), 0);
  const porSesion: { fecha: string; minutos: number }[] = comisiones.flatMap((c) => c.estadistica?.minutosPorSesion || []).sort((a: any, b: any) => a.fecha.localeCompare(b.fecha));
  const maxMin = Math.max(1, ...porSesion.map((x) => x.minutos));

  const lecturas: [string, string, string][] = [
    ["Tiempo total", duracionLarga(r.diasTotal), `${r.diasTotal.toLocaleString("es-CL")} días ${r.enCurso ? "desde el ingreso" : "hasta el último trámite"}${mayorTramo && r.diasTotal ? `; ${Math.round((mayorTramo.dias / r.diasTotal) * 100)} % en ${mayorTramo.nombre.toLowerCase()}` : ""}.`],
    mayorSilencio ? ["Mayor tramo sin movimiento", duracionLarga(mayorSilencio.dias), `Del ${fechaCorta(mayorSilencio.desde)} al ${fechaCorta(mayorSilencio.hasta)}${mayorSilencio.donde ? ` ${mayorSilencio.donde}` : ""}, sin hitos ni sesiones registrados.`]
      : ["Mayor tramo sin movimiento", "No hay", "Ningún período de más de 4 meses sin hitos ni sesiones registrados."],
    rechazo ? ["Punto de quiebre", rechazo.nombre, "Hubo un rechazo en este trámite; ver los hitos."]
      : r.mensajesUrgencia ? ["Urgencias", `${r.mensajesUrgencia} mensaje${r.mensajesUrgencia > 1 ? "s" : ""}`, r.urgenciaActual ? `Vigente: ${r.urgenciaActual}. Primera el ${fechaCorta(r.urgencias[0]?.desde ?? r.inicio)}.` : "Sin urgencia vigente."]
      : ["Urgencias", "Ninguna", "La ficha no registra mensajes de urgencia."],
  ];
  const años: number[] = []; for (let y = new Date(r.inicio).getUTCFullYear() + 1; y <= new Date(r.fin).getUTCFullYear(); y++) años.push(y);
  const etiquetaEstado = { listo: ["Listo", "bg-emerald-50 text-emerald-800"], rechazo: ["Rechazo", "bg-rose-50 text-rose-800"], en_curso: ["En curso", "bg-amber-50 text-amber-800"] } as const;

  return (
    <div className="space-y-4" id="recorrido-tramitacion">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {lecturas.map(([k, v, d]) => (
          <div key={k} className="bg-white border border-slate-200 rounded-2xl p-4"><p className="text-xs font-semibold text-slate-500">{k}</p><p className="text-xl font-bold text-slate-900 leading-tight mt-0.5">{v}</p><p className="text-[13px] text-slate-600 mt-1">{d}</p></div>
        ))}
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-4">
        <h3 className="text-sm font-bold text-slate-900">Horas efectivas de debate</h3>
        {hist === null ? <p className="text-xs text-slate-500 mt-1">Cargando…</p> : !conInforme ? (
          <p className="text-[13px] text-slate-600 mt-1">{citadas ? `Ninguna de sus ${citadas} sesiones citadas está transcrita: las horas efectivas aún no se pueden medir.` : "Sin sesiones transcritas: las horas efectivas aún no se pueden medir."}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <div><p className="text-xs text-slate-500">Medidas en video</p><p className="text-2xl font-bold">{hm(medidas)}</p><p className="text-xs text-slate-500">promedio {hm(Math.round(medidas / conInforme))} por sesión</p></div>
              <div><p className="text-xs text-slate-500">Cobertura</p><p className="text-2xl font-bold">{conInforme} de {Math.max(citadas, conInforme)} sesiones</p><div className="h-2 rounded bg-slate-200 overflow-hidden mt-1"><div className="h-full bg-emerald-600" style={{ width: `${Math.round((conInforme / Math.max(citadas, conInforme)) * 100)}%` }} /></div></div>
            </div>
            {porSesion.length > 0 && (
              <div className="flex items-end gap-2 h-24 mt-3" aria-label="Minutos por sesión transcrita">
                {porSesion.map((x) => (
                  <div key={x.fecha} className="flex-1 flex flex-col items-center justify-end h-full text-[11px] text-slate-500" title={`${fechaCorta(Date.parse(x.fecha))}: ${x.minutos} min`}>
                    <span className="font-bold text-slate-800 text-xs">{x.minutos}′</span>
                    <span className="block w-full max-w-[44px] bg-blue-700 rounded-t" style={{ height: `${Math.round((x.minutos / maxMin) * 60)}px` }} />
                    {x.fecha.slice(8, 10)}-{x.fecha.slice(5, 7)}
                  </div>
                ))}
              </div>
            )}
            <p className="text-xs text-slate-500 mt-2">Minutos en que se discutió este proyecto, medidos en el video desde la primera hasta la última intervención sobre él. Las sesiones sin transcribir no se cuentan: el total real es mayor.</p>
          </>
        )}
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl p-4">
        {[
          { l: "Trámites", body: <>{r.tramos.map((t) => <span key={t.nombre + t.desde} className="absolute top-0 bottom-0 flex items-center pl-1.5 text-[11px] font-bold text-white overflow-hidden whitespace-nowrap border-r-2 border-white" style={{ left: pos(t.desde), width: ancho(t.desde, t.hasta), background: COLOR[t.estado] }} title={`${t.nombre}: ${t.dias} días`}>{t.nombre.replace(/ constitucional.*$/i, "")}</span>)}</> },
          { l: "Actividad", body: <>
            {r.silencios.map((s) => <span key={s.desde} className="absolute top-0 bottom-0" style={{ left: pos(s.desde), width: ancho(s.desde, s.hasta), background: "repeating-linear-gradient(135deg,#c9d0d8 0 5px,transparent 5px 10px)" }} title={`Sin movimiento registrado: ${fechaCorta(s.desde)} a ${fechaCorta(s.hasta)}`} />)}
            {r.hitos.filter((h) => !/urgencia/i.test(h.texto)).map((h, k) => <span key={k} className="absolute top-1/2 w-2.5 h-2.5 -mt-[5px] -ml-[5px] rounded-full bg-blue-700 border border-white" style={{ left: pos(h.t) }} title={`${fechaCorta(h.t)} · ${h.texto}`} />)}
            {r.sesiones.map((t, k) => <span key={`s${k}`} className="absolute top-1/2 w-2.5 h-2.5 -mt-[5px] -ml-[5px] rounded-full bg-emerald-600 border border-white" style={{ left: pos(t) }} title={`Sesión de comisión ${fechaCorta(t)}`} />)}
          </> },
          ...(r.urgencias.length ? [{ l: "Urgencia", body: <>{r.urgencias.map((u) => <span key={u.desde} className="absolute top-1.5 bottom-1.5 rounded bg-amber-500/80" style={{ left: pos(u.desde), width: ancho(u.desde, u.hasta) }} title={`Con urgencia: ${fechaCorta(u.desde)} a ${fechaCorta(u.hasta)}`} />)}</> }] : []),
        ].map((f) => (
          <div key={f.l} className="grid grid-cols-[72px_minmax(0,1fr)] sm:grid-cols-[92px_minmax(0,1fr)] gap-2 items-center mt-1.5">
            <span className="text-xs font-semibold text-slate-500 text-right">{f.l}</span>
            <div className="relative h-6 rounded-md bg-slate-100 overflow-hidden">{f.body}</div>
          </div>
        ))}
        <div className="flex justify-between text-[11px] text-slate-500 mt-1 ml-[80px] sm:ml-[100px]"><span>{fechaCorta(r.inicio)}</span>{años.map((y) => <span key={y}>{y}</span>)}<span>{r.enCurso ? "hoy" : fechaCorta(r.fin)}</span></div>
        <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 mt-2">
          <span><i className="inline-block w-2.5 h-2.5 rounded-full bg-blue-700 mr-1 align-[-1px]" />Hito oficial</span>
          {r.sesiones.length > 0 && <span><i className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600 mr-1 align-[-1px]" />Sesión de comisión</span>}
          {r.silencios.length > 0 && <span><i className="inline-block w-3 h-2.5 mr-1 align-[-1px]" style={{ background: "repeating-linear-gradient(135deg,#c9d0d8 0 3px,transparent 3px 6px)" }} />Sin movimiento registrado</span>}
          {r.urgencias.length > 0 && <span><i className="inline-block w-3 h-2.5 rounded-sm bg-amber-500 mr-1 align-[-1px]" />Con urgencia</span>}
        </div>

        <div className="mt-4 border-t border-slate-200">
          {r.tramos.map((t) => (
            <div key={t.nombre + t.desde} className="grid grid-cols-[minmax(0,1fr)_90px] sm:grid-cols-[minmax(0,1.1fr)_90px_minmax(0,1.6fr)] gap-x-3 py-2.5 border-b border-slate-100 text-sm items-baseline">
              <span className="font-bold"><span className={`text-[11px] font-bold rounded px-1.5 py-0.5 mr-1.5 ${etiquetaEstado[t.estado][1]}`}>{etiquetaEstado[t.estado][0]}</span>{t.nombre}<span className="block text-xs font-normal text-slate-500">{fechaCorta(t.desde)} → {t.estado === "en_curso" ? "hoy" : fechaCorta(t.hasta)}{t.comisiones.length ? ` · ${t.comisiones.join(", ")}` : ""}</span></span>
              <span className="font-bold text-right whitespace-nowrap">{t.dias.toLocaleString("es-CL")} días</span>
              <span className="col-span-2 sm:col-span-1 text-[13px] text-slate-600">{t.resultado}{t.voto ? <span className="block text-xs"><b className="text-emerald-700">{t.voto.si}</b> a favor · <b className="text-rose-700">{t.voto.no}</b> en contra · {t.voto.abst} abst.</span> : null}</span>
            </div>
          ))}
        </div>
        <details className="mt-3 text-sm"><summary className="cursor-pointer font-semibold text-blue-700">Hitos oficiales ({r.hitos.length})</summary>
          <ul className="mt-2">{r.hitos.slice().reverse().map((h, k) => <li key={k} className="grid grid-cols-[92px_minmax(0,1fr)] gap-2 py-1.5 border-t border-slate-100 text-[13px]"><span className="text-slate-500">{fechaCorta(h.t)}</span><span>{h.texto}</span></li>)}</ul>
        </details>
        <p className="text-xs text-slate-500 mt-3">Fuente: ficha oficial de tramitación del Senado{votacionesCamara.length ? ", votaciones de los datos abiertos de la Cámara" : ""}{r.sesiones.length ? " y registro oficial de sesiones de comisión" : ""}. "Sin movimiento" = sin hitos ni sesiones registrados en ese período.</p>
      </section>
    </div>
  );
}

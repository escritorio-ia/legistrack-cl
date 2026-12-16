import React, { useEffect, useState } from "react";
import { Users, Loader2, Copy, Check, UserPlus } from "lucide-react";

interface Usuario { correo: string; nombre: string; rol: "admin" | "analista"; activo: boolean; debeCambiar: boolean; ultimoIngreso?: string }

/** Administración de usuarios (solo para el rol administrador). La contraseña temporal se muestra una sola vez. */
export default function UsuariosPanel() {
  const [yo, setYo] = useState<{ usuario?: string; rol?: string } | null>(null);
  const [lista, setLista] = useState<Usuario[] | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ correo: "", nombre: "", rol: "analista" });
  const [enviando, setEnviando] = useState(false);
  const [temporal, setTemporal] = useState<{ correo: string; clave: string } | null>(null);
  const [copiado, setCopiado] = useState(false);

  const cargar = () => fetch("/api/usuarios").then((r) => r.json()).then((d) => { setLista(d.usuarios || []); if (d.error) setError(d.error); }).catch(() => setError("No se pudo leer la lista de usuarios."));
  useEffect(() => { fetch("/api/auth/estado").then((r) => r.json()).then((d) => { setYo(d); if (d?.rol === "admin") cargar(); }).catch(() => {}); }, []);
  if (!yo || yo.rol !== "admin") return null;

  const post = async (url: string, body: any) => {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) throw new Error(d.error || `Error ${r.status}`);
    return d;
  };
  const crear = async (e: React.FormEvent) => {
    e.preventDefault(); setEnviando(true); setError(""); setTemporal(null);
    try { const d = await post("/api/usuarios", form); setTemporal({ correo: d.usuario.correo, clave: d.claveTemporal }); setForm({ correo: "", nombre: "", rol: "analista" }); cargar(); }
    catch (err: any) { setError(err.message); } finally { setEnviando(false); }
  };
  const cambiar = async (u: Usuario, cambios: any) => {
    setError(""); setTemporal(null);
    try { const d = await post(`/api/usuarios/${encodeURIComponent(u.correo)}`, cambios); if (d.claveTemporal) setTemporal({ correo: u.correo, clave: d.claveTemporal }); cargar(); }
    catch (err: any) { setError(err.message); }
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-5" id="usuarios-panel">
      <h2 className="text-base font-black text-slate-900 flex items-center gap-2"><Users className="w-5 h-5 text-blue-600" /> Usuarios</h2>
      <p className="text-[11px] text-slate-500 mb-3">Cada persona ingresa con su correo. Al crear o restablecer una cuenta se genera una contraseña temporal, que se muestra una sola vez: entréguela a la persona por un canal seguro. En su primer ingreso deberá elegir una propia.</p>

      <form onSubmit={crear} className="flex flex-wrap gap-2 items-end bg-slate-50 border border-slate-200 rounded-xl p-3">
        <label className="text-xs font-semibold text-slate-700 flex flex-col gap-1 flex-1 min-w-[200px]">Correo
          <input type="email" required value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm font-normal" placeholder="nombre@bcn.cl" />
        </label>
        <label className="text-xs font-semibold text-slate-700 flex flex-col gap-1 flex-1 min-w-[160px]">Nombre
          <input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm font-normal" />
        </label>
        <label className="text-xs font-semibold text-slate-700 flex flex-col gap-1">Rol
          <select value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })} className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm font-normal bg-white"><option value="analista">Analista</option><option value="admin">Administración</option></select>
        </label>
        <button type="submit" disabled={enviando} className="bg-[#0b3a6e] text-white text-xs font-bold rounded-lg px-3 py-2 flex items-center gap-1.5 cursor-pointer disabled:opacity-50">{enviando ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UserPlus className="w-3.5 h-3.5" />} Crear usuario</button>
      </form>

      {temporal && (
        <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3 text-[13px] text-amber-900">
          Contraseña temporal de <b>{temporal.correo}</b> (se muestra solo ahora):
          <span className="ml-2 font-mono font-bold bg-white border border-amber-200 rounded px-2 py-0.5">{temporal.clave}</span>
          <button onClick={() => { navigator.clipboard.writeText(temporal.clave).then(() => { setCopiado(true); setTimeout(() => setCopiado(false), 1500); }).catch(() => {}); }} className="ml-2 text-xs font-bold inline-flex items-center gap-1 cursor-pointer">{copiado ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Copiar</button>
          <button onClick={() => setTemporal(null)} className="ml-2 text-xs underline cursor-pointer">Ocultar</button>
        </div>
      )}
      {error && <p className="text-xs text-red-700 mt-2">{error}</p>}

      {!lista ? <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Cargando…</p> : lista.length === 0 ? <p className="text-[13px] text-slate-500 mt-3">Aún no hay usuarios creados. Hoy solo existe la cuenta de administración.</p> : (
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-[13px]">
            <thead><tr className="text-left text-xs text-slate-500 border-b border-slate-200"><th className="py-1.5 pr-3 font-semibold">Nombre</th><th className="py-1.5 pr-3 font-semibold">Rol</th><th className="py-1.5 pr-3 font-semibold">Estado</th><th className="py-1.5 pr-3 font-semibold">Último ingreso</th><th /></tr></thead>
            <tbody>{lista.map((u) => (
              <tr key={u.correo} className="border-b border-slate-100 align-top">
                <td className="py-2 pr-3"><b>{u.nombre || "—"}</b><span className="block text-xs text-slate-500">{u.correo}</span></td>
                <td className="py-2 pr-3"><select value={u.rol} onChange={(e) => cambiar(u, { rol: e.target.value })} disabled={u.correo === yo.usuario} className="border border-slate-200 rounded px-1.5 py-0.5 text-xs bg-white"><option value="analista">Analista</option><option value="admin">Administración</option></select></td>
                <td className="py-2 pr-3 text-xs">{!u.activo ? <span className="text-rose-700 font-semibold">Desactivado</span> : u.debeCambiar ? <span className="text-amber-700 font-semibold">Pendiente de primer ingreso</span> : <span className="text-emerald-700 font-semibold">Activo</span>}</td>
                <td className="py-2 pr-3 text-xs text-slate-500 whitespace-nowrap">{u.ultimoIngreso ? new Date(u.ultimoIngreso).toLocaleString("es-CL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "nunca"}</td>
                <td className="py-2 text-right whitespace-nowrap">
                  <button onClick={() => cambiar(u, { restablecer: true })} className="text-xs font-bold text-blue-700 hover:underline cursor-pointer mr-3">Restablecer clave</button>
                  {u.correo !== yo.usuario && <button onClick={() => cambiar(u, { activo: !u.activo })} className={`text-xs font-bold hover:underline cursor-pointer ${u.activo ? "text-rose-700" : "text-emerald-700"}`}>{u.activo ? "Desactivar" : "Activar"}</button>}
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

import React, { useContext, useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { SalirContexto } from "./Ingreso";

const ROLES: Record<string, string> = { admin: "Administración", analista: "Analista" };

/** Cuenta con sesión iniciada, en el encabezado: quién es y cerrar sesión. */
export default function MenuCuenta({ nombre, rol }: { nombre: string; rol?: string }) {
  const salir = useContext(SalirContexto);
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => { if (!caja.current?.contains(e.target as Node)) setAbierto(false); };
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") { setAbierto(false); boton.current?.focus(); } };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => { document.removeEventListener("pointerdown", fuera); document.removeEventListener("keydown", tecla); };
  }, [abierto]);
  const etiquetaRol = ROLES[rol || ""] || "";
  const iniciales = (nombre || "?").split(/[\s@._]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  return (
    <div ref={caja} className="relative border-l border-slate-200 pl-2 sm:pl-3">
      <button ref={boton} type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls="menu-cuenta" aria-label={`Cuenta${nombre ? ` de ${nombre}` : ""}`}
        className="flex items-center gap-2 min-h-10 rounded-xl px-1 hover:bg-slate-100 cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-400">
        <span className="text-right hidden sm:block">
          <span className="block text-xs font-bold text-slate-800 leading-tight">{nombre || "…"}</span>
          <span className="block text-[10px] text-slate-500 font-medium tracking-tight">{etiquetaRol}</span>
        </span>
        <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs ring-2 ring-slate-100">{iniciales}</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
      </button>
      {abierto && (
        <div id="menu-cuenta" className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5">
          <p className="sm:hidden px-3 py-2 border-b border-slate-100 mb-1 text-xs text-slate-500"><b className="block text-slate-800 break-words">{nombre}</b>{etiquetaRol}</p>
          <button type="button" onClick={salir} className="w-full min-h-11 px-3 rounded-lg flex items-center gap-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-400">
            <LogOut className="w-4 h-4" /> Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

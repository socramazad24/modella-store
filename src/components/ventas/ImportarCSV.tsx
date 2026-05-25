import { useState, useRef } from "react";
import { useCSVImport } from "@/hooks/useCSVImport";
export function ImportarCSV() {
  const { importar } = useCSVImport();
  const [res, setRes] = useState<{ok:number;errores:number}|null>(null);
  const [cargando, setCargando] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const handleFile = async (e:React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if(!f) return;
    setCargando(true);
    try { setRes(await importar(f)); } catch { setRes({ok:0,errores:-1}); }
    finally { setCargando(false); if(ref.current) ref.current.value=""; }
  };
  return (
    <div className="card">
      <h2 className="section-title">📤 Importar CSV</h2>
      <p className="text-xs text-slate-400 mb-4">Columnas: <span className="font-mono text-purple-300">Fecha,ID,Cliente,Vendedor,Ciudad,Productos,MetodoPago,TotalCOP</span></p>
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-purple-500 rounded-xl p-8 cursor-pointer transition">
        <span className="text-4xl mb-3">📂</span>
        <span className="text-white font-semibold text-sm">Haz clic o arrastra un archivo CSV</span>
        <span className="text-slate-500 text-xs mt-1">Solo .csv · UTF-8</span>
        <input ref={ref} type="file" accept=".csv" onChange={handleFile} className="hidden"/>
      </label>
      {cargando&&<p className="mt-3 text-purple-400 text-sm text-center animate-pulse">⏳ Procesando...</p>}
      {res&&<div className={`mt-3 p-3 rounded-xl text-sm font-semibold border ${res.errores===-1?"bg-red-500/10 border-red-500/40 text-red-400":"bg-emerald-500/10 border-emerald-500/40 text-emerald-400"}`}>{res.errores===-1?"❌ Error al leer el archivo.":`✅ ${res.ok} ventas importadas.${res.errores>0?` (${res.errores} omitidas)`:""}`}</div>}
      <pre className="mt-4 bg-slate-800 rounded-xl p-3 text-xs text-slate-400 font-mono overflow-x-auto">{`# Ejemplo\nFecha,ID,Cliente,Vendedor,Ciudad,Productos,MetodoPago,TotalCOP\n2026-05-15,VTA-009,Juan Lopez,Laura Perez,Bogota,Vestido x1,Tarjeta,180000`}</pre>
    </div>
  );
}
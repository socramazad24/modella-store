import { useReporte } from "@/hooks/useReporte";
import { TipoReporte } from "@/types";
const OPS: {tipo:TipoReporte;icon:string;label:string;color:string}[] = [
  {tipo:"PDF",  icon:"📄",label:"Descargar PDF",  color:"bg-red-600 hover:bg-red-700"},
  {tipo:"Excel",icon:"📊",label:"Descargar Excel",color:"bg-green-700 hover:bg-green-800"},
  {tipo:"CSV",  icon:"📋",label:"Descargar CSV",  color:"bg-amber-600 hover:bg-amber-700"},
];
export function BotonesDescarga() {
  const { generar, generando, error } = useReporte();
  return (
    <div className="card">
      <h3 className="font-bold text-white mb-1">📥 Descargar Reporte</h3>
      <p className="text-xs text-slate-400 mb-4">Genera un archivo real usando el patrón <span className="text-amber-400 font-semibold">Template Method</span>. Mismo flujo, distintos formatos.</p>
      <div className="flex flex-wrap gap-3">
        {OPS.map(({tipo,icon,label,color})=>(
          <button key={tipo} onClick={()=>generar(tipo)} disabled={generando!==null}
            className={`${color} text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition disabled:opacity-50 flex items-center gap-2`}>
            {generando===tipo ? <><span className="animate-spin">⏳</span>Generando...</> : <><span>{icon}</span>{label}</>}
          </button>
        ))}
      </div>
      {error && <p className="mt-3 text-red-400 text-xs bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">❌ {error}</p>}
    </div>
  );
}
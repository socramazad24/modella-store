import { useState } from "react";
import { useVentasStore } from "@/store/ventasStore";
const fmt = (n:number) => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(n);
export function TablaVentas() {
  const { ventas, eliminarVenta } = useVentasStore();
  const [q, setQ] = useState("");
  const filtradas = ventas.filter(v=>[v.cliente,v.vendedor,v.ciudad,v.id].some(c=>c.toLowerCase().includes(q.toLowerCase())));
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="font-bold text-white">🛍️ Todas las Ventas ({ventas.length})</h3>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar..." className="input-field w-56"/>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-700">
            {["ID","Fecha","Cliente","Vendedor","Ciudad","Método","Total",""].map(h=>(
              <th key={h} className="text-left py-2 px-2 text-slate-400 text-xs font-semibold">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtradas.map((v,i)=>(
              <tr key={v.id} className={`border-b border-slate-800 ${i%2===0?"":"bg-slate-800/30"}`}>
                <td className="py-2 px-2 font-mono text-xs text-purple-400">{v.id}</td>
                <td className="py-2 px-2 text-slate-300 text-xs">{v.fecha}</td>
                <td className="py-2 px-2 text-slate-200 text-xs">{v.cliente}</td>
                <td className="py-2 px-2 text-slate-300 text-xs">{v.vendedor}</td>
                <td className="py-2 px-2 text-slate-400 text-xs">{v.ciudad}</td>
                <td className="py-2 px-2 text-xs"><span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full text-xs">{v.metodoPago}</span></td>
                <td className="py-2 px-2 font-bold text-emerald-400 text-xs">{fmt(v.total)}</td>
                <td className="py-2 px-2"><button onClick={()=>eliminarVenta(v.id)} className="text-red-400 hover:text-red-300 text-xs px-2 py-0.5 rounded hover:bg-red-500/10 transition">✕</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtradas.length===0 && <p className="text-center text-slate-500 py-8 text-sm">Sin resultados.</p>}
      </div>
    </div>
  );
}
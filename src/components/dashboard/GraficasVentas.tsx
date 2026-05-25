import { BarChart,Bar,LineChart,Line,PieChart,Pie,Cell,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer } from "recharts";
import { useVentasStore } from "@/store/ventasStore";
const C = ["#a855f7","#22c55e","#f59e0b","#3b82f6","#ec4899","#06b6d4"];
const fmt = (n:number) => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(n);
const ts = { contentStyle:{background:"#1e293b",border:"1px solid #334155",borderRadius:8} };
export function GraficasVentas() {
  const { resumen } = useVentasStore();
  const dDia = resumen.ventasPorDia;
  const dCat = Object.entries(resumen.ventasPorCategoria).map(([name,value])=>({name,value}));
  const dPag = Object.entries(resumen.ventasPorMetodoPago).map(([name,value])=>({name,value}));
  const dVen = Object.entries(resumen.ventasPorVendedor).map(([name,value])=>({name,value}));
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="card"><h3 className="font-bold text-white mb-4">📅 Ingresos por Día</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={dDia}><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
            <XAxis dataKey="fecha" stroke="#64748b" tick={{fontSize:10}} tickFormatter={v=>v.substring(5)}/>
            <YAxis stroke="#64748b" tick={{fontSize:10}} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
            <Tooltip formatter={(v:number)=>[fmt(v),"Total"]} {...ts} labelStyle={{color:"#a855f7"}}/>
            <Line type="monotone" dataKey="total" stroke="#a855f7" strokeWidth={2.5} dot={{fill:"#a855f7",r:4}}/>
          </LineChart>
        </ResponsiveContainer></div>
      <div className="card"><h3 className="font-bold text-white mb-4">👗 Ventas por Categoría</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={dCat}><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
            <XAxis dataKey="name" stroke="#64748b" tick={{fontSize:10}}/>
            <YAxis stroke="#64748b" tick={{fontSize:10}} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
            <Tooltip formatter={(v:number)=>[fmt(v),"Ingresos"]} {...ts}/>
            <Bar dataKey="value" radius={[6,6,0,0]}>{dCat.map((_,i)=><Cell key={i} fill={C[i%C.length]}/>)}</Bar>
          </BarChart>
        </ResponsiveContainer></div>
      <div className="card"><h3 className="font-bold text-white mb-4">💳 Método de Pago</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart><Pie data={dPag} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}
            label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} labelLine={{stroke:"#475569"}}>
            {dPag.map((_,i)=><Cell key={i} fill={C[i%C.length]}/>)}
          </Pie><Tooltip {...ts}/></PieChart>
        </ResponsiveContainer></div>
      <div className="card"><h3 className="font-bold text-white mb-4">👤 Ingresos por Vendedor</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={dVen} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
            <XAxis type="number" stroke="#64748b" tick={{fontSize:10}} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
            <YAxis type="category" dataKey="name" stroke="#64748b" tick={{fontSize:10}} width={90}/>
            <Tooltip formatter={(v:number)=>[fmt(v),"Ingresos"]} {...ts}/>
            <Bar dataKey="value" radius={[0,6,6,0]}>{dVen.map((_,i)=><Cell key={i} fill={C[i%C.length]}/>)}</Bar>
          </BarChart>
        </ResponsiveContainer></div>
    </div>
  );
}
import { useVentasStore } from "@/store/ventasStore";
const fmt = (n:number) => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(n);
export function KPICards() {
  const { resumen } = useVentasStore();
  const cards = [
    {label:"Total Ventas",    valor:resumen.totalVentas.toString(), icon:"🧾", color:"text-blue-400",    bg:"bg-blue-500/10 border-blue-500/30"},
    {label:"Ingresos Totales",valor:fmt(resumen.ingresosTotales),   icon:"💰", color:"text-emerald-400", bg:"bg-emerald-500/10 border-emerald-500/30"},
    {label:"Ticket Promedio", valor:fmt(resumen.ticketPromedio),    icon:"🎫", color:"text-amber-400",   bg:"bg-amber-500/10 border-amber-500/30"},
    {label:"Crecimiento",     valor:`+${resumen.crecimiento}%`,     icon:"📈", color:"text-purple-400",  bg:"bg-purple-500/10 border-purple-500/30"},
    {label:"Categoría Líder", valor:String(resumen.categoriaLider), icon:"👑", color:"text-pink-400",    bg:"bg-pink-500/10 border-pink-500/30"},
    {label:"Vendedor Top",    valor:resumen.vendedorTop,            icon:"⭐", color:"text-cyan-400",    bg:"bg-cyan-500/10 border-cyan-500/30"},
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map(c=>(
        <div key={c.label} className={`border rounded-xl p-4 ${c.bg}`}>
          <div className="flex items-center gap-1.5 mb-2"><span>{c.icon}</span><span className="text-xs text-slate-400">{c.label}</span></div>
          <p className={`text-base font-bold leading-tight ${c.color}`}>{c.valor}</p>
        </div>
      ))}
    </div>
  );
}
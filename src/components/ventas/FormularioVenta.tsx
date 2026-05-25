import { useState } from "react";
import { useVentasStore } from "@/store/ventasStore";
import { Venta, LineaVenta, Categoria, MetodoPago } from "@/types";
const CATS: Categoria[] = ["Camisas","Pantalones","Vestidos","Zapatos","Accesorios"];
const METS: MetodoPago[] = ["Efectivo","Tarjeta","Transferencia","QR"];
const fmt = (n:number) => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(n);
const nL = (): LineaVenta => ({productoId:crypto.randomUUID().substring(0,8),nombreProducto:"",categoria:"Camisas",cantidad:1,precioUnitario:0,descuento:0,subtotal:0});
export function FormularioVenta() {
  const { agregarVenta, ventas } = useVentasStore();
  const [ok, setOk] = useState(false);
  const [form, setForm] = useState({fecha:new Date().toISOString().substring(0,10),cliente:"",vendedor:"",ciudad:"",metodoPago:"Efectivo" as MetodoPago});
  const [lineas, setLineas] = useState<LineaVenta[]>([nL()]);
  const sub = (l:LineaVenta) => Math.round(l.cantidad*l.precioUnitario*(1-l.descuento/100));
  const upd = (i:number,k:keyof LineaVenta,v:string|number) => setLineas(p=>{const n=[...p];const l={...n[i],[k]:v};l.subtotal=sub(l);n[i]=l;return n;});
  const total = lineas.reduce((s,l)=>s+sub(l),0);
  const submit = (e:React.FormEvent) => {
    e.preventDefault();
    if(!form.cliente||!form.vendedor||lineas.some(l=>!l.nombreProducto)) return;
    agregarVenta({id:`VTA-${String(ventas.length+1).padStart(3,"0")}`,...form,lineas:lineas.map(l=>({...l,subtotal:sub(l)})),total});
    setOk(true); setForm({fecha:new Date().toISOString().substring(0,10),cliente:"",vendedor:"",ciudad:"",metodoPago:"Efectivo"}); setLineas([nL()]); setTimeout(()=>setOk(false),4000);
  };
  return (
    <form onSubmit={submit} className="card flex flex-col gap-5">
      <h2 className="section-title">➕ Ingresar Nueva Venta</h2>
      {ok&&<div className="bg-emerald-500/10 border border-emerald-500/40 rounded-xl p-3 text-emerald-400 text-sm font-semibold">✅ Venta registrada. Dashboard y reportes actualizados.</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><label className="block text-xs text-slate-400 mb-1">Fecha</label><input type="date" value={form.fecha} required onChange={e=>setForm(p=>({...p,fecha:e.target.value}))} className="input-field"/></div>
        <div><label className="block text-xs text-slate-400 mb-1">Cliente</label><input value={form.cliente} placeholder="Nombre del cliente" required onChange={e=>setForm(p=>({...p,cliente:e.target.value}))} className="input-field"/></div>
        <div><label className="block text-xs text-slate-400 mb-1">Vendedor</label><input value={form.vendedor} placeholder="Nombre del vendedor" required onChange={e=>setForm(p=>({...p,vendedor:e.target.value}))} className="input-field"/></div>
        <div><label className="block text-xs text-slate-400 mb-1">Ciudad</label><input value={form.ciudad} placeholder="Ciudad" required onChange={e=>setForm(p=>({...p,ciudad:e.target.value}))} className="input-field"/></div>
        <div><label className="block text-xs text-slate-400 mb-1">Método de Pago</label>
          <select value={form.metodoPago} onChange={e=>setForm(p=>({...p,metodoPago:e.target.value as MetodoPago}))} className="select-field">
            {METS.map(m=><option key={m}>{m}</option>)}
          </select></div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-white text-sm">Productos</h3>
          <button type="button" onClick={()=>setLineas(p=>[...p,nL()])} className="text-purple-400 text-xs border border-purple-500/40 px-3 py-1 rounded-lg hover:bg-purple-500/10 transition">+ Agregar producto</button>
        </div>
        {lineas.map((l,i)=>(
          <div key={l.productoId} className="grid grid-cols-2 md:grid-cols-6 gap-2 items-end bg-slate-800 p-3 rounded-xl mb-2">
            <div className="md:col-span-2"><label className="text-xs text-slate-400">Producto</label><input value={l.nombreProducto} placeholder="Nombre" required onChange={e=>upd(i,"nombreProducto",e.target.value)} className="input-field mt-1 text-xs py-1.5"/></div>
            <div><label className="text-xs text-slate-400">Categoría</label><select value={l.categoria} onChange={e=>upd(i,"categoria",e.target.value)} className="select-field mt-1 text-xs py-1.5">{CATS.map(c=><option key={c}>{c}</option>)}</select></div>
            <div><label className="text-xs text-slate-400">Cantidad</label><input type="number" min={1} value={l.cantidad} onChange={e=>upd(i,"cantidad",parseInt(e.target.value)||1)} className="input-field mt-1 text-xs py-1.5"/></div>
            <div><label className="text-xs text-slate-400">Precio Unit.</label><input type="number" min={0} value={l.precioUnitario} onChange={e=>upd(i,"precioUnitario",parseFloat(e.target.value)||0)} className="input-field mt-1 text-xs py-1.5"/></div>
            <div className="flex items-end gap-2">
              <div className="flex-1"><label className="text-xs text-slate-400">Desc.%</label><input type="number" min={0} max={100} value={l.descuento} onChange={e=>upd(i,"descuento",parseFloat(e.target.value)||0)} className="input-field mt-1 text-xs py-1.5"/></div>
              {lineas.length>1&&<button type="button" onClick={()=>setLineas(p=>p.filter((_,j)=>j!==i))} className="text-red-400 hover:text-red-300 pb-1.5">✕</button>}
            </div>
            <div className="md:col-span-6 text-right text-xs text-emerald-400 font-semibold">Subtotal: {fmt(sub(l))}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-slate-800">
        <div className="text-lg font-bold text-white">Total: <span className="text-emerald-400">{fmt(total)}</span></div>
        <button type="submit" className="btn-primary text-base px-6 py-2.5">💾 Registrar Venta</button>
      </div>
    </form>
  );
}
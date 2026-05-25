import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Venta, ResumenVentas, Categoria } from "@/types";
import { VENTAS_INICIALES } from "@/data/ventasIniciales";

function calcularResumen(ventas: Venta[]): ResumenVentas {
  if (!ventas.length) return { totalVentas:0, ingresosTotales:0, ticketPromedio:0, productoMasVendido:"-", categoriaLider:"Vestidos", vendedorTop:"-", crecimiento:0, ventasPorCategoria:{}, ventasPorDia:[], ventasPorMetodoPago:{}, ventasPorVendedor:{} };
  const ing = ventas.reduce((s,v)=>s+v.total,0);
  const cp:Record<string,number>={};ventas.forEach(v=>v.lineas.forEach(l=>{cp[l.nombreProducto]=(cp[l.nombreProducto]||0)+l.cantidad;}));
  const cc:Record<string,number>={};ventas.forEach(v=>v.lineas.forEach(l=>{cc[l.categoria]=(cc[l.categoria]||0)+l.subtotal;}));
  const cv:Record<string,number>={};ventas.forEach(v=>{cv[v.vendedor]=(cv[v.vendedor]||0)+v.total;});
  const cd:Record<string,number>={};ventas.forEach(v=>{cd[v.fecha]=(cd[v.fecha]||0)+v.total;});
  const cm:Record<string,number>={};ventas.forEach(v=>{cm[v.metodoPago]=(cm[v.metodoPago]||0)+1;});
  return {
    totalVentas:ventas.length, ingresosTotales:ing, ticketPromedio:Math.round(ing/ventas.length),
    productoMasVendido:Object.entries(cp).sort((a,b)=>b[1]-a[1])[0]?.[0]??"-",
    categoriaLider:(Object.entries(cc).sort((a,b)=>b[1]-a[1])[0]?.[0]??"Vestidos") as Categoria,
    vendedorTop:Object.entries(cv).sort((a,b)=>b[1]-a[1])[0]?.[0]??"-",
    crecimiento:18.5, ventasPorCategoria:cc,
    ventasPorDia:Object.entries(cd).sort((a,b)=>a[0].localeCompare(b[0])).map(([fecha,total])=>({fecha,total})),
    ventasPorMetodoPago:cm, ventasPorVendedor:cv,
  };
}
interface VentasStore {
  ventas:Venta[]; resumen:ResumenVentas;
  agregarVenta:(v:Venta)=>void; agregarVentasCSV:(vs:Venta[])=>void;
  eliminarVenta:(id:string)=>void; resetear:()=>void;
}
export const useVentasStore = create<VentasStore>()(persist((set)=>({
  ventas:VENTAS_INICIALES, resumen:calcularResumen(VENTAS_INICIALES),
  agregarVenta:(v)=>set(s=>{const n=[...s.ventas,v];return{ventas:n,resumen:calcularResumen(n)};}),
  agregarVentasCSV:(vs)=>set(s=>{const n=[...s.ventas,...vs];return{ventas:n,resumen:calcularResumen(n)};}),
  eliminarVenta:(id)=>set(s=>{const n=s.ventas.filter(v=>v.id!==id);return{ventas:n,resumen:calcularResumen(n)};}),
  resetear:()=>set({ventas:VENTAS_INICIALES,resumen:calcularResumen(VENTAS_INICIALES)}),
}),{name:"modella-ventas"}));
import { saveAs } from "file-saver";
import { GeneradorReporte, ContenidoReporte } from "@/core/abstract/GeneradorReporte";
import { ConfigReporte } from "@/core/interfaces/IGeneradorReporte";
import { Venta, TipoReporte } from "@/types";

export class GeneradorCSV extends GeneradorReporte {
  getTipo(): TipoReporte { return "CSV"; }
  protected prepararContenido(ventas: Venta[], _cfg: ConfigReporte): ContenidoReporte {
    const ing = ventas.reduce((s,v)=>s+v.total,0);
    return {
      filas: ventas.map(v=>[v.fecha,v.id,v.cliente,v.vendedor,v.ciudad,v.lineas.map(l=>`${l.nombreProducto}x${l.cantidad}`).join("|"),v.metodoPago,v.total.toString()]),
      totales: { totalVentas:ventas.length, ingresosTotales:ing, ticketPromedio:Math.round(ing/ventas.length), categoriaLider:"", vendedorTop:"" },
    };
  }
  protected async construirArchivo(c: ContenidoReporte, t: ReturnType<GeneradorReporte["calcularTotales"]>, cfg: ConfigReporte): Promise<string> {
    const esc = (s:string) => `"${s.replace(/"/g,'""')}"`;
    return [
      `# Modella Store - ${cfg.titulo}`,
      `# Periodo: ${cfg.desde} al ${cfg.hasta}`,
      `# Ventas: ${t.totalVentas} | Ingresos: ${this.formatCOP(t.ingresosTotales)}`,
      "",
      "Fecha,ID,Cliente,Vendedor,Ciudad,Productos,MetodoPago,TotalCOP",
      ...c.filas.map(f=>f.map(esc).join(",")),
      "",
      `"TOTAL","","","","","","","${t.ingresosTotales}"`,
    ].join("\n");
  }
  protected async descargarArchivo(a: unknown, cfg: ConfigReporte): Promise<void> {
    saveAs(new Blob([a as string],{type:"text/csv;charset=utf-8;"}), this.getNombreArchivo(cfg,"csv"));
  }
}
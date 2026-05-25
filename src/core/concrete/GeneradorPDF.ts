import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { saveAs } from "file-saver";
import { GeneradorReporte, ContenidoReporte } from "@/core/abstract/GeneradorReporte";
import { ConfigReporte } from "@/core/interfaces/IGeneradorReporte";
import { Venta, TipoReporte } from "@/types";

export class GeneradorPDF extends GeneradorReporte {
  getTipo(): TipoReporte { return "PDF"; }
  protected prepararContenido(ventas: Venta[], _cfg: ConfigReporte): ContenidoReporte {
    const ing = ventas.reduce((s,v)=>s+v.total,0);
    return {
      filas: ventas.map(v=>[v.fecha,v.id,v.cliente,v.vendedor,v.ciudad,v.lineas.map(l=>`${l.nombreProducto} x${l.cantidad}`).join(" | "),v.metodoPago,this.formatCOP(v.total)]),
      totales: { totalVentas:ventas.length, ingresosTotales:ing, ticketPromedio:Math.round(ing/ventas.length), categoriaLider:"", vendedorTop:"" },
    };
  }
  protected async construirArchivo(c: ContenidoReporte, t: ReturnType<GeneradorReporte["calcularTotales"]>, cfg: ConfigReporte): Promise<jsPDF> {
    const doc = new jsPDF({orientation:"landscape",unit:"mm",format:"a4"});
    doc.setFillColor(126,34,206); doc.rect(0,0,297,36,"F");
    doc.setTextColor(255,255,255); doc.setFontSize(22); doc.setFont("helvetica","bold"); doc.text("Modella Store",14,14);
    doc.setFontSize(13); doc.setFont("helvetica","normal"); doc.text(cfg.titulo,14,22);
    doc.setFontSize(9); doc.text(`Periodo: ${cfg.desde} al ${cfg.hasta}  |  Generado: ${new Date().toLocaleDateString("es-CO")}  |  Por: ${cfg.generadoPor}`,14,30);
    [{label:"Total Ventas",valor:t.totalVentas.toString()},{label:"Ingresos",valor:this.formatCOP(t.ingresosTotales)},{label:"Ticket Prom.",valor:this.formatCOP(t.ticketPromedio)},{label:"Cat. Lider",valor:t.categoriaLider},{label:"Vendedor Top",valor:t.vendedorTop}]
      .forEach((card,i)=>{ const x=14+i*56; doc.setFillColor(245,243,255); doc.roundedRect(x,41,52,20,3,3,"F"); doc.setTextColor(107,33,168); doc.setFontSize(7.5); doc.setFont("helvetica","bold"); doc.text(card.label,x+4,48); doc.setTextColor(30,0,50); doc.setFontSize(9); doc.text(String(card.valor).substring(0,22),x+4,55); });
    autoTable(doc,{
      startY:67,
      head:[["Fecha","ID","Cliente","Vendedor","Ciudad","Productos","Metodo","Total COP"]],
      body:[...c.filas,["","","","","","","TOTAL",this.formatCOP(t.ingresosTotales)]],
      headStyles:{fillColor:[126,34,206],textColor:255,fontStyle:"bold",fontSize:8},
      bodyStyles:{fontSize:7.5,cellPadding:2},
      alternateRowStyles:{fillColor:[245,243,255]},
      columnStyles:{7:{halign:"right",fontStyle:"bold"}},
      didParseCell:(data)=>{ if(data.row.index===c.filas.length){ data.cell.styles.fillColor=[126,34,206]; data.cell.styles.textColor=[255,255,255]; data.cell.styles.fontStyle="bold"; } },
      margin:{left:14,right:14},
    });
    const pages=(doc as any).internal.getNumberOfPages();
    for(let i=1;i<=pages;i++){ doc.setPage(i); doc.setFillColor(245,243,255); doc.rect(0,doc.internal.pageSize.height-10,297,10,"F"); doc.setTextColor(107,33,168); doc.setFontSize(7); doc.text("Modella Store — Reporte confidencial",14,doc.internal.pageSize.height-4); doc.text(`Pag. ${i}/${pages}`,280,doc.internal.pageSize.height-4); }
    return doc;
  }
  protected async descargarArchivo(a: unknown, cfg: ConfigReporte): Promise<void> {
    saveAs((a as jsPDF).output("blob"), this.getNombreArchivo(cfg,"pdf"));
  }
  protected registrarLog(datos: any): void { console.log(`[PDF] ${datos.ventas.length} ventas | ${this.formatCOP(datos.resumen.ingresosTotales)}`); }
}
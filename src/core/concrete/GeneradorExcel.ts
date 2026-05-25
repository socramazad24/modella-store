import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { GeneradorReporte, ContenidoReporte } from "@/core/abstract/GeneradorReporte";
import { ConfigReporte } from "@/core/interfaces/IGeneradorReporte";
import { Venta, TipoReporte } from "@/types";

export class GeneradorExcel extends GeneradorReporte {
  getTipo(): TipoReporte { return "Excel"; }
  protected prepararContenido(ventas: Venta[], _cfg: ConfigReporte): ContenidoReporte {
    const ing = ventas.reduce((s,v)=>s+v.total,0);
    return {
      filas: ventas.map(v=>[v.fecha,v.id,v.cliente,v.vendedor,v.ciudad,v.lineas.map(l=>`${l.nombreProducto} x${l.cantidad}`).join(" | "),v.metodoPago,v.total.toString()]),
      totales: { totalVentas:ventas.length, ingresosTotales:ing, ticketPromedio:Math.round(ing/ventas.length), categoriaLider:"", vendedorTop:"" },
    };
  }
  protected async construirArchivo(c: ContenidoReporte, t: ReturnType<GeneradorReporte["calcularTotales"]>, cfg: ConfigReporte): Promise<ExcelJS.Workbook> {
    const wb = new ExcelJS.Workbook(); wb.creator = cfg.generadoPor; wb.created = new Date();
    const ws = wb.addWorksheet("Ventas Detalladas");
    ws.columns = [{header:"Fecha",key:"a",width:14},{header:"ID",key:"b",width:12},{header:"Cliente",key:"c",width:22},{header:"Vendedor",key:"d",width:18},{header:"Ciudad",key:"e",width:16},{header:"Productos",key:"f",width:35},{header:"Metodo",key:"g",width:14},{header:"Total COP",key:"h",width:16}];
    ws.getRow(1).eachCell(cell=>{ cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF7E22CE"}}; cell.font={bold:true,color:{argb:"FFFFFFFF"},size:11}; cell.alignment={horizontal:"center",vertical:"middle"}; });
    ws.getRow(1).height = 28;
    c.filas.forEach((f,i)=>{
      const row=ws.addRow({a:f[0],b:f[1],c:f[2],d:f[3],e:f[4],f:f[5],g:f[6],h:Number(f[7])});
      row.eachCell(cell=>{ cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:i%2===0?"FFF5F3FF":"FFFFFFFF"}}; cell.border={bottom:{style:"thin",color:{argb:"FFE9D5FF"}}}; });
      row.getCell("h").numFmt="#,##0"; row.getCell("h").font={bold:true,color:{argb:"FF7E22CE"}}; row.getCell("h").alignment={horizontal:"right"};
    });
    const tr=ws.addRow({a:"TOTAL",b:"",c:"",d:"",e:"",f:`${t.totalVentas} ventas`,g:"",h:t.ingresosTotales});
    tr.eachCell(cell=>{ cell.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF7E22CE"}}; cell.font={bold:true,color:{argb:"FFFFFFFF"},size:11}; });
    tr.getCell("h").numFmt="#,##0"; tr.getCell("h").alignment={horizontal:"right"};
    const ws2=wb.addWorksheet("Resumen Ejecutivo"); ws2.getColumn(1).width=28; ws2.getColumn(2).width=24;
    ws2.addRow(["RESUMEN — "+cfg.titulo]).getCell(1).font={bold:true,size:14,color:{argb:"FF7E22CE"}};
    ws2.addRow([`Periodo: ${cfg.desde} al ${cfg.hasta}`]).getCell(1).font={italic:true,color:{argb:"FF64748B"}};
    ws2.addRow([]);
    [["Total Ventas",t.totalVentas.toString(),false],["Ingresos Totales COP",this.formatCOP(t.ingresosTotales),true],["Ticket Promedio",this.formatCOP(t.ticketPromedio),false],["Categoria Lider",t.categoriaLider,false],["Vendedor Top",t.vendedorTop,false]].forEach(([l,v,hl])=>{
      const row=ws2.addRow([l,v]);
      if(hl){ row.eachCell(c=>{ c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF7E22CE"}}; c.font={bold:true,color:{argb:"FFFFFFFF"},size:11}; }); }
      else { row.getCell(1).font={bold:true,color:{argb:"FF6B21A8"}}; }
    });
    return wb;
  }
  protected async descargarArchivo(a: unknown, cfg: ConfigReporte): Promise<void> {
    const buf = await (a as ExcelJS.Workbook).xlsx.writeBuffer();
    saveAs(new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}), this.getNombreArchivo(cfg,"xlsx"));
  }
}
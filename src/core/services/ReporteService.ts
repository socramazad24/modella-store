import { GeneradorPDF }   from "@/core/concrete/GeneradorPDF";
import { GeneradorExcel } from "@/core/concrete/GeneradorExcel";
import { GeneradorCSV }   from "@/core/concrete/GeneradorCSV";
import { DatosReporte, IGeneradorReporte } from "@/core/interfaces/IGeneradorReporte";
import { TipoReporte } from "@/types";

export class ReporteService {
  private crearGenerador(tipo: TipoReporte): IGeneradorReporte {
    switch (tipo) {
      case "PDF":   return new GeneradorPDF();
      case "Excel": return new GeneradorExcel();
      case "CSV":   return new GeneradorCSV();
    }
  }
  async generar(tipo: TipoReporte, datos: DatosReporte): Promise<void> {
    await this.crearGenerador(tipo).generarReporte(datos);
  }
}
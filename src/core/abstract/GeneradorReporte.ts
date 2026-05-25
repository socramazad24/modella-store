import { IGeneradorReporte, DatosReporte, ConfigReporte } from "@/core/interfaces/IGeneradorReporte";
import { Venta, ResumenVentas, TipoReporte } from "@/types";

export interface ContenidoReporte {
  filas: string[][];
  totales: { totalVentas:number; ingresosTotales:number; ticketPromedio:number; categoriaLider:string; vendedorTop:string; };
}

export abstract class GeneradorReporte implements IGeneradorReporte {
  // ★ TEMPLATE METHOD — flujo fijo de 6 pasos
  async generarReporte(datos: DatosReporte): Promise<void> {
    this.validarDatos(datos);                                                      // 1. CONCRETO
    const contenido = this.prepararContenido(datos.ventas, datos.config);          // 2. ABSTRACTO
    const totales   = this.calcularTotales(datos.resumen);                         // 3. CONCRETO
    const archivo   = await this.construirArchivo(contenido, totales, datos.config); // 4. ABSTRACTO
    await this.descargarArchivo(archivo, datos.config);                            // 5. ABSTRACTO
    this.registrarLog(datos);                                                      // 6. HOOK
  }
  protected validarDatos(datos: DatosReporte): void {
    if (!datos.ventas?.length) throw new Error("No hay ventas para generar el reporte.");
  }
  protected calcularTotales(r: ResumenVentas) {
    return { totalVentas:r.totalVentas, ingresosTotales:r.ingresosTotales, ticketPromedio:r.ticketPromedio, categoriaLider:String(r.categoriaLider), vendedorTop:r.vendedorTop };
  }
  protected registrarLog(datos: DatosReporte): void {
    console.log(`[${this.getTipo()}] ${datos.ventas.length} ventas | ${this.formatCOP(datos.resumen.ingresosTotales)}`);
  }
  protected abstract prepararContenido(ventas: Venta[], config: ConfigReporte): ContenidoReporte;
  protected abstract construirArchivo(c: ContenidoReporte, t: ReturnType<GeneradorReporte["calcularTotales"]>, cfg: ConfigReporte): Promise<unknown>;
  protected abstract descargarArchivo(archivo: unknown, config: ConfigReporte): Promise<void>;
  abstract getTipo(): TipoReporte;
  protected formatCOP(n: number): string { return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",minimumFractionDigits:0}).format(n); }
  protected getNombreArchivo(config: ConfigReporte, ext: string): string { return `modella_ventas_${config.desde}_${config.hasta}.${ext}`; }
}
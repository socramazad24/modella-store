import { Venta, ResumenVentas, TipoReporte } from "@/types";
export interface ConfigReporte { titulo:string; subtitulo:string; desde:string; hasta:string; generadoPor:string; }
export interface DatosReporte { config:ConfigReporte; ventas:Venta[]; resumen:ResumenVentas; }
export interface IGeneradorReporte { generarReporte(datos:DatosReporte):Promise<void>; getTipo():TipoReporte; }
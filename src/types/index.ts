export type Categoria = "Camisas" | "Pantalones" | "Vestidos" | "Zapatos" | "Accesorios";
export type MetodoPago = "Efectivo" | "Tarjeta" | "Transferencia" | "QR";
export type TipoReporte = "PDF" | "Excel" | "CSV";

export interface LineaVenta {
  productoId: string; 
  nombreProducto: string; 
  categoria: Categoria;
  cantidad: number; 
  precioUnitario: number; 
  descuento: number; 
  subtotal: number;
}
export interface Venta {
  id: string; 
  fecha: string; 
  vendedor: string; 
  cliente: string;
  metodoPago: MetodoPago; 
  ciudad: string; 
  lineas: LineaVenta[]; 
  total: number;
}
export interface ResumenVentas {
  totalVentas: number; 
  ingresosTotales: number; 
  ticketPromedio: number;
  productoMasVendido: string; 
  categoriaLider: Categoria | string;
  vendedorTop: string; 
  crecimiento: number;
  ventasPorCategoria: Record<string, number>;
  ventasPorDia: { fecha: string; total: number }[];
  ventasPorMetodoPago: Record<string, number>;
  ventasPorVendedor: Record<string, number>;
}
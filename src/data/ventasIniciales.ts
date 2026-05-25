import { Venta } from "@/types";
export const VENTAS_INICIALES: Venta[] = [
  { id:"VTA-001", fecha:"2026-05-01", vendedor:"Laura Pérez", cliente:"María García", metodoPago:"Tarjeta", ciudad:"Valledupar", total:185000,
    lineas:[{productoId:"P01",nombreProducto:"Blusa Floral",categoria:"Camisas",cantidad:1,precioUnitario:85000,descuento:0,subtotal:85000},{productoId:"P02",nombreProducto:"Pantalón Slim",categoria:"Pantalones",cantidad:1,precioUnitario:100000,descuento:0,subtotal:100000}]},
  { id:"VTA-002", fecha:"2026-05-02", vendedor:"Carlos Ruiz", cliente:"Sofía Martínez", metodoPago:"Efectivo", ciudad:"Bogotá", total:320000,
    lineas:[{productoId:"P03",nombreProducto:"Vestido Elegante",categoria:"Vestidos",cantidad:1,precioUnitario:180000,descuento:10,subtotal:162000},{productoId:"P04",nombreProducto:"Zapatos Tacón",categoria:"Zapatos",cantidad:1,precioUnitario:175000,descuento:10,subtotal:157500}]},
  { id:"VTA-003", fecha:"2026-05-03", vendedor:"Laura Pérez", cliente:"Ana López", metodoPago:"Transferencia", ciudad:"Medellín", total:95000,
    lineas:[{productoId:"P05",nombreProducto:"Cinturón Cuero",categoria:"Accesorios",cantidad:2,precioUnitario:45000,descuento:5,subtotal:85500}]},
  { id:"VTA-004", fecha:"2026-05-05", vendedor:"Diego Torres", cliente:"Valentina Ríos", metodoPago:"QR", ciudad:"Cali", total:420000,
    lineas:[{productoId:"P07",nombreProducto:"Vestido Casual",categoria:"Vestidos",cantidad:2,precioUnitario:120000,descuento:0,subtotal:240000},{productoId:"P08",nombreProducto:"Tenis Sport",categoria:"Zapatos",cantidad:1,precioUnitario:190000,descuento:5,subtotal:180500}]},
  { id:"VTA-005", fecha:"2026-05-07", vendedor:"Carlos Ruiz", cliente:"Daniela Castro", metodoPago:"Tarjeta", ciudad:"Barranquilla", total:260000,
    lineas:[{productoId:"P09",nombreProducto:"Camisa Oversize",categoria:"Camisas",cantidad:2,precioUnitario:75000,descuento:0,subtotal:150000},{productoId:"P10",nombreProducto:"Jean Skinny",categoria:"Pantalones",cantidad:1,precioUnitario:115000,descuento:0,subtotal:115000}]},
  { id:"VTA-006", fecha:"2026-05-08", vendedor:"Laura Pérez", cliente:"Isabela Moreno", metodoPago:"Tarjeta", ciudad:"Valledupar", total:145000,
    lineas:[{productoId:"P01",nombreProducto:"Blusa Floral",categoria:"Camisas",cantidad:1,precioUnitario:85000,descuento:0,subtotal:85000},{productoId:"P05",nombreProducto:"Cinturón Cuero",categoria:"Accesorios",cantidad:1,precioUnitario:45000,descuento:0,subtotal:45000}]},
  { id:"VTA-007", fecha:"2026-05-10", vendedor:"Diego Torres", cliente:"Camila Jiménez", metodoPago:"Efectivo", ciudad:"Bogotá", total:380000,
    lineas:[{productoId:"P03",nombreProducto:"Vestido Elegante",categoria:"Vestidos",cantidad:2,precioUnitario:180000,descuento:15,subtotal:306000}]},
  { id:"VTA-008", fecha:"2026-05-12", vendedor:"Carlos Ruiz", cliente:"Natalia Vargas", metodoPago:"QR", ciudad:"Medellín", total:190000,
    lineas:[{productoId:"P10",nombreProducto:"Jean Skinny",categoria:"Pantalones",cantidad:1,precioUnitario:115000,descuento:0,subtotal:115000},{productoId:"P08",nombreProducto:"Tenis Sport",categoria:"Zapatos",cantidad:1,precioUnitario:85000,descuento:0,subtotal:85000}]},
];
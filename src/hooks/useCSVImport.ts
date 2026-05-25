import { useCallback } from "react";
import { useVentasStore } from "@/store/ventasStore";
import { Venta, Categoria, MetodoPago } from "@/types";

export function useCSVImport() {
  const { agregarVentasCSV } = useVentasStore();
  const importar = useCallback((archivo: File): Promise<{ok:number;errores:number}> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const lineas = (e.target?.result as string).split("\n").filter(l=>l.trim()&&!l.startsWith("#")).slice(1);
        const ventas: Venta[] = []; let errores = 0;
        lineas.forEach((linea, i) => {
          try {
            const cols = linea.match(/(".*?"|[^,]+)(?=,|$)/g)?.map(c=>c.replace(/^"|"$/g,"").trim()) ?? [];
            if (cols.length < 7) { errores++; return; }
            const [fecha,id,cliente,vendedor,ciudad,productos,metodoPago,totalStr] = cols;
            const total = parseFloat(totalStr?.replace(/[^0-9.]/g,"")??"0");
            if (isNaN(total)) { errores++; return; }
            ventas.push({ id:id||`CSV-${Date.now()}-${i}`, fecha:fecha||new Date().toISOString().substring(0,10), cliente:cliente||"Sin nombre", vendedor:vendedor||"Sin vendedor", ciudad:ciudad||"Sin ciudad", metodoPago:(metodoPago as MetodoPago)||"Efectivo", total,
              lineas:[{productoId:`CSV-P${i}`,nombreProducto:productos||"Producto CSV",categoria:"Accesorios" as Categoria,cantidad:1,precioUnitario:total,descuento:0,subtotal:total}] });
          } catch { errores++; }
        });
        agregarVentasCSV(ventas); resolve({ ok:ventas.length, errores });
      };
      reader.onerror = () => reject(new Error("Error leyendo archivo"));
      reader.readAsText(archivo, "utf-8");
    })
  , [agregarVentasCSV]);
  return { importar };
}
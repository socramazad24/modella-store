import { useState, useCallback } from "react";
import { useVentasStore } from "@/store/ventasStore";
import { ReporteService } from "@/core/services/ReporteService";
import { TipoReporte } from "@/types";

const service = new ReporteService();
export function useReporte() {
  const [generando, setGenerando] = useState<TipoReporte|null>(null);
  const [error, setError] = useState<string|null>(null);
  const { ventas, resumen } = useVentasStore();
  const generar = useCallback(async (tipo: TipoReporte) => {
    setGenerando(tipo); setError(null);
    try {
      await service.generar(tipo, { ventas, resumen, config: {
        titulo:"Reporte de Ventas — Modella Store", subtitulo:"Analisis comercial",
        desde:ventas.at(0)?.fecha??"2026-01-01",
        hasta:ventas.at(-1)?.fecha??new Date().toISOString().substring(0,10),
        generadoPor:"Sistema de Reportes v1.0",
      }});
    } catch(e) { setError(e instanceof Error ? e.message : "Error generando reporte"); }
    finally { setGenerando(null); }
  }, [ventas, resumen]);
  return { generar, generando, error };
}
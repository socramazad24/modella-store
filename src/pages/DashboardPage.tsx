import { KPICards }        from "@/components/dashboard/KPICards";
import { GraficasVentas }  from "@/components/dashboard/GraficasVentas";
import { BotonesDescarga } from "@/components/dashboard/BotonesDescarga";
import { TablaVentas }     from "@/components/dashboard/TablaVentas";
import { useVentasStore }  from "@/store/ventasStore";
export function DashboardPage() {
  const { resetear } = useVentasStore();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-2xl font-bold text-white">📊 Dashboard de Ventas</h2>
          <p className="text-slate-400 text-sm mt-0.5">Modella Store — Mayo 2026</p></div>
        <button onClick={resetear} className="btn-secondary text-xs">↺ Resetear datos</button>
      </div>
      <KPICards/><BotonesDescarga/><GraficasVentas/><TablaVentas/>
    </div>
  );
}
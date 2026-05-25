import { FormularioVenta } from "@/components/ventas/FormularioVenta";
import { ImportarCSV }     from "@/components/ventas/ImportarCSV";
export function IngresarPage() {
  return (
    <div className="flex flex-col gap-6">
      <div><h2 className="text-2xl font-bold text-white">➕ Ingresar Ventas</h2>
        <p className="text-slate-400 text-sm mt-0.5">Los registros se agregan al dashboard y reportes en tiempo real.</p></div>
      <FormularioVenta/><ImportarCSV/>
    </div>
  );
}
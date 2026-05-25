import { useState } from "react";
import "./styles/globals.css";
import { Header }        from "@/components/layout/Header";
import { DashboardPage } from "@/pages/DashboardPage";
import { IngresarPage }  from "@/pages/IngresarPage";
type Tab = "dashboard"|"ingresar";
export default function App() {
  const [tab, setTab] = useState<Tab>("dashboard");
  return (
    <div className="min-h-screen bg-slate-950">
      <Header tab={tab} onChange={setTab}/>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {tab==="dashboard" ? <DashboardPage/> : <IngresarPage/>}
      </main>
    </div>
  );
}
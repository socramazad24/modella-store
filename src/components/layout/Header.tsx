interface Props { tab:"dashboard"|"ingresar"; onChange:(t:"dashboard"|"ingresar")=>void; }
export function Header({ tab, onChange }: Props) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 px-6 py-3 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">👗</span>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">Modella Store</h1>
            <p className="text-xs text-purple-400">Reportes de Ventas</p>
          </div>
        </div>
        <nav className="flex gap-1 bg-slate-800 p-1 rounded-xl">
          {([["dashboard","📊 Dashboard"],["ingresar","➕ Ingresar Venta"]] as const).map(([id,label])=>(
            <button key={id} onClick={()=>onChange(id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${tab===id?"bg-purple-600 text-white":"text-slate-400 hover:text-white"}`}>
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
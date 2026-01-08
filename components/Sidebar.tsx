
import React from 'react';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Library, 
  Table2, 
  Settings, 
  Shirt,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Panel de Control', icon: LayoutDashboard, active: true },
  { id: 'collections', label: 'Colecciones', icon: FolderOpen },
  { id: 'library', label: 'Biblioteca de Materiales', icon: Library },
  { id: 'sheets', label: 'Google Sheets', icon: Table2 },
  { id: 'settings', label: 'Configuración', icon: Settings },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 rounded-lg bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
          <Shirt className="size-6" />
        </div>
        <h1 className="text-lg font-bold tracking-tight text-slate-900">TechPacker</h1>
      </div>

      <nav className="flex-1 px-4 flex flex-col gap-1 py-4">
        {navItems.map((item) => (
          <a
            key={item.id}
            href="#"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
              item.active 
              ? 'bg-primary text-white shadow-md shadow-primary/20' 
              : 'text-slate-500 hover:bg-slate-100 hover:text-primary'
            }`}
          >
            <item.icon className={`size-5 transition-transform ${!item.active && 'group-hover:scale-110'}`} />
            <span className="text-sm font-medium">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors group">
          <div 
            className="size-10 rounded-full bg-slate-200 bg-cover bg-center border-2 border-transparent group-hover:border-primary/20 transition-all"
            style={{ backgroundImage: 'url("https://picsum.photos/seed/sarah/100/100")' }}
          />
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">Sarah Jenkins</p>
            <p className="text-xs text-slate-500 truncate">Diseñadora Principal</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

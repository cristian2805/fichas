
import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronRight, 
  Plus,
  LayoutGrid
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import ItemCard from './components/ItemCard';
import { INITIAL_ITEMS } from './constants';
import { FilterType, SyncStatus } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('Todo');

  const filteredItems = useMemo(() => {
    return INITIAL_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           item.sku.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (activeFilter === 'Todo') return matchesSearch;
      if (activeFilter === 'Sincronizado') return matchesSearch && item.status === SyncStatus.SYNCED;
      if (activeFilter === 'Pendiente') return matchesSearch && item.status === SyncStatus.PENDING;
      if (activeFilter === 'Errores') return matchesSearch && item.status === SyncStatus.ERROR;
      return matchesSearch;
    });
  }, [searchTerm, activeFilter]);

  const filters: FilterType[] = ['Todo', 'Sincronizado', 'Pendiente', 'Errores'];

  return (
    <div className="flex h-screen w-full bg-background-light overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="w-full px-8 py-6 bg-background-light z-10 shrink-0">
          <div className="flex items-center gap-2 mb-6 text-sm">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors">Panel</a>
            <ChevronRight className="size-4 text-slate-300" />
            <span className="text-slate-900 font-semibold">Colección Verano 2024</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-1 w-full lg:w-auto gap-4 items-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="size-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border-none rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-primary shadow-sm"
                  placeholder="Buscar estilo #, nombre, o SKU..."
                />
              </div>
              
              <div className="hidden md:flex gap-1 bg-slate-200/50 p-1 rounded-full">
                {filters.map(filter => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      activeFilter === filter 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <button className="flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-primary/30 transition-all active:scale-95 whitespace-nowrap">
              <Plus className="size-5" />
              <span className="font-bold text-sm">Crear Nueva Ficha</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-12 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {filteredItems.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
            
            <div className="group border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-8 min-h-[300px] cursor-pointer hover:border-primary hover:bg-primary/5 transition-all duration-300">
              <div className="size-14 rounded-full bg-white flex items-center justify-center mb-4 transition-all shadow-sm group-hover:shadow-md group-hover:scale-110">
                <Plus className="size-7 text-slate-300 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-bold text-slate-500 group-hover:text-primary transition-colors text-lg">Crear Nueva</h3>
              <p className="text-xs text-slate-400 text-center mt-2 max-w-[150px]">
                Iniciar nueva ficha o importar de biblioteca
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

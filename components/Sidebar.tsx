
import React from 'react';
import { ColorFamily } from '../types';

interface SidebarProps {
  families: ColorFamily[];
  activeId: string;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ families, activeId, onSelect, onAdd, onDelete }) => {
  return (
    <aside className="w-64 border-r border-border-dark bg-panel-dark flex flex-col shrink-0">
      <div className="p-4 border-b border-border-dark flex justify-between items-center">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500">Color Families</h2>
        <span className="material-symbols-outlined text-slate-500 hover:text-white cursor-pointer">filter_list</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {families.map(family => (
          <div 
            key={family.id}
            onClick={() => onSelect(family.id)}
            className={`group flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition ${
              family.id === activeId 
                ? 'bg-primary/10 border border-primary/20 text-primary' 
                : 'hover:bg-white/5 text-slate-400 hover:text-slate-100'
            }`}
          >
            <span className={`material-symbols-outlined cursor-grab ${family.id === activeId ? 'text-primary/40' : 'text-slate-700'}`}>drag_indicator</span>
            <p className={`flex-1 text-sm ${family.id === activeId ? 'font-semibold' : 'font-medium'}`}>{family.name}</p>
            <div className={`flex gap-1 opacity-0 group-hover:opacity-100 transition`}>
              <span className="material-symbols-outlined text-sm hover:bg-white/10 rounded p-0.5">content_copy</span>
              <span 
                className="material-symbols-outlined text-sm hover:bg-white/10 rounded p-0.5"
                onClick={(e) => { e.stopPropagation(); onDelete(family.id); }}
              >
                delete
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border-dark">
        <button 
          onClick={onAdd}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition shadow-lg shadow-primary/10"
        >
          <span className="material-symbols-outlined">add</span>
          Add Family
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

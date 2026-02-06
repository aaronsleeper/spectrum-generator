
import React from 'react';
import { OklchColor } from '../types';

interface HeaderProps {
  spectrum: OklchColor[];
}

const Header: React.FC<HeaderProps> = ({ spectrum }) => {
  return (
    <header className="h-16 border-b border-border-dark flex items-center bg-panel-dark px-4 shrink-0">
      <div className="flex items-center gap-2 mr-8">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">O</div>
        <span className="font-bold tracking-tight text-lg">OKLCH.gen</span>
      </div>
      
      <div className="flex-1 flex h-full items-center gap-px px-4 overflow-x-auto">
        <div className="h-10 w-full flex rounded-md overflow-hidden border border-border-dark">
          {spectrum.map((color, i) => {
            const isBase = i === Math.floor(spectrum.length / 2);
            return (
              <div 
                key={i} 
                className={`flex-1 h-full relative group transition-all duration-200 hover:z-20 hover:scale-y-110 ${isBase ? 'ring-2 ring-white/50 z-10' : ''}`}
                style={{ backgroundColor: color.hex }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <span className="text-[10px] font-bold text-white bg-black/50 px-1 rounded shadow-sm">{color.hex}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-4 ml-8">
        <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
          <span className="material-symbols-outlined">share</span>
          Share
        </button>
        <div className="w-px h-6 bg-border-dark"></div>
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/40">
          <span className="material-symbols-outlined text-primary" style={{ fontSize: 16 }}>person</span>
        </div>
      </div>
    </header>
  );
};

export default Header;

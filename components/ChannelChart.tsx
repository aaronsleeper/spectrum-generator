
import React from 'react';

interface ChannelChartProps {
  label: string;
  short: string;
  data: number[];
  maxValue: number;
  unit: string;
  locked: boolean;
  onToggleLock: () => void;
}

const ChannelChart: React.FC<ChannelChartProps> = ({ label, short, data, maxValue, unit, locked, onToggleLock }) => {
  const baseIdx = Math.floor(data.length / 2);

  return (
    <div className="flex flex-col h-full p-6 overflow-hidden relative group">
      {/* Header section - ensured to be above the overlay for interaction */}
      <div className="flex items-center justify-between mb-8 shrink-0 relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center font-bold bg-white/5 border border-white/10 rounded text-slate-300">
            {short}
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-100 uppercase tracking-widest leading-none">{label}</h3>
            <span className="text-[10px] font-bold text-slate-600 tracking-tighter uppercase">Channel Visualization</span>
          </div>
        </div>
        <button 
          onClick={onToggleLock}
          title={locked ? "Unlock Channel" : "Lock Channel"}
          className={`w-8 h-8 flex items-center justify-center rounded transition-all active:scale-95 ${
            locked ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-white/5 text-slate-600 hover:text-slate-300'
          }`}
        >
          <span className="material-symbols-outlined !text-[18px]">
            {locked ? 'lock' : 'lock_open'}
          </span>
        </button>
      </div>

      {/* Main Bar Chart Area - This takes all remaining space */}
      <div className="flex-1 flex items-end justify-between px-2 gap-2 relative min-h-0 border-b border-white/5 pb-2">
        {data.map((val, i) => {
          const isBase = i === baseIdx;
          const height = (val / maxValue) * 100;
          return (
            <div 
              key={i} 
              className="flex-1 flex flex-col items-center justify-end h-full group/bar relative"
            >
              <div 
                className={`w-full rounded-t-sm transition-all duration-500 relative ${
                  isBase 
                    ? 'bg-primary ring-2 ring-primary/30 shadow-[0_0_15px_rgba(19,127,236,0.3)]' 
                    : 'bg-white/10 group-hover/bar:bg-white/20'
                }`}
                style={{ height: `${Math.max(2, height)}%` }}
              >
                {isBase && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    <span className="text-[9px] font-black text-primary tracking-widest uppercase mb-1 drop-shadow-lg">Base</span>
                    <div className="w-1 h-3 bg-primary rounded-full"></div>
                  </div>
                )}
                
                {/* Tooltip on hover */}
                {!locked && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap border border-white/10">
                    {val.toFixed(2)}{unit}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Backdrop Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 py-2">
          <div className="border-t border-dashed border-white/20 w-full h-px"></div>
          <div className="border-t border-dashed border-white/20 w-full h-px"></div>
          <div className="border-t border-dashed border-white/20 w-full h-px"></div>
          <div className="border-t border-dashed border-white/20 w-full h-px"></div>
        </div>
      </div>

      <div className="mt-4 flex justify-between items-center text-[10px] font-mono font-black text-slate-700 uppercase tracking-widest shrink-0">
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-slate-800"></span>
          0{unit}
        </span>
        <span className="px-2 py-0.5 bg-white/5 rounded border border-white/5 text-slate-500">
          Linear Distribution
        </span>
        <span className="flex items-center gap-1">
          {maxValue}{unit}
          <span className="w-1 h-1 rounded-full bg-slate-800"></span>
        </span>
      </div>

      {/* Locked Overlay - Adjusted z-index and pointer interaction */}
      {locked && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center">
          <div className="bg-panel-dark border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl">
            <span className="material-symbols-outlined text-primary !text-[16px]">lock</span>
            <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">Channel Locked</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChannelChart;

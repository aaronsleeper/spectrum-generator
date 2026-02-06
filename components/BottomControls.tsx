
import React from 'react';
import { ColorFamily, CurveType } from '../types';

interface BottomControlsProps {
  family: ColorFamily;
  onUpdate: (updates: Partial<ColorFamily>) => void;
  onUpdateParams: (updates: Partial<ColorFamily['params']>) => void;
  onExport: () => void;
  exportOptions: { cssVars: boolean; tailwind: boolean; figma: boolean };
  onUpdateExport: (key: 'cssVars' | 'tailwind' | 'figma', val: boolean) => void;
}

const BottomControls: React.FC<BottomControlsProps> = ({ 
  family, 
  onUpdate, 
  onUpdateParams, 
  onExport, 
  exportOptions,
  onUpdateExport 
}) => {
  return (
    <div className="h-72 flex bg-panel-dark divide-x divide-border-dark shrink-0">
      {/* Left Config: Core Settings */}
      <div className="w-72 p-6 flex flex-col justify-center gap-8">
        <div>
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-4">Sample Density</label>
          <div className="flex items-center gap-4">
            <div className="flex-1 relative flex items-center">
              <input 
                type="range" 
                className="w-full accent-primary h-1 bg-white/5 rounded-lg appearance-none cursor-pointer" 
                min="2" max="24" 
                value={family.numShades}
                onChange={(e) => onUpdate({ numShades: parseInt(e.target.value) })}
              />
            </div>
            <span className="text-xs font-mono font-black text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded w-10 text-center">{family.numShades}</span>
          </div>
        </div>
        
        <div>
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-4">Reference Anchor</label>
          <div className="relative group">
            <input 
              type="color" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              value={family.baseHex}
              onChange={(e) => onUpdate({ baseHex: e.target.value })}
            />
            <div 
              className="w-full h-12 rounded-lg border border-white/10 flex items-center px-4 justify-between transition group-hover:border-primary/50 bg-black/20"
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-md shadow-inner border border-white/20" style={{ backgroundColor: family.baseHex }}></div>
                <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-widest">{family.baseHex}</span>
              </div>
              <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors" style={{ fontSize: 18 }}>edit</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle: Math Engine */}
      <div className="flex-1 flex flex-col">
        <div className="flex border-b border-border-dark bg-black/10">
          {Object.values(CurveType).map((type) => (
            <button 
              key={type}
              onClick={() => onUpdate({ curveType: type })}
              className={`flex-1 py-3 text-[10px] font-black tracking-widest transition-all uppercase border-r border-border-dark last:border-r-0 ${
                family.curveType === type 
                  ? 'bg-primary/5 text-primary' 
                  : 'text-slate-600 hover:text-slate-400 hover:bg-white/5'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        
        <div className="flex-1 p-6 flex gap-10 items-center">
          <div className="flex-1">
            <div className="bg-black/30 p-8 rounded-2xl border border-white/5 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary/20"></div>
              <div className="font-mono text-2xl text-slate-100 mb-2 tracking-tight">
                f(x) = <span className="text-primary">{family.params.a.toFixed(2)}</span>x<sup><span className="text-primary/70">{family.params.k.toFixed(2)}</span></sup> + <span className="text-primary/50">{family.params.c.toFixed(2)}</span>
              </div>
              <div className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Processing mathematical model</div>
            </div>
          </div>

          <div className="w-64 space-y-4">
            <ParamSlider label="a" value={family.params.a} min={0} max={2} step={0.01} onChange={(v) => onUpdateParams({ a: v })} />
            <ParamSlider label="k" value={family.params.k} min={0.1} max={3} step={0.01} onChange={(v) => onUpdateParams({ k: v })} />
            <ParamSlider label="d" value={family.params.d} min={-0.5} max={0.5} step={0.01} onChange={(v) => onUpdateParams({ d: v })} />
            <ParamSlider label="c" value={family.params.c} min={0} max={1} step={0.01} onChange={(v) => onUpdateParams({ c: v })} />
          </div>
        </div>
      </div>

      {/* Right: Export Pipeline */}
      <div className="w-80 p-6 flex flex-col justify-between bg-black/5">
        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1">Export Config</label>
          <ExportCheckbox 
            label="Create CSS Variables" 
            checked={exportOptions.cssVars} 
            onChange={v => onUpdateExport('cssVars', v)} 
          />
          <ExportCheckbox 
            label="Include Tailwind Config" 
            checked={exportOptions.tailwind} 
            onChange={v => onUpdateExport('tailwind', v)} 
          />
          <ExportCheckbox 
            label="Export as Figma Tokens" 
            checked={exportOptions.figma} 
            onChange={v => onUpdateExport('figma', v)} 
          />
        </div>
        
        <button 
          onClick={onExport}
          className="w-full h-14 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined !text-[20px]">file_download</span>
          Generate Package
        </button>
      </div>
    </div>
  );
};

const ParamSlider: React.FC<{ label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }> = ({ label, value, min, max, step, onChange }) => (
  <div className="flex items-center gap-4 group">
    <span className="text-[10px] font-black w-4 text-slate-500 group-hover:text-primary transition-colors uppercase">{label}</span>
    <input 
      type="range" 
      className="flex-1 accent-primary h-1 bg-white/5 rounded-lg appearance-none cursor-pointer"
      min={min} max={max} step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
    />
    <span className="text-[10px] font-mono font-bold w-10 text-right text-slate-400">{value.toFixed(2)}</span>
  </div>
);

const ExportCheckbox: React.FC<{ label: string; checked: boolean; onChange: (v: boolean) => void }> = ({ label, checked, onChange }) => (
  <div 
    className="flex items-center gap-3 group cursor-pointer"
    onClick={() => onChange(!checked)}
  >
    <div className={`w-5 h-5 rounded border transition-all flex items-center justify-center ${checked ? 'border-primary bg-primary shadow-[0_0_10px_rgba(19,127,236,0.2)]' : 'border-white/10 bg-white/5'}`}>
      {checked && <span className="material-symbols-outlined text-white !text-[12px] !font-black">check</span>}
    </div>
    <span className={`text-[11px] font-bold uppercase tracking-wider transition-colors ${checked ? 'text-slate-200' : 'text-slate-600'}`}>{label}</span>
  </div>
);

export default BottomControls;

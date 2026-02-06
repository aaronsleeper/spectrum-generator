
import React, { useState, useMemo } from 'react';
import { ColorFamily, CurveType } from './types';
import { generateSpectrum, getCssVariables } from './services/colorLogic';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChannelChart from './components/ChannelChart';
import BottomControls from './components/BottomControls';

const INITIAL_FAMILIES: ColorFamily[] = [
  {
    id: '1',
    name: 'Primary Blue',
    baseHex: '#137fec',
    numShades: 12,
    curveType: CurveType.QUADRATIC,
    params: { a: 0.85, k: 1.22, d: 0.00, c: 0.10 },
    lockedChannels: { l: false, c: true, h: false }
  },
  {
    id: '2',
    name: 'Neutral Gray',
    baseHex: '#64748b',
    numShades: 12,
    curveType: CurveType.LINEAR,
    params: { a: 1, k: 1, d: 0, c: 0 },
    lockedChannels: { l: false, c: false, h: false }
  }
];

const App: React.FC = () => {
  const [families, setFamilies] = useState<ColorFamily[]>(INITIAL_FAMILIES);
  const [activeFamilyId, setActiveFamilyId] = useState<string>(INITIAL_FAMILIES[0].id);
  const [exportOptions, setExportOptions] = useState({
    cssVars: true,
    tailwind: false,
    figma: false
  });

  const activeFamily = useMemo(() => 
    families.find(f => f.id === activeFamilyId) || families[0],
    [families, activeFamilyId]
  );

  const spectrum = useMemo(() => 
    generateSpectrum(activeFamily),
    [activeFamily]
  );

  const handleUpdateFamily = (updates: Partial<ColorFamily>) => {
    setFamilies(prev => prev.map(f => f.id === activeFamilyId ? { ...f, ...updates } : f));
  };

  const handleUpdateParams = (updates: Partial<ColorFamily['params']>) => {
    handleUpdateFamily({ params: { ...activeFamily.params, ...updates } });
  };

  const handleExport = () => {
    const css = getCssVariables(spectrum, activeFamily.name);
    alert("Exported CSS Variables:\n\n" + css);
  };

  return (
    <div className="flex flex-col h-full w-full">
      <Header spectrum={spectrum} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          families={families} 
          activeId={activeFamilyId} 
          onSelect={setActiveFamilyId}
          onAdd={() => {
            const newFam: ColorFamily = {
              id: Date.now().toString(),
              name: 'New Color',
              baseHex: '#3b82f6',
              numShades: 12,
              curveType: CurveType.QUADRATIC,
              params: { a: 1, k: 1, d: 0, c: 0 },
              lockedChannels: { l: false, c: false, h: false }
            };
            setFamilies(prev => [...prev, newFam]);
            setActiveFamilyId(newFam.id);
          }}
          onDelete={(id) => {
            if (families.length <= 1) return;
            setFamilies(prev => prev.filter(f => f.id !== id));
            if (activeFamilyId === id) setActiveFamilyId(families[0].id);
          }}
        />

        <main className="flex-1 flex flex-col overflow-hidden bg-background-dark">
          {/* Charts Section: This should grow to fill remaining vertical space */}
          <div className="flex-1 grid grid-cols-3 divide-x divide-border-dark overflow-hidden border-b border-border-dark">
            <ChannelChart 
              label="Luminescence" 
              short="L" 
              data={spectrum.map(s => s.l)} 
              maxValue={1} 
              unit="%" 
              locked={activeFamily.lockedChannels.l}
              onToggleLock={() => handleUpdateFamily({ 
                lockedChannels: { ...activeFamily.lockedChannels, l: !activeFamily.lockedChannels.l } 
              })}
            />
            <ChannelChart 
              label="Chroma" 
              short="C" 
              data={spectrum.map(s => s.c)} 
              maxValue={0.4} 
              unit="" 
              locked={activeFamily.lockedChannels.c}
              onToggleLock={() => handleUpdateFamily({ 
                lockedChannels: { ...activeFamily.lockedChannels, c: !activeFamily.lockedChannels.c } 
              })}
            />
            <ChannelChart 
              label="Hue" 
              short="H" 
              data={spectrum.map(s => s.h)} 
              maxValue={360} 
              unit="°" 
              locked={activeFamily.lockedChannels.h}
              onToggleLock={() => handleUpdateFamily({ 
                lockedChannels: { ...activeFamily.lockedChannels, h: !activeFamily.lockedChannels.h } 
              })}
            />
          </div>

          <BottomControls 
            family={activeFamily}
            onUpdate={handleUpdateFamily}
            onUpdateParams={handleUpdateParams}
            onExport={handleExport}
            exportOptions={exportOptions}
            onUpdateExport={(key, val) => setExportOptions(prev => ({ ...prev, [key]: val }))}
          />
        </main>
      </div>

      <footer className="h-8 border-t border-border-dark bg-panel-dark px-4 flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-slate-600 shrink-0">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 
            ENGINE READY
          </span>
          <span>OKLCH v2.4.1</span>
        </div>
        <div className="flex gap-4">
          <span>SCALE: LOGARITHMIC</span>
          <span className="text-slate-400">WORKING ON "{activeFamily.name.toUpperCase()}"</span>
        </div>
      </footer>
    </div>
  );
};

export default App;

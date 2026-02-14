
import React, { useState } from 'react';

const SHAPES = [
  { id: 'sq', label: '▣', name: 'Square' },
  { id: 'tr', label: '▲', name: 'Triangle' },
  { id: 'ci', label: '●', name: 'Circle' }
];

export const ShapeFitPuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const handlePlace = (slotId: string) => {
    if (!selected) return;
    if (selected === slotId) {
      const next = { ...placed, [slotId]: selected };
      setPlaced(next);
      setSelected(null);
      if (Object.keys(next).length === SHAPES.length) {
        setTimeout(onUnlock, 500);
      }
    } else {
      setSelected(null);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-12">
      <div className="flex gap-8">
        {SHAPES.map(s => (
          <div 
            key={s.id}
            onClick={() => handlePlace(s.id)}
            className={`
              w-16 h-16 rounded-xl border-2 border-dashed flex items-center justify-center text-3xl transition-all
              ${placed[s.id] ? 'bg-cyan-900/40 border-cyan-400 text-cyan-400 border-solid' : 'border-slate-700 text-slate-800'}
            `}
          >
            {placed[s.id] ? s.label : ''}
          </div>
        ))}
      </div>

      <div className="flex gap-4 p-4 bg-slate-900 rounded-2xl border border-slate-800">
        {SHAPES.map(s => (
          !placed[s.id] && (
            <button
              key={s.id}
              onClick={() => setSelected(s.id)}
              className={`
                w-16 h-16 rounded-xl border-2 flex items-center justify-center text-3xl transition-all
                ${selected === s.id ? 'bg-cyan-600 border-white scale-110 shadow-lg' : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-cyan-500'}
              `}
            >
              {s.label}
            </button>
          )
        ))}
      </div>

      <p className="text-[10px] font-mono text-slate-500 uppercase">Match the logic geometry to complete the bridge.</p>
    </div>
  );
};


import React, { useState, useEffect, useMemo } from 'react';

interface Props {
  onUnlock: () => void;
}

interface DigitalObject {
  id: string;
  type: string;
  icon: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
}

const OBJECT_TYPES = [
  { type: 'CORE', icon: '⧉', name: 'Flux Core', color: 'text-cyan-400' },
  { type: 'KEY', icon: '🗝', name: 'Logic Key', color: 'text-amber-400' },
  { type: 'BIT', icon: '◈', name: 'Data Bit', color: 'text-emerald-400' },
  { type: 'NODE', icon: '⌬', name: 'Neural Node', color: 'text-purple-400' },
  { type: 'CHIP', icon: '◰', name: 'Bio Chip', color: 'text-rose-400' },
];

const DECOY_ICONS = ['△', '□', '○', '⬡', '⬢', '⬣', '▽', '◇', '⬧', '⬨', '⬩', '⬪', '⬫', '⬬', '⬭', '▮', '▯'];

export const HiddenObjectPuzzle: React.FC<Props> = ({ onUnlock }) => {
  const [foundIds, setFoundIds] = useState<Set<string>>(new Set());
  const [targetIndices, setTargetIndices] = useState<number[]>([]);
  
  // Generate random objects once
  const sceneObjects = useMemo(() => {
    const objs: DigitalObject[] = [];
    const count = 40;
    
    // Create targets
    const targets: DigitalObject[] = [];
    const selectedTypes = [...OBJECT_TYPES].sort(() => Math.random() - 0.5).slice(0, 3);
    
    selectedTypes.forEach((t, i) => {
      targets.push({
        id: `target-${i}`,
        type: t.type,
        icon: t.icon,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        rotation: Math.random() * 360,
        scale: 1.2 + Math.random() * 0.5,
        color: t.color,
      });
    });

    // Create decoys
    for (let i = 0; i < count; i++) {
      objs.push({
        id: `decoy-${i}`,
        type: 'DECOY',
        icon: DECOY_ICONS[Math.floor(Math.random() * DECOY_ICONS.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        rotation: Math.random() * 360,
        scale: 0.8 + Math.random() * 0.4,
        color: 'text-slate-600 opacity-40',
      });
    }

    return [...objs, ...targets].sort(() => Math.random() - 0.5);
  }, []);

  const targetObjects = useMemo(() => {
    return sceneObjects.filter(obj => obj.id.startsWith('target-'));
  }, [sceneObjects]);

  const handleObjectClick = (obj: DigitalObject) => {
    if (obj.id.startsWith('target-')) {
      const next = new Set(foundIds);
      next.add(obj.id);
      setFoundIds(next);
      
      if (next.size === targetObjects.length) {
        setTimeout(onUnlock, 800);
      }
    }
  };

  const isAllFound = foundIds.size === targetObjects.length;

  return (
    <div className="flex flex-col items-center w-full space-y-6">
      <div className="w-full flex justify-between bg-slate-900/50 p-3 rounded-lg border border-slate-700">
        {targetObjects.map((target) => {
          const isFound = foundIds.has(target.id);
          const typeInfo = OBJECT_TYPES.find(t => t.type === target.type);
          return (
            <div key={target.id} className={`flex items-center space-x-2 transition-all duration-500 ${isFound ? 'opacity-30 scale-90' : 'opacity-100'}`}>
              <span className={`text-xl ${target.color}`}>{target.icon}</span>
              <span className="text-[10px] uppercase font-mono tracking-tighter text-slate-400">
                {typeInfo?.name} {isFound ? '[FOUND]' : '[MISSING]'}
              </span>
            </div>
          );
        })}
      </div>

      <div className="relative w-full h-64 bg-slate-950 border-2 border-slate-800 rounded-xl overflow-hidden cursor-crosshair group">
        {/* Scanning grid background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(rgba(18,24,38,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] animate-scanline" />
        
        {sceneObjects.map((obj) => (
          <button
            key={obj.id}
            onClick={() => handleObjectClick(obj)}
            disabled={foundIds.has(obj.id) || isAllFound}
            style={{
              left: `${obj.x}%`,
              top: `${obj.y}%`,
              transform: `translate(-50%, -50%) rotate(${obj.rotation}deg) scale(${obj.scale})`,
            }}
            className={`
              absolute transition-all duration-300 select-none
              ${obj.id.startsWith('target-') ? 'hover:scale-150 active:scale-90' : 'hover:opacity-60'}
              ${foundIds.has(obj.id) ? 'opacity-0 scale-0 pointer-events-none' : ''}
            `}
          >
            <span className={`text-2xl font-bold ${obj.color}`}>
              {obj.icon}
            </span>
            
            {/* Holographic feedback on targets for game readability */}
            {obj.id.startsWith('target-') && (
              <div className="absolute -inset-2 border border-cyan-500/20 rounded-full animate-ping pointer-events-none hidden group-hover:block" />
            )}
          </button>
        ))}

        {isAllFound && (
          <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center backdrop-blur-[1px] animate-in fade-in duration-500">
            <div className="bg-slate-900 border-2 border-emerald-500 px-6 py-2 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              <span className="text-emerald-500 font-orbitron font-bold uppercase tracking-widest text-sm">Integrity Verified</span>
            </div>
          </div>
        )}
      </div>

      <p className="text-[10px] font-mono text-slate-500 uppercase animate-pulse">
        Scan localized. Extract specific data fragments to bypass thermal shielding.
      </p>

      <style>{`
        @keyframes scanline {
          0% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
        .animate-scanline {
          animation: scanline 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

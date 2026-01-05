
import React from 'react';

interface Center {
  name: string;
  defined: boolean;
}

export const BodyGraph: React.FC<{ centers: Center[] }> = ({ centers }) => {
  const getFill = (name: string) => {
    const center = centers.find(c => c.name.toLowerCase().includes(name.toLowerCase()));
    return center?.defined ? '#fbbf24' : '#1e293b';
  };

  return (
    <div className="relative w-full aspect-[2/3] max-w-[400px] mx-auto bg-slate-900/50 rounded-xl p-8 border border-slate-800 shadow-2xl">
      <svg viewBox="0 0 200 300" className="w-full h-full">
        {/* Head Center */}
        <path d="M100 20 L130 50 L70 50 Z" fill={getFill('head')} stroke="#475569" strokeWidth="2" />
        {/* Ajna Center */}
        <path d="M70 60 L130 60 L120 90 L80 90 Z" fill={getFill('ajna')} stroke="#475569" strokeWidth="2" />
        {/* Throat Center */}
        <rect x="75" y="100" width="50" height="30" fill={getFill('throat')} stroke="#475569" strokeWidth="2" />
        {/* G Center */}
        <rect x="85" y="140" width="30" height="30" transform="rotate(45 100 155)" fill={getFill('g center')} stroke="#475569" strokeWidth="2" />
        {/* Heart Center */}
        <path d="M130 145 L150 155 L135 165 Z" fill={getFill('heart')} stroke="#475569" strokeWidth="2" />
        {/* Spleen */}
        <path d="M50 180 L70 200 L40 220 Z" fill={getFill('spleen')} stroke="#475569" strokeWidth="2" />
        {/* Sacral */}
        <rect x="85" y="200" width="30" height="30" fill={getFill('sacral')} stroke="#475569" strokeWidth="2" />
        {/* Solar Plexus */}
        <path d="M130 180 L160 220 L130 200 Z" fill={getFill('solar')} stroke="#475569" strokeWidth="2" />
        {/* Root */}
        <rect x="85" y="250" width="30" height="30" fill={getFill('root')} stroke="#475569" strokeWidth="2" />
        
        {/* Connections */}
        <line x1="100" y1="50" x2="100" y2="60" stroke="#475569" strokeWidth="1" />
        <line x1="100" y1="90" x2="100" y2="100" stroke="#475569" strokeWidth="1" />
        <line x1="100" y1="130" x2="100" y2="140" stroke="#475569" strokeWidth="1" />
      </svg>
      <div className="absolute top-2 left-2 text-[10px] text-slate-500 font-cinzel tracking-widest uppercase">Human Design Matrix</div>
    </div>
  );
};

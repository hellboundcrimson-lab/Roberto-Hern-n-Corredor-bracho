
import React from 'react';
import { EsotericPlanet } from '../types';

interface EsotericWheelProps {
  planets: EsotericPlanet[];
  risingSign: string;
}

const ZODIAC_SIGNS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const RAY_COLORS = {
  1: '#ff4444', // Red - Will
  2: '#4444ff', // Blue - Love
  3: '#fbbf24', // Yellow - Intelligence
  4: '#44ff44', // Green - Harmony
  5: '#ff9944', // Orange - Knowledge
  6: '#ff44ff', // Rose/Ruby - Devotion
  7: '#9944ff'  // Violet - Order
};

export const EsotericWheel: React.FC<EsotericWheelProps> = ({ planets, risingSign }) => {
  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto group">
      <svg viewBox="0 0 240 240" className="w-full h-full transform rotate-[-90deg]">
        {/* Outer Zodiac Ring */}
        <circle cx="120" cy="120" r="118" fill="none" stroke="rgba(251, 191, 36, 0.1)" strokeWidth="1" />
        {ZODIAC_SIGNS.map((sign, i) => {
          const angle = i * 30;
          const rad = (angle * Math.PI) / 180;
          return (
            <g key={sign}>
              <line 
                x1={120 + 90 * Math.cos(rad)} y1={120 + 90 * Math.sin(rad)}
                x2={120 + 120 * Math.cos(rad)} y2={120 + 120 * Math.sin(rad)}
                stroke="rgba(251, 191, 36, 0.2)" strokeWidth="0.5"
              />
              <text
                x={120 + 108 * Math.cos((angle + 15) * Math.PI / 180)}
                y={120 + 108 * Math.sin((angle + 15) * Math.PI / 180)}
                fill="#fbbf24" fontSize="8" textAnchor="middle" dominantBaseline="middle"
                transform={`rotate(90, ${120 + 108 * Math.cos((angle + 15) * Math.PI / 180)}, ${120 + 108 * Math.sin((angle + 15) * Math.PI / 180)})`}
                className="opacity-60"
              >
                {sign}
              </text>
            </g>
          );
        })}

        {/* Hemisphere Axes */}
        <line x1="20" y1="120" x2="220" y2="120" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2,2" />
        <line x1="120" y1="20" x2="120" y2="220" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2,2" />

        {/* Planets Placement */}
        {planets.map((p, idx) => {
          const angle = (p.house * 30 - 15 + (p.degree % 30)) * (Math.PI / 180);
          const r = p.isSacred ? 75 : 55;
          const color = p.rayColor || (RAY_COLORS as any)[p.associatedRay] || '#fff';
          
          return (
            <g key={`${p.name}-${idx}`} className="cursor-help">
              <title>{p.name} - Rayo {p.associatedRay} - {p.isSacred ? 'Sagrado' : 'No Sagrado'}</title>
              {/* Connection to center */}
              <line 
                x1="120" y1="120" 
                x2={120 + r * Math.cos(angle)} y2={120 + r * Math.sin(angle)} 
                stroke={color} strokeWidth="0.5" opacity="0.2"
              />
              {/* Planet point */}
              <circle 
                cx={120 + r * Math.cos(angle)} cy={120 + r * Math.sin(angle)} 
                r={p.isSacred ? 4 : 3} 
                fill={color} 
                className="animate-pulse shadow-lg"
              />
              {/* Outer halo for sacred planets */}
              {p.isSacred && (
                <circle 
                  cx={120 + r * Math.cos(angle)} cy={120 + r * Math.sin(angle)} 
                  r="7" fill="none" stroke={color} strokeWidth="0.5" opacity="0.3"
                />
              )}
            </g>
          );
        })}

        {/* Soul Core */}
        <circle cx="120" cy="120" r="35" fill="rgba(15, 23, 42, 0.8)" stroke="#fbbf24" strokeWidth="1" />
        <text 
          x="120" y="125" fill="#fbbf24" fontSize="10" textAnchor="middle"
          transform="rotate(90, 120, 120)"
          className="font-cinzel tracking-widest uppercase opacity-80"
        >
          Anima
        </text>
      </svg>
      
      {/* Legend overlays */}
      <div className="absolute top-0 left-0 text-[8px] font-cinzel text-slate-500 uppercase tracking-widest bg-black/40 p-2 rounded">
        Eje del Horizonte (Encarnación)
      </div>
    </div>
  );
};

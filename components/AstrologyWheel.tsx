
import React from 'react';

interface PlanetData {
  sign: string;
  house: number;
  degree: number;
}

interface FullPlanet extends PlanetData {
  name: string;
  symbol?: string;
}

interface AstrologyWheelProps {
  planets: FullPlanet[];
  sacredPlanets?: FullPlanet[];
  asteroids?: FullPlanet[];
  rising: string;
  sun: PlanetData;
  moon: PlanetData;
  mercury: PlanetData;
  venus: PlanetData;
  saturn: PlanetData;
}

const ZODIAC_SIGNS = [
  '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'
];

const SIGN_COLORS = [
  '#ef4444', '#10b981', '#fbbf24', '#3b82f6', '#ef4444', '#10b981', '#fbbf24', '#3b82f6', '#ef4444', '#10b981', '#fbbf24', '#3b82f6'
];

export const AstrologyWheel: React.FC<AstrologyWheelProps> = ({ planets, sacredPlanets = [], asteroids = [], rising, sun, moon, mercury, venus, saturn }) => {
  
  const mainPlanets: FullPlanet[] = [
    { ...sun, name: 'Sun' },
    { ...moon, name: 'Moon' },
    { ...mercury, name: 'Mercury' },
    { ...venus, name: 'Venus' },
    { ...saturn, name: 'Saturn' }
  ];

  const otherPlanets = planets.filter(p => !['Sun', 'Moon', 'Mercury', 'Venus', 'Saturn'].includes(p.name));
  const allPlanets = [...mainPlanets, ...otherPlanets];

  return (
    <div className="relative w-full aspect-square max-w-[550px] mx-auto bg-[#0a0f1d] rounded-full p-4 border border-slate-700 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 240 240" className="w-full h-full transform rotate-[-90deg]">
        <defs>
          <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0a0f1d" />
          </radialGradient>
        </defs>

        <circle cx="120" cy="120" r="115" fill="#111827" stroke="#334155" strokeWidth="1" />
        
        {ZODIAC_SIGNS.map((sign, i) => {
          const startAngle = i * 30;
          const endAngle = (i + 1) * 30;
          const x1 = 120 + 115 * Math.cos((startAngle * Math.PI) / 180);
          const y1 = 120 + 115 * Math.sin((startAngle * Math.PI) / 180);
          const x2 = 120 + 115 * Math.cos((endAngle * Math.PI) / 180);
          const y2 = 120 + 115 * Math.sin((endAngle * Math.PI) / 180);
          
          return (
            <g key={sign}>
              <path 
                d={`M 120 120 L ${x1} ${y1} A 115 115 0 0 1 ${x2} ${y2} Z`} 
                fill="none" 
                stroke="#1e293b" 
                strokeWidth="0.5"
              />
              <text 
                x={120 + 105 * Math.cos(((startAngle + 15) * Math.PI) / 180)} 
                y={120 + 105 * Math.sin(((startAngle + 15) * Math.PI) / 180)} 
                fill={SIGN_COLORS[i]} 
                fontSize="10" 
                textAnchor="middle" 
                dominantBaseline="middle"
                transform={`rotate(90, ${120 + 105 * Math.cos(((startAngle + 15) * Math.PI) / 180)}, ${120 + 105 * Math.sin(((startAngle + 15) * Math.PI) / 180)})`}
                className="font-serif opacity-80"
              >
                {sign}
              </text>
            </g>
          );
        })}

        <circle cx="120" cy="120" r="85" fill="url(#centerGrad)" stroke="#334155" strokeWidth="1" />
        
        {/* HEMISPHERE AXES */}
        <line x1="120" y1="35" x2="120" y2="205" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4,2" opacity="0.4" />
        <line x1="35" y1="120" x2="205" y2="120" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4,2" opacity="0.4" />

        {/* Regular Planets */}
        {allPlanets.map((p, idx) => {
          if (!p) return null;
          const angle = (p.house * 30 - 30 + (p.degree || 0)) * (Math.PI / 180);
          const r = 95;
          const symbolMap: {[key: string]: string} = {
            'Sun': '☉', 'Moon': '☽', 'Mercury': '☿', 'Venus': '♀', 'Mars': '♂', 
            'Jupiter': '♃', 'Saturn': '♄', 'Uranus': '♅', 'Neptune': '♆', 'Pluto': '♇'
          };
          
          return (
            <g key={`${p.name}-${idx}`}>
              <circle cx={120 + r * Math.cos(angle)} cy={120 + r * Math.sin(angle)} r="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="0.5" />
              <text 
                x={120 + r * Math.cos(angle)} y={120 + r * Math.sin(angle)} 
                fill="#f8fafc" fontSize="8" textAnchor="middle" dominantBaseline="middle"
                transform={`rotate(90, ${120 + r * Math.cos(angle)}, ${120 + r * Math.sin(angle)})`}
              >
                {symbolMap[p.name] || p.name[0]}
              </text>
            </g>
          );
        })}

        {/* Sacred Planets (Inner Circle) */}
        {sacredPlanets.map((p, idx) => {
          const angle = (p.house * 30 - 30 + (p.degree || 0)) * (Math.PI / 180);
          const r = 75;
          const sacredSymbols: {[key: string]: string} = {
            'Vulcano': '⚒', 'Tierra': '⊕', 'Vulcan': '⚒', 'Earth': '⊕', 'Urano': '♅', 'Mercurio': '☿', 'Saturno': '♄', 'Venus': '♀'
          };
          return (
            <g key={`sacred-${idx}`}>
              <circle cx={120 + r * Math.cos(angle)} cy={120 + r * Math.sin(angle)} r="5" fill="#1e1b4b" stroke="#3b82f6" strokeWidth="0.5" />
              <text 
                x={120 + r * Math.cos(angle)} y={120 + r * Math.sin(angle)} 
                fill="#60a5fa" fontSize="6" textAnchor="middle" dominantBaseline="middle"
                transform={`rotate(90, ${120 + r * Math.cos(angle)}, ${120 + r * Math.sin(angle)})`}
              >
                {sacredSymbols[p.name] || p.symbol || p.name[0]}
              </text>
            </g>
          );
        })}

        <circle cx="120" cy="120" r="4" fill="#fbbf24" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-amber-500/10 text-[60px] font-cinzel select-none uppercase">Spiritus</div>
      </div>
    </div>
  );
};

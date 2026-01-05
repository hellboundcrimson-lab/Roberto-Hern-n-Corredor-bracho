
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface RayData {
  name: string;
  value: number;
  label: string;
}

export const RaysDistribution: React.FC<{ data: RayData[] }> = ({ data }) => {
  const COLORS = ['#ef4444', '#3b82f6', '#fbbf24', '#ffffff', '#8b5cf6', '#10b981', '#6d28d9'];

  return (
    <div className="w-full h-64 bg-slate-900/50 rounded-xl p-4 border border-slate-800">
      <h3 className="text-slate-400 font-cinzel text-xs mb-4 uppercase tracking-widest">Ray Intensities</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical">
          <XAxis type="number" hide />
          <YAxis dataKey="label" type="category" width={100} tick={{ fill: '#94a3b8', fontSize: 10 }} />
          <Tooltip 
            cursor={{ fill: '#1e293b' }}
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', color: '#f8fafc' }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} fillOpacity={0.8} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

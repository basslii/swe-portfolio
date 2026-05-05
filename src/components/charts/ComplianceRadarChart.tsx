'use client';

import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Tooltip,
} from 'recharts';
import { complianceData } from '@/data/metrics';

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-lg px-3 py-2 border border-white/10 text-xs">
      <p className="font-semibold text-white">{payload[0]?.value}%</p>
    </div>
  );
};

export function ComplianceRadarChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={complianceData} margin={{ top: 0, right: 20, bottom: 0, left: 20 }}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis
          dataKey="area"
          tick={{ fontSize: 10, fill: '#64748b' }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="#22d3ee"
          fill="#22d3ee"
          fillOpacity={0.15}
          strokeWidth={2}
          dot={{ r: 3, fill: '#22d3ee', strokeWidth: 0 }}
        />
        <Radar
          name="Target"
          dataKey="target"
          stroke="#a855f7"
          fill="#a855f7"
          fillOpacity={0.08}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <Tooltip content={<CustomTooltip />} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

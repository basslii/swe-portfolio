'use client';

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { categoryBreakdown } from '@/data/metrics';

const COLORS = ['#22d3ee', '#a855f7', '#ef4444', '#f97316', '#10b981', '#3b82f6'];

const RADIAN = Math.PI / 180;
import type { PieLabelRenderProps } from 'recharts';

const renderCustomLabel = (props: PieLabelRenderProps) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;
  if (
    percent === undefined || percent < 0.08 ||
    cx === undefined || cy === undefined ||
    midAngle === undefined || innerRadius === undefined || outerRadius === undefined
  ) return null;
  const radius = (innerRadius as number) + ((outerRadius as number) - (innerRadius as number)) * 0.5;
  const x = (cx as number) + radius * Math.cos(-(midAngle as number) * RADIAN);
  const y = (cy as number) + radius * Math.sin(-(midAngle as number) * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${((percent as number) * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { name: string; value: number; payload: { count: number } }[] }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-lg px-3 py-2 border border-white/10 shadow-xl text-xs">
      <p className="font-semibold text-white capitalize">{payload[0].name}</p>
      <p className="text-slate-400">{payload[0].payload.count} risks</p>
    </div>
  );
};

export function CategoryDonutChart() {
  const data = categoryBreakdown
    .filter((c) => c.count > 0)
    .map((c) => ({ name: c.category, value: c.count, count: c.count }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
          labelLine={false}
          label={renderCustomLabel}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} opacity={0.9} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span className="text-xs text-slate-400 capitalize">{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

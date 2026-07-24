'use client';

import {
  Radar,
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { PillarId, PillarScore } from '@/types/assessment';
import { ASSESSMENT_DATA } from '@/data/assessment-data';

interface RadarChartProps {
  pillarScores: Record<PillarId, PillarScore>;
}

export function RadarChart({ pillarScores }: RadarChartProps) {
  const data = ASSESSMENT_DATA.map((p) => ({
    pillar: p.shortName,
    atual: pillarScores[p.id].percentage,
    aiFirst: 100,
  }));

  return (
    <div className="h-[320px] w-full sm:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadar data={data} outerRadius="70%">
          <PolarGrid stroke="#e9edf5" />
          <PolarAngleAxis
            dataKey="pillar"
            tick={{ fill: '#0e0b3d', fontSize: 11 }}
            tickLine={false}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#6c6f93', fontSize: 10 }}
            stroke="#e9edf5"
          />
          <Radar
            name="AI First"
            dataKey="aiFirst"
            stroke="#94a3b8"
            fill="#94a3b8"
            fillOpacity={0.1}
            strokeWidth={1}
            strokeDasharray="4 4"
          />
          <Radar
            name="Sua empresa"
            dataKey="atual"
            stroke="#005dff"
            fill="#1463ff"
            fillOpacity={0.45}
            strokeWidth={2}
          />
          <Legend
            wrapperStyle={{ color: '#535479', fontSize: 12, paddingTop: 8 }}
            iconType="circle"
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
}

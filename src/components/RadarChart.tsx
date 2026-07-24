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
          <PolarGrid stroke="#d5dcea" />
          <PolarAngleAxis
            dataKey="pillar"
            tick={{ fill: '#0c1b33', fontSize: 11 }}
            tickLine={false}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#8b95a7', fontSize: 10 }}
            stroke="#d5dcea"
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
            stroke="#0f5fe6"
            fill="#2b93f5"
            fillOpacity={0.45}
            strokeWidth={2}
          />
          <Legend
            wrapperStyle={{ color: '#26334a', fontSize: 12, paddingTop: 8 }}
            iconType="circle"
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
}

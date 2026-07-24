import type { Pillar, PillarScore } from '@/types/assessment';

interface PillarDetailProps {
  pillar: Pillar;
  score: PillarScore;
}

function colorFor(percentage: number): string {
  if (percentage < 30) return '#ef4444';
  if (percentage < 55) return '#f59e0b';
  if (percentage < 85) return '#2b93f5';
  return '#7c3aed';
}

export function PillarDetail({ pillar, score }: PillarDetailProps) {
  const color = colorFor(score.percentage);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 font-display font-semibold text-brand-ink">
          <span className="text-lg">{pillar.icon}</span>
          <span>{pillar.shortName}</span>
        </div>
        <span className="font-mono text-xs text-brand-muted">
          {score.score}/{score.max} · {score.percentage}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-brand-sky">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${score.percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

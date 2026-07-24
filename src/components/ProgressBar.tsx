interface ProgressBarProps {
  current: number; // 1-indexed
  total: number;
  pillarName?: string;
}

export function ProgressBar({ current, total, pillarName }: ProgressBarProps) {
  const percent = Math.max(0, Math.min(100, (current / total) * 100));
  return (
    <div className="flex flex-col gap-2" role="group" aria-label="Progresso do diagnóstico">
      <div className="flex items-center justify-between text-xs text-brand-muted" aria-live="polite">
        <span>
          Pergunta <strong className="text-brand-ink">{current}</strong> de {total}
          {pillarName && <span className="hidden sm:inline"> · {pillarName}</span>}
        </span>
        <span className="font-semibold text-brand-blue-deep">{Math.round(percent)}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-brand-sky">
        <div
          className="h-full rounded-full bg-gradient-brand transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

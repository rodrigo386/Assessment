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
          Pergunta <strong className="text-white">{current}</strong> de {total}
          {pillarName && <span className="hidden sm:inline"> · {pillarName}</span>}
        </span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-brand-border">
        <div
          className="h-full bg-gradient-accent transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

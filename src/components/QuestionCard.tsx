import type { ScoreOption } from '@/types/assessment';

interface QuestionCardProps {
  option: ScoreOption;
  selected: boolean;
  onSelect: () => void;
}

export function QuestionCard({ option, selected, onSelect }: QuestionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={[
        'flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition',
        selected
          ? 'glow-tile-active border-brand-blue bg-gradient-tile'
          : 'border-brand-border-cool bg-brand-paper hover:border-brand-blue/60 hover:-translate-y-0.5',
      ].join(' ')}
    >
      <span
        className={[
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold transition',
          selected ? 'bg-gradient-blue text-white' : 'bg-brand-sky text-brand-blue-deep',
        ].join(' ')}
      >
        {option.value}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="font-display text-sm font-bold text-brand-ink">{option.label}</span>
        <span className="text-xs text-brand-muted">{option.description}</span>
      </span>
    </button>
  );
}

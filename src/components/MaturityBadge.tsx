import type { MaturityLevel } from '@/types/assessment';

interface MaturityBadgeProps {
  level: MaturityLevel;
  large?: boolean;
}

export function MaturityBadge({ level, large }: MaturityBadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full font-bold uppercase tracking-wider text-white shadow-lg',
        large ? 'px-5 py-2 text-base' : 'px-3 py-1 text-xs',
      ].join(' ')}
      style={{ backgroundColor: level.color }}
    >
      {level.label}
    </span>
  );
}

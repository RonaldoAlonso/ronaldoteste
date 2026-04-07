import type { TemplateCategory } from '../../types';
import { CATEGORY_COLORS } from '../../utils/constants';

interface BadgeProps {
  categoria: TemplateCategory;
}

export function Badge({ categoria }: BadgeProps) {
  const colorClass = CATEGORY_COLORS[categoria] ?? 'bg-neutral-800/30 text-neutral-400';
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide ${colorClass}`}
    >
      {categoria}
    </span>
  );
}

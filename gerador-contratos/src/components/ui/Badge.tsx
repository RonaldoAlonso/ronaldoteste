import type { TemplateCategory } from '../../types';
import { CATEGORY_COLORS } from '../../utils/constants';

interface BadgeProps {
  categoria: TemplateCategory;
}

export function Badge({ categoria }: BadgeProps) {
  const colorClass = CATEGORY_COLORS[categoria] ?? 'bg-gray-500/20 text-gray-300';
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${colorClass}`}
    >
      {categoria}
    </span>
  );
}

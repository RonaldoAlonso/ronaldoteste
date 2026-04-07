import type { TemplateCategory } from '../types';

export const STORAGE_KEYS = {
  TEMPLATES: 'gerador_contratos_templates',
  CONTRACTS: 'gerador_contratos_generated',
} as const;

export const CATEGORIES: TemplateCategory[] = [
  'Prestacao de Servicos',
  'Locacao',
  'Fornecimento',
  'Consultoria',
  'Parceria',
  'Confidencialidade',
  'Outro',
];

export const CATEGORY_COLORS: Record<TemplateCategory, string> = {
  'Prestacao de Servicos': 'bg-[var(--accent-dim)] text-[var(--accent)]',
  'Locacao': 'bg-[var(--info-dim)] text-[var(--info)]',
  'Fornecimento': 'bg-[var(--success-dim)] text-[var(--success)]',
  'Consultoria': 'bg-amber-800/20 text-amber-400',
  'Parceria': 'bg-rose-800/20 text-rose-400',
  'Confidencialidade': 'bg-[var(--error-dim)] text-[var(--error)]',
  'Outro': 'bg-neutral-800/30 text-neutral-400',
};

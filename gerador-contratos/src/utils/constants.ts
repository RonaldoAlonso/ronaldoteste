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
  'Prestacao de Servicos': 'bg-purple-500/20 text-purple-300',
  'Locacao': 'bg-blue-500/20 text-blue-300',
  'Fornecimento': 'bg-emerald-500/20 text-emerald-300',
  'Consultoria': 'bg-amber-500/20 text-amber-300',
  'Parceria': 'bg-pink-500/20 text-pink-300',
  'Confidencialidade': 'bg-red-500/20 text-red-300',
  'Outro': 'bg-gray-500/20 text-gray-300',
};

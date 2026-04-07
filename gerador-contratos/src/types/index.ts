export type TemplateCategory =
  | 'Prestacao de Servicos'
  | 'Locacao'
  | 'Fornecimento'
  | 'Consultoria'
  | 'Parceria'
  | 'Confidencialidade'
  | 'Outro';

export interface ContractTemplate {
  id: string;
  nome: string;
  categoria: TemplateCategory;
  nomeArquivo: string;
  tamanhoArquivo: number;
  conteudoBase64: string;
  placeholders: string[];
  criadoEm: string;
}

export interface GeneratedContract {
  id: string;
  nome: string;
  templateId: string;
  templateNome: string;
  categoria: TemplateCategory;
  dadosPreenchidos: Record<string, string>;
  textoOriginal: string;
  conteudoBase64: string;
  criadoEm: string;
}

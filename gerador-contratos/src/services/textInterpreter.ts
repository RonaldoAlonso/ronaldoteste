interface ExtractionRule {
  key: string;
  label: string;
  patterns: RegExp[];
}

const rules: ExtractionRule[] = [
  {
    key: 'contratada_nome',
    label: 'Nome da Contratada',
    patterns: [
      /(?:contratad[ao]|empresa|raz[aã]o\s*social)\s*[:\-]\s*(.+?)(?:\n|,\s*(?:cnpj|inscrit|endere|cpf|valor|prazo|anexo|objeto|represent))/i,
      /(?:contratad[ao]|empresa|raz[aã]o\s*social)\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'contratada_cnpj',
    label: 'CNPJ da Contratada',
    patterns: [
      /cnpj\s*[:\-]\s*([\d.\\/\-]+)/i,
    ],
  },
  {
    key: 'contratada_endereco',
    label: 'Endereco da Contratada',
    patterns: [
      /endere[cç]o\s*[:\-]\s*(.+?)(?:\n|,\s*(?:cnpj|contratad|cpf|valor|prazo|anexo|objeto|represent))/i,
      /endere[cç]o\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'contratada_representante',
    label: 'Representante Legal',
    patterns: [
      /representante(?:\s*legal)?\s*[:\-]\s*(.+?)(?:\n|,\s*(?:cnpj|cpf|valor|prazo|anexo|objeto|endere))/i,
      /representante(?:\s*legal)?\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'contratada_cpf',
    label: 'CPF do Representante',
    patterns: [
      /cpf\s*[:\-]\s*([\d.\-]+)/i,
    ],
  },
  {
    key: 'valor_total',
    label: 'Valor Total',
    patterns: [
      /valor\s*(?:total)?\s*[:\-]\s*(?:R\$\s*)?([\d.,]+)/i,
    ],
  },
  {
    key: 'valor_mensal',
    label: 'Valor Mensal',
    patterns: [
      /(?:valor\s*)?mensal\s*[:\-]\s*(?:R\$\s*)?([\d.,]+)/i,
    ],
  },
  {
    key: 'valor_extenso',
    label: 'Valor por Extenso',
    patterns: [
      /(?:valor\s*)?(?:por\s*)?extenso\s*[:\-]\s*(.+?)(?:\n|$)/i,
    ],
  },
  {
    key: 'prazo',
    label: 'Prazo',
    patterns: [
      /prazo\s*[:\-]\s*(.+?)(?:\n|,\s*(?:cnpj|contratad|cpf|valor|anexo|objeto|endere|represent|data))/i,
      /prazo\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'data_inicio',
    label: 'Data de Inicio',
    patterns: [
      /(?:data\s*(?:de\s*)?)?in[ií]cio\s*[:\-]\s*(.+?)(?:\n|,\s*(?:cnpj|contratad|cpf|valor|prazo|anexo|objeto|endere|represent|t[eé]rmino|fim))/i,
      /(?:data\s*(?:de\s*)?)?in[ií]cio\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'data_fim',
    label: 'Data de Termino',
    patterns: [
      /(?:data\s*(?:de\s*)?)?(?:t[eé]rmino|fim)\s*[:\-]\s*(.+?)(?:\n|,\s*(?:cnpj|contratad|cpf|valor|prazo|anexo|objeto|endere|represent))/i,
      /(?:data\s*(?:de\s*)?)?(?:t[eé]rmino|fim)\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'objeto',
    label: 'Objeto do Contrato',
    patterns: [
      /objeto\s*[:\-]\s*(.+?)(?:\n|,\s*(?:cnpj|contratad|cpf|valor|prazo|anexo|endere|represent))/i,
      /objeto\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'anexo_i',
    label: 'Anexo I',
    patterns: [
      /anexo\s*I?\s*[:\-]\s*([\s\S]+?)(?=\n\s*(?:contratad|cnpj|cpf|valor|prazo|objeto|endere|represent|data|$))/i,
      /anexo\s*I?\s*[:\-]\s*(.+?)$/im,
    ],
  },
  {
    key: 'clausulas_especiais',
    label: 'Clausulas Especiais',
    patterns: [
      /cl[aá]usulas?\s*especiais?\s*[:\-]\s*([\s\S]+?)(?=\n\s*(?:contratad|cnpj|cpf|valor|prazo|objeto|endere|represent|anexo|data|$))/i,
      /cl[aá]usulas?\s*especiais?\s*[:\-]\s*(.+?)$/im,
    ],
  },
];

export function interpretText(rawText: string): Record<string, string> {
  const result: Record<string, string> = {};

  for (const rule of rules) {
    for (const pattern of rule.patterns) {
      const match = rawText.match(pattern);
      if (match && match[1]) {
        result[rule.key] = match[1].trim();
        break;
      }
    }
  }

  return result;
}

export interface DetectedField {
  key: string;
  label: string;
  value: string;
  detected: boolean;
}

export function getDetectedFields(
  rawText: string,
  templatePlaceholders: string[]
): DetectedField[] {
  const interpreted = interpretText(rawText);

  return templatePlaceholders.map((placeholder) => {
    const rule = rules.find((r) => r.key === placeholder);
    return {
      key: placeholder,
      label: rule?.label ?? placeholder,
      value: interpreted[placeholder] ?? '',
      detected: placeholder in interpreted,
    };
  });
}

export function getAllFieldLabels(): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const rule of rules) {
    labels[rule.key] = rule.label;
  }
  return labels;
}

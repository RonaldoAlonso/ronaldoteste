import { useState, useCallback, useEffect } from 'react';
import type { ContractTemplate, TemplateCategory } from '../types';
import * as storage from '../services/storage';
import { extractPlaceholders, fileToBase64 } from '../services/docxProcessor';
import { nanoid } from 'nanoid';

export function useTemplates() {
  const [templates, setTemplates] = useState<ContractTemplate[]>([]);

  useEffect(() => {
    setTemplates(storage.getTemplates());
  }, []);

  const addTemplate = useCallback(
    async (nome: string, categoria: TemplateCategory, file: File) => {
      const base64 = await fileToBase64(file);
      const placeholders = extractPlaceholders(base64);

      const template: ContractTemplate = {
        id: nanoid(),
        nome,
        categoria,
        nomeArquivo: file.name,
        tamanhoArquivo: file.size,
        conteudoBase64: base64,
        placeholders,
        criadoEm: new Date().toISOString(),
      };

      storage.saveTemplate(template);
      setTemplates((prev) => [...prev, template]);
      return template;
    },
    []
  );

  const removeTemplate = useCallback((id: string) => {
    storage.deleteTemplate(id);
    setTemplates((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { templates, addTemplate, removeTemplate };
}

import { useState, useCallback, useEffect } from 'react';
import type { GeneratedContract, ContractTemplate } from '../types';
import * as storage from '../services/storage';
import { generateContract, downloadBlob } from '../services/docxProcessor';
import { interpretText } from '../services/textInterpreter';
import { nanoid } from 'nanoid';

export function useContracts() {
  const [contracts, setContracts] = useState<GeneratedContract[]>([]);

  useEffect(() => {
    setContracts(storage.getContracts());
  }, []);

  const generate = useCallback(
    (template: ContractTemplate, rawText: string) => {
      const data = interpretText(rawText);
      const { blob, base64 } = generateContract(template.conteudoBase64, data);

      const nomeContratada = data.contratada_nome ?? 'Contratado';
      const fileName = `Contrato_${nomeContratada.replace(/\s+/g, '_')}_${Date.now()}.docx`;

      const contract: GeneratedContract = {
        id: nanoid(),
        nome: `Contrato - ${nomeContratada}`,
        templateId: template.id,
        templateNome: template.nome,
        categoria: template.categoria,
        dadosPreenchidos: data,
        textoOriginal: rawText,
        conteudoBase64: base64,
        criadoEm: new Date().toISOString(),
      };

      storage.saveContract(contract);
      setContracts((prev) => [...prev, contract]);

      downloadBlob(blob, fileName);

      return contract;
    },
    []
  );

  const removeContract = useCallback((id: string) => {
    storage.deleteContract(id);
    setContracts((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return { contracts, generate, removeContract };
}

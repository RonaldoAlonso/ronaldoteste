import { useState, useMemo } from 'react';
import { FilePlus, Sparkles, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useTemplates } from '../hooks/useTemplates';
import { useContracts } from '../hooks/useContracts';
import { useToastContext } from '../components/layout/AppLayout';
import { getDetectedFields } from '../services/textInterpreter';

export function GerarContratoPage() {
  const { templates } = useTemplates();
  const { generate } = useContracts();
  const showToast = useToastContext();

  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [rawText, setRawText] = useState('');
  const [generated, setGenerated] = useState(false);

  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId);

  const detectedFields = useMemo(() => {
    if (!selectedTemplate || !rawText.trim()) return [];
    return getDetectedFields(rawText, selectedTemplate.placeholders);
  }, [selectedTemplate, rawText]);

  const handleGenerate = () => {
    if (!selectedTemplate) {
      showToast('Selecione um modelo de contrato.', 'error');
      return;
    }
    if (!rawText.trim()) {
      showToast('Descreva as informacoes do contrato.', 'error');
      return;
    }

    try {
      generate(selectedTemplate, rawText);
      showToast('Contrato gerado e download iniciado!', 'success');
      setGenerated(true);
    } catch {
      showToast('Erro ao gerar o contrato. Tente novamente.', 'error');
    }
  };

  const handleReset = () => {
    setSelectedTemplateId('');
    setRawText('');
    setGenerated(false);
  };

  if (generated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="text-center max-w-md w-full py-12">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} className="text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold mb-2">Contrato Gerado!</h2>
          <p className="text-[#8B8DA3] text-sm mb-6">
            O download do contrato foi iniciado automaticamente.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" onClick={handleReset}>
              Gerar Outro
            </Button>
            <Button onClick={() => window.location.href = '/contratos'}>
              <span className="flex items-center gap-2">
                <Download size={16} />
                Ver Contratos
              </span>
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Gerar Novo Contrato</h1>
        <p className="text-sm text-[#8B8DA3] mt-1">
          Selecione um modelo e descreva as informacoes para preenchimento
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <div className="lg:col-span-3">
          <Card>
            {/* Template selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[#8B8DA3] mb-1.5">
                Modelo de contrato
              </label>
              <select
                value={selectedTemplateId}
                onChange={(e) => {
                  setSelectedTemplateId(e.target.value);
                  setGenerated(false);
                }}
                className="w-full bg-[#0D0F1A] border border-[#2A2D4A] rounded-xl px-4 py-2.5 text-sm text-[#E8E8F0] focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] outline-none transition-all"
              >
                <option value="">Selecione um modelo...</option>
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nome} ({t.categoria})
                  </option>
                ))}
              </select>

              {templates.length === 0 && (
                <p className="text-xs text-amber-400 mt-2">
                  Nenhum modelo cadastrado. Adicione um modelo na pagina de Modelos.
                </p>
              )}
            </div>

            {/* Detected placeholders */}
            {selectedTemplate && (
              <div className="mb-6 p-4 bg-[#0D0F1A] rounded-xl border border-[#2A2D4A]">
                <div className="flex items-center gap-2 mb-3">
                  <Badge categoria={selectedTemplate.categoria} />
                  <span className="text-xs text-[#8B8DA3]">
                    {selectedTemplate.placeholders.length} campos no modelo
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTemplate.placeholders.map((p) => (
                    <span
                      key={p}
                      className="text-xs bg-[#161830] text-[#8B8DA3] px-2 py-1 rounded border border-[#2A2D4A]"
                    >
                      {'{' + p + '}'}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Free text input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[#8B8DA3] mb-1.5">
                Descreva as informacoes do contrato
              </label>
              <textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder={`Exemplo:\nContratada: Tech Solutions LTDA\nCNPJ: 12.345.678/0001-99\nValor total: R$ 50.000,00\nValor mensal: R$ 5.000,00\nPrazo: 12 meses\nInicio: 01/05/2026\nObjeto: Desenvolvimento de sistema web\nAnexo I: Escopo detalhado dos servicos a serem prestados incluindo desenvolvimento, testes e deploy...`}
                rows={10}
                className="w-full bg-[#0D0F1A] border border-[#2A2D4A] rounded-xl px-4 py-3 text-sm text-[#E8E8F0] placeholder-[#8B8DA3]/40 focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] outline-none transition-all resize-y font-mono"
              />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!selectedTemplateId || !rawText.trim()}
              className="w-full"
            >
              <span className="flex items-center justify-center gap-2">
                <Sparkles size={16} />
                Gerar Contrato
              </span>
            </Button>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:col-span-2">
          <Card className="sticky top-8">
            <div className="flex items-center gap-2 mb-4">
              <FilePlus size={18} className="text-[#7C5CFC]" />
              <h3 className="font-semibold">Preview dos Dados</h3>
            </div>

            {detectedFields.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-[#8B8DA3]">
                  {!selectedTemplateId
                    ? 'Selecione um modelo para ver os campos'
                    : 'Comece a digitar para ver o preview'}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {detectedFields.map((field) => (
                  <div
                    key={field.key}
                    className={`p-3 rounded-lg border ${
                      field.detected
                        ? 'bg-emerald-500/5 border-emerald-500/20'
                        : 'bg-[#0D0F1A] border-[#2A2D4A]'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {field.detected ? (
                        <CheckCircle size={14} className="text-emerald-400" />
                      ) : (
                        <AlertCircle size={14} className="text-amber-400" />
                      )}
                      <span className="text-xs font-medium text-[#8B8DA3]">
                        {field.label}
                      </span>
                    </div>
                    <p
                      className={`text-sm ${
                        field.detected ? 'text-[#E8E8F0]' : 'text-amber-400/70 italic'
                      }`}
                    >
                      {field.detected ? field.value : '[A DEFINIR]'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

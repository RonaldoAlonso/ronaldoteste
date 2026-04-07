import { useState } from 'react';
import { Plus, Trash2, FileText, Tag, Calendar } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { FileUpload } from '../components/ui/FileUpload';
import { useTemplates } from '../hooks/useTemplates';
import { useToastContext } from '../components/layout/AppLayout';
import { CATEGORIES } from '../utils/constants';
import { formatDate } from '../utils/dateFormat';
import type { TemplateCategory } from '../types';
import { getContracts } from '../services/storage';

export function TemplatesPage() {
  const { templates, addTemplate, removeTemplate } = useTemplates();
  const showToast = useToastContext();

  const [modalOpen, setModalOpen] = useState(false);
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState<TemplateCategory>('Prestacao de Servicos');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const totalContratos = getContracts().length;

  const handleSubmit = async () => {
    if (!nome.trim() || !file) {
      showToast('Preencha todos os campos e selecione um arquivo.', 'error');
      return;
    }
    setLoading(true);
    try {
      const template = await addTemplate(nome.trim(), categoria, file);
      showToast(
        `Modelo "${template.nome}" adicionado com ${template.placeholders.length} campos detectados.`,
        'success'
      );
      setModalOpen(false);
      setNome('');
      setCategoria('Prestacao de Servicos');
      setFile(null);
    } catch {
      showToast('Erro ao processar o arquivo. Verifique se e um .docx valido.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero section */}
      <div className="mb-10">
        <h1 className="text-4xl font-display text-[var(--text-primary)] mb-2">
          Seus Modelos
        </h1>
        <p className="text-[var(--text-secondary)] text-base">
          Gerencie modelos de contrato e comece a gerar documentos
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <Card className="flex items-center gap-4 stagger-1 animate-slide-up">
          <div className="w-12 h-12 rounded-xl bg-[var(--accent-dim)] flex items-center justify-center">
            <FileText size={20} className="text-[var(--accent)]" />
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight">{templates.length}</p>
            <p className="text-sm text-[var(--text-secondary)]">Modelos cadastrados</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 stagger-2 animate-slide-up">
          <div className="w-12 h-12 rounded-xl bg-[var(--success-dim)] flex items-center justify-center">
            <Tag size={20} className="text-[var(--success)]" />
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight">{totalContratos}</p>
            <p className="text-sm text-[var(--text-secondary)]">Contratos gerados</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 stagger-3 animate-slide-up">
          <div className="w-12 h-12 rounded-xl bg-amber-800/15 flex items-center justify-center">
            <Calendar size={20} className="text-amber-400" />
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight">
              {new Set(templates.map((t) => t.categoria)).size}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">Categorias</p>
          </div>
        </Card>
      </div>

      {/* Action bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="h-px flex-1 bg-[var(--border)]" />
        <Button onClick={() => setModalOpen(true)} className="ml-6">
          <span className="flex items-center gap-2">
            <Plus size={16} />
            Novo Modelo
          </span>
        </Button>
      </div>

      {/* Grid */}
      {templates.length === 0 ? (
        <Card className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-[var(--accent-dim)] flex items-center justify-center mx-auto mb-5">
            <FileText size={28} className="text-[var(--accent)]" />
          </div>
          <p className="text-[var(--text-primary)] text-lg font-display mb-2">
            Nenhum modelo cadastrado
          </p>
          <p className="text-[var(--text-secondary)] text-sm mb-8 max-w-sm mx-auto">
            Carregue um modelo .docx para comecar a gerar contratos automaticamente
          </p>
          <Button onClick={() => setModalOpen(true)}>
            <span className="flex items-center gap-2">
              <Plus size={16} />
              Adicionar Modelo
            </span>
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <Card
              key={template.id}
              className="hover:border-[var(--accent)]/20 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Subtle top accent line */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />

              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-dim)] flex items-center justify-center">
                  <FileText size={17} className="text-[var(--accent)]" />
                </div>
                <button
                  onClick={() => {
                    removeTemplate(template.id);
                    showToast('Modelo removido.', 'info');
                  }}
                  className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-[var(--error-dim)] text-[var(--text-muted)] hover:text-[var(--error)] transition-all cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              <h3 className="font-semibold text-[var(--text-primary)] mb-2 text-base">
                {template.nome}
              </h3>

              <div className="flex items-center gap-2 mb-3">
                <Badge categoria={template.categoria} />
              </div>

              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>{template.placeholders.length} campos</span>
                <span>{formatDate(template.criadoEm)}</span>
              </div>

              {template.placeholders.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[var(--border)]">
                  <p className="text-xs text-[var(--text-muted)] mb-2 uppercase tracking-wider">Campos</p>
                  <div className="flex flex-wrap gap-1.5">
                    {template.placeholders.slice(0, 5).map((p) => (
                      <span
                        key={p}
                        className="text-xs bg-[var(--bg-base)] text-[var(--text-secondary)] px-2 py-0.5 rounded border border-[var(--border)]"
                      >
                        {p}
                      </span>
                    ))}
                    {template.placeholders.length > 5 && (
                      <span className="text-xs text-[var(--text-muted)]">
                        +{template.placeholders.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Novo Modelo de Contrato"
      >
        <div className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
              Nome do modelo
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: Contrato de Prestacao de Servicos"
              className="w-full bg-[var(--bg-base)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
              Categoria
            </label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value as TemplateCategory)}
              className="w-full bg-[var(--bg-base)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
              Arquivo do modelo (.docx)
            </label>
            <FileUpload onFileSelect={setFile} selectedFile={file} />
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? 'Processando...' : 'Salvar Modelo'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

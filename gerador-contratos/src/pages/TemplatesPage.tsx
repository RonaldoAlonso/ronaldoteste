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
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#7C5CFC]/15 flex items-center justify-center">
            <FileText size={22} className="text-[#7C5CFC]" />
          </div>
          <div>
            <p className="text-2xl font-bold">{templates.length}</p>
            <p className="text-sm text-[#8B8DA3]">Modelos cadastrados</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center">
            <Tag size={22} className="text-emerald-400" />
          </div>
          <div>
            <p className="text-2xl font-bold">{totalContratos}</p>
            <p className="text-sm text-[#8B8DA3]">Contratos gerados</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center">
            <Calendar size={22} className="text-amber-400" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {new Set(templates.map((t) => t.categoria)).size}
            </p>
            <p className="text-sm text-[#8B8DA3]">Categorias</p>
          </div>
        </Card>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Modelos de Contrato</h1>
          <p className="text-sm text-[#8B8DA3] mt-1">
            Gerencie seus modelos de contrato padrao
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <span className="flex items-center gap-2">
            <Plus size={16} />
            Novo Modelo
          </span>
        </Button>
      </div>

      {/* Grid */}
      {templates.length === 0 ? (
        <Card className="text-center py-16">
          <FileText size={48} className="mx-auto text-[#2A2D4A] mb-4" />
          <p className="text-[#8B8DA3] text-lg mb-2">
            Nenhum modelo cadastrado
          </p>
          <p className="text-[#8B8DA3] text-sm mb-6">
            Carregue um modelo .docx para comecar a gerar contratos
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
              className="hover:border-[#7C5CFC]/30 transition-all duration-200 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#7C5CFC]/15 flex items-center justify-center">
                  <FileText size={18} className="text-[#7C5CFC]" />
                </div>
                <button
                  onClick={() => {
                    removeTemplate(template.id);
                    showToast('Modelo removido.', 'info');
                  }}
                  className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-red-500/10 text-[#8B8DA3] hover:text-red-400 transition-all cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <h3 className="font-semibold text-[#E8E8F0] mb-2">
                {template.nome}
              </h3>

              <div className="flex items-center gap-2 mb-3">
                <Badge categoria={template.categoria} />
              </div>

              <div className="flex items-center justify-between text-xs text-[#8B8DA3]">
                <span>{template.placeholders.length} campos</span>
                <span>{formatDate(template.criadoEm)}</span>
              </div>

              {template.placeholders.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[#2A2D4A]">
                  <p className="text-xs text-[#8B8DA3] mb-2">Campos:</p>
                  <div className="flex flex-wrap gap-1">
                    {template.placeholders.slice(0, 5).map((p) => (
                      <span
                        key={p}
                        className="text-xs bg-[#0D0F1A] text-[#8B8DA3] px-2 py-0.5 rounded"
                      >
                        {p}
                      </span>
                    ))}
                    {template.placeholders.length > 5 && (
                      <span className="text-xs text-[#8B8DA3]">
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
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-[#8B8DA3] mb-1.5">
              Nome do modelo
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: Contrato de Prestacao de Servicos"
              className="w-full bg-[#0D0F1A] border border-[#2A2D4A] rounded-xl px-4 py-2.5 text-sm text-[#E8E8F0] placeholder-[#8B8DA3]/50 focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#8B8DA3] mb-1.5">
              Categoria
            </label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value as TemplateCategory)}
              className="w-full bg-[#0D0F1A] border border-[#2A2D4A] rounded-xl px-4 py-2.5 text-sm text-[#E8E8F0] focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] outline-none transition-all"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#8B8DA3] mb-1.5">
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

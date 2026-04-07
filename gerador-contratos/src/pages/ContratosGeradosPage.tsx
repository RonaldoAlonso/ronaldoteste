import { useState } from 'react';
import { Download, Trash2, Archive, Search } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useContracts } from '../hooks/useContracts';
import { useToastContext } from '../components/layout/AppLayout';
import { downloadContract } from '../services/docxProcessor';
import { formatDateTime } from '../utils/dateFormat';
import { CATEGORIES } from '../utils/constants';
import type { TemplateCategory } from '../types';

export function ContratosGeradosPage() {
  const { contracts, removeContract } = useContracts();
  const showToast = useToastContext();
  const [filtro, setFiltro] = useState<TemplateCategory | ''>('');
  const [busca, setBusca] = useState('');

  const filtered = contracts
    .filter((c) => (!filtro || c.categoria === filtro))
    .filter(
      (c) =>
        !busca ||
        c.nome.toLowerCase().includes(busca.toLowerCase()) ||
        c.templateNome.toLowerCase().includes(busca.toLowerCase())
    )
    .sort((a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime());

  const handleDownload = (base64: string, nome: string) => {
    const fileName = `${nome.replace(/\s+/g, '_')}.docx`;
    downloadContract(base64, fileName);
    showToast('Download iniciado!', 'success');
  };

  const handleDelete = (id: string) => {
    removeContract(id);
    showToast('Contrato removido.', 'info');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Contratos Gerados</h1>
        <p className="text-sm text-[#8B8DA3] mt-1">
          Historico de todos os contratos gerados
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B8DA3]"
            />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar por nome..."
              className="w-full bg-[#0D0F1A] border border-[#2A2D4A] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#E8E8F0] placeholder-[#8B8DA3]/50 focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] outline-none transition-all"
            />
          </div>
          <select
            value={filtro}
            onChange={(e) => setFiltro(e.target.value as TemplateCategory | '')}
            className="bg-[#0D0F1A] border border-[#2A2D4A] rounded-xl px-4 py-2.5 text-sm text-[#E8E8F0] focus:border-[#7C5CFC] focus:ring-1 focus:ring-[#7C5CFC] outline-none transition-all min-w-[200px]"
          >
            <option value="">Todas as categorias</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Results */}
      {contracts.length === 0 ? (
        <Card className="text-center py-16">
          <Archive size={48} className="mx-auto text-[#2A2D4A] mb-4" />
          <p className="text-[#8B8DA3] text-lg mb-2">
            Nenhum contrato gerado ainda
          </p>
          <p className="text-[#8B8DA3] text-sm">
            Gere seu primeiro contrato na pagina "Gerar Contrato"
          </p>
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="text-center py-12">
          <Search size={32} className="mx-auto text-[#2A2D4A] mb-4" />
          <p className="text-[#8B8DA3]">
            Nenhum contrato encontrado com esses filtros
          </p>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((contract) => (
            <Card
              key={contract.id}
              className="hover:border-[#7C5CFC]/20 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#7C5CFC]/15 flex items-center justify-center shrink-0">
                    <Archive size={18} className="text-[#7C5CFC]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[#E8E8F0] truncate">
                      {contract.nome}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-[#8B8DA3]">
                        Modelo: {contract.templateNome}
                      </span>
                      <span className="text-xs text-[#8B8DA3]">
                        {formatDateTime(contract.criadoEm)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 ml-4">
                  <Badge categoria={contract.categoria} />
                  <Button
                    variant="secondary"
                    onClick={() =>
                      handleDownload(contract.conteudoBase64, contract.nome)
                    }
                    className="!px-3"
                  >
                    <Download size={16} />
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleDelete(contract.id)}
                    className="!px-3"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>

              {/* Dados preenchidos */}
              {Object.keys(contract.dadosPreenchidos).length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#2A2D4A]">
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(contract.dadosPreenchidos)
                      .slice(0, 4)
                      .map(([key, value]) => (
                        <span
                          key={key}
                          className="text-xs bg-[#0D0F1A] text-[#8B8DA3] px-2.5 py-1 rounded border border-[#2A2D4A]"
                        >
                          <strong className="text-[#E8E8F0]">{key}:</strong>{' '}
                          {value.length > 30 ? value.slice(0, 30) + '...' : value}
                        </span>
                      ))}
                    {Object.keys(contract.dadosPreenchidos).length > 4 && (
                      <span className="text-xs text-[#8B8DA3] px-2 py-1">
                        +{Object.keys(contract.dadosPreenchidos).length - 4} campos
                      </span>
                    )}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

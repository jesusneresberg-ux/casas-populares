'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Home, BedDouble, Bath, Car, Ruler, Calendar, DollarSign, ChevronDown, ChevronUp, Download, Share2 } from 'lucide-react';
import { getModeloPorId, ModeloCasa } from '../../data/modelos';
import { useState } from 'react';

export default function ModeloDetalhePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const modelo = getModeloPorId(id);
  const [secaoAberta, setSecaoAberta] = useState<string | null>('planta');

  if (!modelo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Modelo não encontrado</h2>
          <p className="text-gray-600 mb-4">O modelo solicitado não existe na biblioteca.</p>
          <Link href="/biblioteca" className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:underline">
            <ArrowLeft className="w-4 h-4" />
            Voltar para biblioteca
          </Link>
        </div>
      </div>
    );
  }

  const toggleSecao = (secao: string) => {
    setSecaoAberta(secaoAberta === secao ? null : secao);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header com navegação */}
      <header className="bg-emerald-700 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link href="/biblioteca" className="p-2 hover:bg-emerald-600 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold">{modelo.nome}</h1>
            <p className="text-xs text-emerald-100">
              {modelo.categoria === 'pequena' ? 'Casa Pequena' : 'Casa Média'} • {modelo.areaTotal}m²
            </p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-emerald-100 to-teal-50 p-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-4 flex items-center justify-center h-48">
          <Home className="w-24 h-24 text-emerald-300" />
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <BedDouble className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <p className="text-lg font-bold text-gray-900">{modelo.quartos}</p>
            <p className="text-xs text-gray-600">Quartos</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <Bath className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <p className="text-lg font-bold text-gray-900">{modelo.banheiros}</p>
            <p className="text-xs text-gray-600">Banheiros</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <Car className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <p className="text-lg font-bold text-gray-900">{modelo.vagasGaragem}</p>
            <p className="text-xs text-gray-600">Vagas</p>
          </div>
          <div className="bg-white rounded-lg p-3 text-center shadow-sm">
            <Ruler className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <p className="text-lg font-bold text-gray-900">{modelo.areaTotal}</p>
            <p className="text-xs text-gray-600">m²</p>
          </div>
        </div>
      </div>

      {/* Descrição e Custos */}
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-2">Sobre este modelo</h2>
          <p className="text-sm text-gray-700 leading-relaxed">{modelo.descricao}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <span className="text-sm font-semibold text-gray-700">Custo Estimado</span>
            </div>
            <p className="text-2xl font-bold text-emerald-700">
              R$ {modelo.custoEstimado.toLocaleString('pt-BR')}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              ~R$ {Math.round(modelo.custoEstimado / modelo.areaTotal).toLocaleString('pt-BR')}/m²
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">Prazo de Execução</span>
            </div>
            <p className="text-2xl font-bold text-blue-700">{modelo.prazoExecucao}</p>
            <p className="text-xs text-gray-500 mt-1">dias úteis estimados</p>
          </div>
        </div>
      </div>

      {/* Seções Técnicas Accordion */}
      <div className="p-4 space-y-3">
        <h2 className="font-bold text-gray-900 text-lg mb-3">Especificações Técnicas</h2>

        <SecaoTecnica
          titulo="Planta Baixa"
          isOpen={secaoAberta === 'planta'}
          onToggle={() => toggleSecao('planta')}
        >
          <div className="space-y-3">
            <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100">
              <p className="text-sm text-gray-800 leading-relaxed">{modelo.plantaBaixaDescricao}</p>
            </div>
            <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center">
                <Ruler className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Desenho da planta baixa</p>
                <p className="text-xs text-gray-400">(Em desenvolvimento)</p>
              </div>
            </div>
          </div>
        </SecaoTecnica>

        <SecaoTecnica
          titulo="Fundação e Estrutura"
          isOpen={secaoAberta === 'estrutura'}
          onToggle={() => toggleSecao('estrutura')}
        >
          <div className="space-y-3">
            <div className="bg-white border border-gray-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Fundação</p>
              <p className="text-sm text-gray-800">{modelo.especificacoes.fundacao}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Estrutura</p>
              <p className="text-sm text-gray-800">{modelo.especificacoes.estrutura}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Alvenaria</p>
              <p className="text-sm text-gray-800">{modelo.especificacoes.alvenaria}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Cobertura</p>
              <p className="text-sm text-gray-800">{modelo.especificacoes.cobertura}</p>
            </div>
          </div>
        </SecaoTecnica>

        <SecaoTecnica
          titulo="Instalações Hidráulicas"
          isOpen={secaoAberta === 'hidraulica'}
          onToggle={() => toggleSecao('hidraulica')}
        >
          <div className="space-y-3">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
              <p className="text-sm text-gray-800 leading-relaxed">{modelo.especificacoes.instalacaoHidraulica}</p>
            </div>
            <div className="bg-gray-100 rounded-lg h-40 flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center">
                <Bath className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Diagrama hidráulico</p>
                <p className="text-xs text-gray-400">(Em desenvolvimento)</p>
              </div>
            </div>
          </div>
        </SecaoTecnica>

        <SecaoTecnica
          titulo="Instalações Elétricas"
          isOpen={secaoAberta === 'eletrica'}
          onToggle={() => toggleSecao('eletrica')}
        >
          <div className="space-y-3">
            <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
              <p className="text-sm text-gray-800 leading-relaxed">{modelo.especificacoes.instalacaoEletrica}</p>
            </div>
          </div>
        </SecaoTecnica>

        <SecaoTecnica
          titulo="Acabamentos"
          isOpen={secaoAberta === 'acabamento'}
          onToggle={() => toggleSecao('acabamento')}
        >
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
            <p className="text-sm text-gray-800 leading-relaxed">{modelo.especificacoes.acabamento}</p>
          </div>
        </SecaoTecnica>

        <SecaoTecnica
          titulo="Compartimentos e Áreas"
          isOpen={secaoAberta === 'comodos'}
          onToggle={() => toggleSecao('comodos')}
        >
          <div className="space-y-2">
            {modelo.comodo.map((comodo, index) => (
              <div key={index} className="flex justify-between items-center bg-white border border-gray-200 rounded-lg p-3">
                <span className="text-sm font-medium text-gray-800">{comodo.nome}</span>
                <span className="text-sm font-bold text-emerald-700">{comodo.area}m²</span>
              </div>
            ))}
            <div className="flex justify-between items-center bg-emerald-50 border border-emerald-200 rounded-lg p-3 mt-3">
              <span className="text-sm font-bold text-emerald-900">Área Total</span>
              <span className="text-lg font-bold text-emerald-700">{modelo.areaTotal}m²</span>
            </div>
          </div>
        </SecaoTecnica>
      </div>

      {/* Botões de Ação */}
      <div className="p-4 space-y-3">
        <button className="w-full bg-emerald-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-emerald-800 transition-colors shadow-md">
          <Download className="w-5 h-5" />
          Baixar Projeto Completo (PDF)
        </button>
        <button className="w-full bg-white text-emerald-700 border-2 border-emerald-700 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors">
          <Share2 className="w-5 h-5" />
          Compartilhar Modelo
        </button>
      </div>
    </div>
  );
}

function SecaoTecnica({
  titulo,
  children,
  isOpen,
  onToggle
}: {
  titulo: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900">{titulo}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="p-4 pt-0 border-t border-gray-100">
          <div className="mt-3">{children}</div>
        </div>
      )}
    </div>
  );
}
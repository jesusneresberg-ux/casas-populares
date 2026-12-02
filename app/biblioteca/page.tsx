'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, Search, Filter, BedDouble, Bath, Car, Ruler, ChevronRight } from 'lucide-react';
import { modelosCasas, ModeloCasa } from '../data/modelos';

type FiltroCategoria = 'todas' | 'pequena' | 'media';

export default function BibliotecaPage() {
  const [filtroCategoria, setFiltroCategoria] = useState<FiltroCategoria>('todas');
  const [termoBusca, setTermoBusca] = useState('');

  const modelosFiltrados = modelosCasas.filter(modelo => {
    const matchCategoria = filtroCategoria === 'todas' || modelo.categoria === filtroCategoria;
    const termoLower = termoBusca.toLowerCase();
    const matchBusca = !termoBusca ||
      modelo.nome.toLowerCase().includes(termoLower) ||
      modelo.descricao.toLowerCase().includes(termoLower) ||
      modelo.quartos.toString() === termoBusca;

    return matchCategoria && matchBusca;
  });

  const totalPequenas = modelosCasas.filter(m => m.categoria === 'pequena').length;
  const totalMedias = modelosCasas.filter(m => m.categoria === 'media').length;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="bg-emerald-700 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Home className="w-6 h-6" />
            Biblioteca de Modelos
          </h1>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome, descrição ou quartos..."
            value={termoBusca}
            onChange={(e) => setTermoBusca(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>
      </header>

      {/* Category Filters */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-semibold text-gray-700">Filtrar por tamanho:</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setFiltroCategoria('todas')}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              filtroCategoria === 'todas'
                ? 'bg-emerald-700 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Todas ({modelosCasas.length})
          </button>
          <button
            onClick={() => setFiltroCategoria('pequena')}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              filtroCategoria === 'pequena'
                ? 'bg-emerald-700 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Pequenas ({totalPequenas})
          </button>
          <button
            onClick={() => setFiltroCategoria('media')}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              filtroCategoria === 'media'
                ? 'bg-emerald-700 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Médias ({totalMedias})
          </button>
        </div>
      </div>

      {/* Models Grid */}
      <div className="p-4 space-y-4">
        {modelosFiltrados.length === 0 ? (
          <div className="text-center py-12">
            <Home className="w-16 h-16 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-lg">Nenhum modelo encontrado</p>
            <p className="text-gray-400 text-sm mt-1">Tente ajustar os filtros ou o termo de busca</p>
          </div>
        ) : (
          modelosFiltrados.map((modelo) => (
            <ModeloCard key={modelo.id} modelo={modelo} />
          ))
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-20">
        <div className="flex justify-around">
          <Link href="/" className="flex flex-col items-center text-gray-400 hover:text-emerald-700 transition-colors">
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1">Obras</span>
          </Link>
          <Link href="/biblioteca" className="flex flex-col items-center text-emerald-700">
            <Filter className="w-6 h-6" />
            <span className="text-xs mt-1 font-semibold">Biblioteca</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}

function ModeloCard({ modelo }: { modelo: ModeloCasa }) {
  const corCategoria = modelo.categoria === 'pequena' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800';
  const labelCategoria = modelo.categoria === 'pequena' ? 'Casa Pequena' : 'Casa Média';

  return (
    <Link href={`/biblioteca/${modelo.id}`} className="block">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        {/* Placeholder Image Area */}
        <div className="bg-gradient-to-br from-emerald-100 to-teal-50 h-40 flex items-center justify-center relative">
          <Home className="w-16 h-16 text-emerald-300" />
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${corCategoria}`}>
            {labelCategoria}
          </span>
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-emerald-800">
            {modelo.areaTotal}m²
          </span>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-gray-900 text-lg">{modelo.nome}</h3>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{modelo.descricao}</p>

          {/* Specs Icons */}
          <div className="flex items-center gap-4 text-sm text-gray-700 mb-3">
            <div className="flex items-center gap-1">
              <BedDouble className="w-4 h-4 text-emerald-600" />
              <span>{modelo.quartos} quarto{modelo.quartos > 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4 text-emerald-600" />
              <span>{modelo.banheiros} ban.</span>
            </div>
            {modelo.vagasGaragem > 0 && (
              <div className="flex items-center gap-1">
                <Car className="w-4 h-4 text-emerald-600" />
                <span>{modelo.vagasGaragem} vaga{modelo.vagasGaragem > 1 ? 's' : ''}</span>
              </div>
            )}
          </div>

          {/* Price and Timeline */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div>
              <p className="text-xs text-gray-500">Custo estimado</p>
              <p className="font-bold text-emerald-700 text-lg">
                R$ {modelo.custoEstimado.toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Prazo</p>
              <p className="font-semibold text-gray-700">{modelo.prazoExecucao} dias</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
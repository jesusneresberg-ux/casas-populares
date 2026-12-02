export interface Comodo {
  nome: string;
  area: number; // m²
}

export interface EspecificacoesTecnicas {
  fundacao: string;
  estrutura: string;
  alvenaria: string;
  cobertura: string;
  instalacaoEletrica: string;
  instalacaoHidraulica: string;
  acabamento: string;
}

export interface ModeloCasa {
  id: string;
  nome: string;
  categoria: 'pequena' | 'media';
  areaTotal: number; // m²
  quartos: number;
  banheiros: number;
  vagasGaragem: number;
  comodo: Comodo[];
  custoEstimado: number; // R$
  prazoExecucao: number; // dias
  descricao: string;
  especificacoes: EspecificacoesTecnicas;
  plantaBaixaDescricao: string;
  imagemPlaceholder: string;
}

export const modelosCasas: ModeloCasa[] = [
  // CASAS PEQUENAS (até 50m²)
  {
    id: 'cp-01',
    nome: 'Modelo Compacto CP-01',
    categoria: 'pequena',
    areaTotal: 36,
    quartos: 1,
    banheiros: 1,
    vagasGaragem: 0,
    comodo: [
      { nome: 'Sala/Cozinha Integrada', area: 14 },
      { nome: 'Quarto', area: 10 },
      { nome: 'Banheiro', area: 4 },
      { nome: 'Área de Serviço', area: 4 },
      { nome: 'Varanda', area: 4 }
    ],
    custoEstimado: 45000,
    prazoExecucao: 60,
    descricao: 'Casa compacta ideal para uma pessoa ou casal. Layout integrado que maximiza o espaço útil com sala e cozinha conjugadas.',
    especificacoes: {
      fundacao: 'Radier simples em concreto armado',
      estrutura: 'Pilares e vigas em concreto armado 20x20cm',
      alvenaria: 'Blocos cerâmicos 9x19x19cm',
      cobertura: 'Telha cerâmica colonial sobre estrutura de madeira',
      instalacaoEletrica: 'Fiação embutida, quadro de distribuição monopolar',
      instalacaoHidraulica: 'Tubulação PVC, caixa d\'água 500L',
      acabamento: 'Reboco paulista, piso cerâmico, pintura látex'
    },
    plantaBaixaDescricao: 'Planta retangular 6x6m. Entrada pela varanda frontal que dá acesso à sala/cozinha integrada. Quarto nos fundos com janela lateral. Banheiro ao lado do quarto. Área de serviço externa coberta.',
    imagemPlaceholder: '/modelos/cp-01.png'
  },
  {
    id: 'cp-02',
    nome: 'Modelo Econômico CP-02',
    categoria: 'pequena',
    areaTotal: 42,
    quartos: 2,
    banheiros: 1,
    vagasGaragem: 0,
    comodo: [
      { nome: 'Sala', area: 12 },
      { nome: 'Cozinha', area: 8 },
      { nome: 'Quarto 1', area: 9 },
      { nome: 'Quarto 2', area: 8 },
      { nome: 'Banheiro', area: 4 },
      { nome: 'Corredor', area: 1 }
    ],
    custoEstimado: 52000,
    prazoExecucao: 70,
    descricao: 'Modelo econômico com dois quartos, perfeito para famílias pequenas. Separação clara entre área social e íntima.',
    especificacoes: {
      fundacao: 'Baldrame corrido em concreto',
      estrutura: 'Pilares e vigas em concreto armado 20x25cm',
      alvenaria: 'Blocos de concreto estrutural 14x19x39cm',
      cobertura: 'Telha fibrocimento ondulada',
      instalacaoEletrica: 'Fiação embutida, disjuntores DIN',
      instalacaoHidraulica: 'Tubulação PVC soldável, reservatório superior 500L',
      acabamento: 'Chapisco e reboco, contrapiso cimentício, pintura acrílica'
    },
    plantaBaixaDescricao: 'Planta retangular 7x6m. Sala na frente com acesso direto. Cozinha adjacente à sala. Corredor central distribui dois quartos laterais e banheiro ao fundo.',
    imagemPlaceholder: '/modelos/cp-02.png'
  },
  {
    id: 'cp-03',
    nome: 'Modelo Funcional CP-03',
    categoria: 'pequena',
    areaTotal: 48,
    quartos: 2,
    banheiros: 1,
    vagasGaragem: 1,
    comodo: [
      { nome: 'Sala de Estar', area: 12 },
      { nome: 'Cozinha', area: 9 },
      { nome: 'Quarto Casal', area: 10 },
      { nome: 'Quarto Solteiro', area: 8 },
      { nome: 'Banheiro', area: 4.5 },
      { nome: 'Garagem Coberta', area: 4.5 }
    ],
    custoEstimado: 58000,
    prazoExecucao: 75,
    descricao: 'Casa funcional com garagem coberta integrada. Dois quartos sendo um casal e um solteiro, ideal para família com um filho.',
    especificacoes: {
      fundacao: 'Sapata isolada + baldrame',
      estrutura: 'Concreto armado convencional, pilares 20x25cm',
      alvenaria: 'Tijolos maciços 9x19x29cm',
      cobertura: 'Telha cerâmica portuguesa, inclinação 30%',
      instalacaoEletrica: 'Circuitos separados iluminação/tomadas, DR geral',
      instalacaoHidraulica: 'PVC série reforçada, aquecimento solar básico',
      acabamento: 'Massa corrida, piso porcelanato acetinado, louças Deca'
    },
    plantaBaixaDescricao: 'Planta em L com 8x6m. Garagem lateral integrada. Sala ampla na frente. Cozinha com passagem para área de serviço. Quartos nos fundos com ventilação cruzada.',
    imagemPlaceholder: '/modelos/cp-03.png'
  },

  // CASAS MÉDIAS (50-80m²)
  {
    id: 'cm-01',
    nome: 'Modelo Família CM-01',
    categoria: 'media',
    areaTotal: 56,
    quartos: 2,
    banheiros: 1,
    vagasGaragem: 1,
    comodo: [
      { nome: 'Sala de Estar/Jantar', area: 16 },
      { nome: 'Cozinha', area: 10 },
      { nome: 'Quarto Casal', area: 12 },
      { nome: 'Quarto Filho', area: 9 },
      { nome: 'Banheiro Social', area: 5 },
      { nome: 'Área de Serviço', area: 4 }
    ],
    custoEstimado: 72000,
    prazoExecucao: 90,
    descricao: 'Casa média para família de até 4 pessoas. Sala ampla integrada com jantar, dois quartos confortáveis e área de serviço independente.',
    especificacoes: {
      fundacao: 'Radier nervurado em concreto armado',
      estrutura: 'Vigas e pilares CA-50, laje pré-moldada treliçada',
      alvenaria: 'Blocos cerâmicos estruturais 14x19x29cm',
      cobertura: 'Telha sanduíche termoacústica',
      instalacaoEletrica: 'Quadro bifásico, circuitos independentes, aterramento',
      instalacaoHidraulica: 'PPR para água quente, PVC para fria, cisterna 1000L',
      acabamento: 'Gesso liso, porcelanato polido, esquadrias alumínio'
    },
    plantaBaixaDescricao: 'Planta retangular 8x7m. Fachada com recuo para garagem. Sala/jantar integrados com pé-direito duplo parcial. Cozinha americana. Suíte master nos fundos.',
    imagemPlaceholder: '/modelos/cm-01.png'
  },
  {
    id: 'cm-02',
    nome: 'Modelo Conforto CM-02',
    categoria: 'media',
    areaTotal: 65,
    quartos: 3,
    banheiros: 2,
    vagasGaragem: 1,
    comodo: [
      { nome: 'Sala de Estar', area: 14 },
      { nome: 'Sala de Jantar', area: 8 },
      { nome: 'Cozinha', area: 10 },
      { nome: 'Suíte Master', area: 12 },
      { nome: 'Quarto 2', area: 9 },
      { nome: 'Quarto 3', area: 8 },
      { nome: 'Banheiro Social', area: 4 }
    ],
    custoEstimado: 85000,
    prazoExecucao: 100,
    descricao: 'Modelo conforto com três quartos sendo uma suíte. Dois banheiros, sala dividida em estar e jantar. Ideal para famílias maiores.',
    especificacoes: {
      fundacao: 'Estacas broca + bloco de coroamento',
      estrutura: 'Concreto armado C25, laje maciça 10cm',
      alvenaria: 'Blocos sílico-calcários 10x20x40cm',
      cobertura: 'Telha cerâmica plan, manta térmica',
      instalacaoEletrica: 'Automação básica iluminação, tomadas USB',
      instalacaoHidraulica: 'Aquecedor a gás passagem, pressurizador',
      acabamento: 'Textura projetada, granito nas bancadas, metais Docol'
    },
    plantaBaixaDescricao: 'Planta em U com 10x6.5m. Acesso lateral pela garagem. Hall de entrada distribui áreas. Suíte com closet. Ventilação natural em todos os cômodos.',
    imagemPlaceholder: '/modelos/cm-02.png'
  },
  {
    id: 'cm-03',
    nome: 'Modelo Premium CM-03',
    categoria: 'media',
    areaTotal: 78,
    quartos: 3,
    banheiros: 2,
    vagasGaragem: 2,
    comodo: [
      { nome: 'Sala de Estar Ampla', area: 18 },
      { nome: 'Cozinha Planejada', area: 12 },
      { nome: 'Suíte Master', area: 14 },
      { nome: 'Quarto 2', area: 10 },
      { nome: 'Quarto 3/Escritório', area: 9 },
      { nome: 'Banheiro Social', area: 5 },
      { nome: 'Lavanderia', area: 5 },
      { nome: 'Garagem Dupla', area: 5 }
    ],
    custoEstimado: 98000,
    prazoExecucao: 120,
    descricao: 'Modelo premium com acabamento superior. Três quartos (um reversível para escritório), garagem dupla, lavanderia independente e cozinha planejada.',
    especificacoes: {
      fundacao: 'Radiér protendido com impermeabilização',
      estrutura: 'Steel frame leve com isolamento acústico',
      alvenaria: 'Drywall interno + placa cimentícia externa',
      cobertura: 'Shingle asfáltico com OSB estrutural',
      instalacaoEletrica: 'Solar fotovoltaico 3kWp, automação completa',
      instalacaoHidraulica: 'Reuso água pluvial, aquecimento solar 400L',
      acabamento: 'Porcelanato grande formato, MDF laqueado, vidro temperado'
    },
    plantaBaixaDescricao: 'Planta retangular 12x6.5m. Garagem dupla frontal. Living amplo com integração total. Suíte com banheiro privativo e nicho. Quintal lateral com jardim.',
    imagemPlaceholder: '/modelos/cm-03.png'
  }
];

export function getModeloPorId(id: string): ModeloCasa | undefined {
  return modelosCasas.find(m => m.id === id);
}

export function getModelosPorCategoria(categoria: 'pequena' | 'media'): ModeloCasa[] {
  return modelosCasas.filter(m => m.categoria === categoria);
}

export function buscarModelos(termo: string): ModeloCasa[] {
  const termoLower = termo.toLowerCase();
  return modelosCasas.filter(m =>
    m.nome.toLowerCase().includes(termoLower) ||
    m.descricao.toLowerCase().includes(termoLower) ||
    m.quartos.toString() === termo
  );
}
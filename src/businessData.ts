import { BusinessScenario, ROIResult } from './types';

export const DEFAULT_SCENARIOS: BusinessScenario[] = [
  {
    id: 'ecommerce',
    name: 'E-commerce de Moda',
    category: 'Vendas Online',
    icon: 'ShoppingBag',
    initialInvestment: 15000,
    monthlyRevenue: 12000,
    monthlyCosts: 8500,
    pros: [
      'Baixo custo operacional fixo (sem aluguel físico)',
      'Funciona 24 horas por dia, 7 dias por semana',
      'Público-alvo nacional e facilidade de escala'
    ],
    cons: [
      'Alta concorrência com grandes varejistas',
      'Dependência forte de anúncios pagos (tráfego pago)',
      'Custos logísticos e fretes podem corroer a margem'
    ]
  },
  {
    id: 'food_truck',
    name: 'Food Truck de Hambúrguer',
    category: 'Alimentação',
    icon: 'Truck',
    initialInvestment: 65000,
    monthlyRevenue: 25000,
    monthlyCosts: 17500,
    pros: [
      'Flexibilidade de mudar de local focado em eventos',
      'Margens de lucro excelentes no setor de fast food',
      'Interação direta com o público e engajamento rápido'
    ],
    cons: [
      'Dependente de clima (chuvas reduzem as vendas)',
      'Burocracia com alvarás e licenças municipais',
      'Manutenção cara do veículo e custos de combustível'
    ]
  },
  {
    id: 'cafe',
    name: 'Cafeteria Tradicional',
    category: 'Comércio / Serviço',
    icon: 'Coffee',
    initialInvestment: 120000,
    monthlyRevenue: 35000,
    monthlyCosts: 26000,
    pros: [
      'Produto de alto giro e consumo recorrente (fidelização)',
      'Ambiente agradável e boa oportunidade de vendas extras',
      'Alto valor agregado em cafés especiais e acompanhamentos'
    ],
    cons: [
      'Custo de aluguel fixo e ponto comercial costuma ser alto',
      'Desperdício de insumos se a gestão não for rígida',
      'Necessidade de equipe presencial qualificada (baristas)'
    ]
  },
  {
    id: 'agencia',
    name: 'Agência Digital de Marketing',
    category: 'Serviços B2B',
    icon: 'Laptop',
    initialInvestment: 5000,
    monthlyRevenue: 15000,
    monthlyCosts: 7000,
    pros: [
      'Investimento inicial quase zero (apenas computador e internet)',
      'Operação 100% remota (home office)',
      'Contratos mensais recorrentes (receita previsível)'
    ],
    cons: [
      'Exige prospecção ativa e constante de novos clientes',
      'Alta rotatividade de clientes (churn rate)',
      'Grande dependência de profissionais especializados e reuniões'
    ]
  },
  {
    id: 'mercadinho',
    name: 'Minimercado de Bairro',
    category: 'Comércio Local',
    icon: 'Store',
    initialInvestment: 85000,
    monthlyRevenue: 45000,
    monthlyCosts: 38500,
    pros: [
      'Demanda garantida por produtos essenciais',
      'Tráfego diário natural de moradores locais',
      'Resistente a crises econômicas e booms virtuais'
    ],
    cons: [
      'Margem de lucro muito estreita por item',
      'Necessidade de alto capital para manter estoque variado',
      'Horário de trabalho exaustivo, incluindo sábados e domingos'
    ]
  }
];

export function calculateROI(
  initialInvestment: number,
  monthlyRevenue: number,
  monthlyCosts: number
): ROIResult {
  const monthlyNetProfit = monthlyRevenue - monthlyCosts;
  const annualNetProfit = monthlyNetProfit * 12;
  const isProfitable = monthlyNetProfit > 0;

  // Payback period
  let paybackPeriodMonths = 1200; // Cap at 100 years if unprofitable
  if (isProfitable) {
    paybackPeriodMonths = Math.round((initialInvestment / monthlyNetProfit) * 10) / 10;
  }

  // Annual ROI
  const roiAnnualPercentage = initialInvestment > 0 
    ? Math.round((annualNetProfit / initialInvestment) * 100 * 10) / 10
    : 0;

  // ROI Multiplier over 3 years
  const investmentMultiplier3Years = initialInvestment > 0
    ? Math.round(((monthlyNetProfit * 36) / initialInvestment) * 10) / 10
    : 0;

  return {
    monthlyNetProfit,
    annualNetProfit,
    roiAnnualPercentage,
    paybackPeriodMonths,
    investmentMultiplier3Years,
    isProfitable,
  };
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function getSeverityColor(months: number, isProfitable: boolean): {
  bg: string;
  text: string;
  border: string;
  label: string;
  emoji: string;
} {
  if (!isProfitable) {
    return {
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-200',
      label: 'Negócio operando no vermelho (Lucro negativo)!',
      emoji: '⚠️'
    };
  }

  if (months <= 6) {
    return {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      label: 'Excelente! Retorno super rápido (Menos de 6 meses)',
      emoji: '⚡'
    };
  } else if (months <= 12) {
    return {
      bg: 'bg-teal-50',
      text: 'text-teal-700',
      border: 'border-teal-200',
      label: 'Muito bom! Retorno rápido (De 6 a 12 meses)',
      emoji: '🎯'
    };
  } else if (months <= 24) {
    return {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      label: 'Moderado! Retorno saudável padrão (De 1 a 2 anos)',
      emoji: '⏳'
    };
  } else {
    return {
      bg: 'bg-orange-50',
      text: 'text-orange-700',
      border: 'border-orange-200',
      label: 'Longo prazo! Retorno demorado (Mais de 2 anos)',
      emoji: '📈'
    };
  }
}

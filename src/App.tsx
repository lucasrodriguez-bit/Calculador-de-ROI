import React, { useState } from 'react';
import { 
  Calculator, 
  Plus, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  HelpCircle,
  TrendingDown,
  Info,
  Layers,
  FileSpreadsheet,
  CheckCircle,
  ThumbsUp,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { BusinessScenario } from './types';
import { DEFAULT_SCENARIOS, calculateROI, formatBRL, getSeverityColor } from './businessData';
import TemplateCard from './components/TemplateCard';
import PaybackChart from './components/PaybackChart';
import ProsCons from './components/ProsCons';
import ComparePanel from './components/ComparePanel';

export default function App() {
  // Session scenarios store
  const [scenarios, setScenarios] = useState<BusinessScenario[]>(DEFAULT_SCENARIOS);
  const [activeScenarioId, setActiveScenarioId] = useState<string>('ecommerce');

  // Currently active scenario object helper
  const activeScenario = scenarios.find((s) => s.id === activeScenarioId) || scenarios[0];

  // Helper to update active scenario fields
  const updateActiveScenarioField = <K extends keyof BusinessScenario>(
    field: K,
    value: BusinessScenario[K]
  ) => {
    setScenarios((prev) =>
      prev.map((s) => (s.id === activeScenarioId ? { ...s, [field]: value } : s))
    );
  };

  // Create a brand new custom scenario
  const handleCreateCustomScenario = () => {
    const customId = `custom_${Date.now()}`;
    const newCustom: BusinessScenario = {
      id: customId,
      name: `Meu Negócio Personalizado ${scenarios.filter((s) => s.isCustom).length + 1}`,
      category: 'Simulação Livre',
      icon: 'Sparkles',
      initialInvestment: 30000,
      monthlyRevenue: 15000,
      monthlyCosts: 10000,
      pros: ['Maior flexibilidade operacional', 'Ideia personalizada baseada no seu mercado'],
      cons: ['Risco do pioneirismo', 'As premissas de vendas precisam ser validadas em campo'],
      isCustom: true,
    };

    setScenarios((prev) => [...prev, newCustom]);
    setActiveScenarioId(customId);
  };

  // Reset scenarios back to default values
  const handleResetToDefaults = () => {
    if (confirm('Deseja mesmo redefinir todos os dados para os valores padrão de fábrica?')) {
      setScenarios(DEFAULT_SCENARIOS);
      setActiveScenarioId('ecommerce');
    }
  };

  // Excluir um cenário do simulador
  const handleDeleteScenario = (id: string) => {
    if (scenarios.length <= 1) {
      alert('Você precisa manter pelo menos um negócio ativo no sistema!');
      return;
    }
    const scenarioToDelete = scenarios.find((s) => s.id === id);
    const scenarioName = scenarioToDelete ? scenarioToDelete.name : 'este cenário';
    if (confirm(`Deseja mesmo excluir "${scenarioName}"?`)) {
      const remainingScenarios = scenarios.filter((s) => s.id !== id);
      setScenarios(remainingScenarios);
      
      // Se o cenário atualmente ativo foi excluído, selecione o primeiro da lista restante
      if (activeScenarioId === id) {
        setActiveScenarioId(remainingScenarios[0].id);
      }
    }
  };

  // Calculations for current active scenario
  const roiResult = calculateROI(
    activeScenario.initialInvestment,
    activeScenario.monthlyRevenue,
    activeScenario.monthlyCosts
  );

  const statusColorInfo = getSeverityColor(
    roiResult.paybackPeriodMonths,
    roiResult.isProfitable
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-8 px-4 sm:px-6 lg:px-8 select-text">
      {/* Container spacing framework */}
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Modern App Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-none border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-600 flex items-center justify-center rounded-none rotate-45 shrink-0 shadow-sm">
              <div className="w-4 h-4 bg-white -rotate-45"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-sans font-bold text-slate-900 text-base md:text-lg tracking-tight uppercase">
                  CALCULADORA DE ROI <span className="font-light text-slate-400">| FLUXO DE CAPITAL</span>
                </h1>
                <span className="bg-slate-900 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-none uppercase">
                  PRO
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Simule retorno financeiro, tempo de recuperação (payback) e prós/contras com balanço geométrico.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <button 
              onClick={handleCreateCustomScenario} 
              className="hover:text-emerald-600 transition-colors cursor-pointer"
            >
              Nova Simulação
            </button>
            <button 
              onClick={handleResetToDefaults} 
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Redefinir Modelos
            </button>
            <button 
              onClick={() => window.print()} 
              className="text-slate-900 border-b-2 border-emerald-600 pb-0.5 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              Exportar Relatório
            </button>
          </div>
        </header>

        {/* SECTION 1: Business Selector (Templates) */}
        <section id="template-selector-section" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-sans font-bold text-slate-800 text-[11px] uppercase tracking-widest flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-emerald-600" />
                Passo 1: Selecione seu Modelo de Negócio ou Crie um Novo
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Escolha uma predefinição para preencher dados iniciais automaticamente, depois ajuste livremente os parâmetros.
              </p>
            </div>

            <button
              id="create-custom-scenario-button"
              onClick={handleCreateCustomScenario}
              className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white bg-slate-900 hover:bg-emerald-600 px-4 py-2.5 rounded-none transition-all shadow-xs shrink-0 self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              Novo Negócio
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {scenarios.map((scenario) => (
              <TemplateCard
                key={scenario.id}
                scenario={scenario}
                isSelected={scenario.id === activeScenarioId}
                onSelect={() => setActiveScenarioId(scenario.id)}
                onDelete={() => handleDeleteScenario(scenario.id)}
              />
            ))}
          </div>
        </section>

        {/* SECTION 2: Dynamic ROI Calculator & Details Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Sliders Adjuster Frame */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-none p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block">Parâmetros de Entrada</span>
              <h3 className="font-sans font-bold text-slate-800 text-sm uppercase tracking-tight mt-1">
                {activeScenario.isCustom ? 'Configurar Negócio Próprio' : 'Customizar Modelo'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Insira os valores exatos usando o teclado ou deslize o seletor rápido para simular o ROI.
              </p>
            </div>

            {/* Custom Business Name (Only visible if type is custom) */}
            {activeScenario.isCustom && (
              <div className="relative mt-2">
                <label htmlFor="custom-business-name" className="text-[9px] font-bold text-slate-500 uppercase absolute -top-2 left-3 bg-white px-1 z-10">
                  Nome do Negócio
                </label>
                <input
                  id="custom-business-name"
                  type="text"
                  value={activeScenario.name}
                  onChange={(e) => updateActiveScenarioField('name', e.target.value)}
                  className="w-full border border-slate-200 p-3 text-xs font-bold text-slate-800 focus:outline-none focus:border-slate-800 bg-slate-50/50 focus:bg-white transition-all uppercase rounded-none"
                  placeholder="DIGITE O NOME DO SEU INVESTIMENTO"
                  maxLength={40}
                />
              </div>
            )}

            {/* INPUT 1: Initial Investment */}
            <div className="space-y-2">
              <div className="relative mt-2">
                <label className="text-[9px] font-bold text-slate-500 uppercase absolute -top-2 left-3 bg-white px-1 z-10 flex items-center gap-1">
                  1. Custo de Investimento Inicial
                  <span className="group relative cursor-help">
                    <Info className="w-3 h-3 text-slate-400" />
                    <span className="pointer-events-none absolute left-0 bottom-full mb-1.5 w-48 rounded-none bg-slate-900 p-2 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100 z-10 font-normal leading-normal uppercase tracking-wider">
                      Capital gasto para colocar o negócio de pé (equipamentos, estoque inicial, site, reformas, etc).
                    </span>
                  </span>
                </label>
                
                <div className="flex items-center border border-slate-200 hover:border-slate-400 bg-slate-50/50 focus-within:border-emerald-600 focus-within:bg-white transition-all rounded-none">
                  <span className="pl-4 font-bold text-slate-400 text-sm">R$</span>
                  <input
                    type="number"
                    min={500}
                    max={10000000}
                    value={activeScenario.initialInvestment}
                    onChange={(e) => updateActiveScenarioField('initialInvestment', Math.max(0, Number(e.target.value)))}
                    className="w-full p-3 pt-4 text-base font-bold text-slate-800 bg-transparent focus:outline-none"
                  />
                </div>
              </div>
              <input
                id="investment-slider"
                type="range"
                min={500}
                max={500000}
                step={500}
                value={activeScenario.initialInvestment > 500000 ? 500000 : activeScenario.initialInvestment}
                onChange={(e) => updateActiveScenarioField('initialInvestment', Number(e.target.value))}
                className="w-full h-1 bg-slate-150 accent-emerald-600 cursor-pointer rounded-none"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-mono tracking-wider font-bold">
                <span>R$ 500</span>
                <span>R$ 150K</span>
                <span>R$ 500K+</span>
              </div>
            </div>

            {/* INPUT 2: Monthly Revenue */}
            <div className="space-y-2">
              <div className="relative mt-2">
                <label className="text-[9px] font-bold text-slate-500 uppercase absolute -top-2 left-3 bg-white px-1 z-10 flex items-center gap-1">
                  2. Faturamento Mensal Estimado
                  <span className="group relative cursor-help">
                    <Info className="w-3 h-3 text-slate-400" />
                    <span className="pointer-events-none absolute left-0 bottom-full mb-1.5 w-48 rounded-none bg-slate-900 p-2 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100 z-10 font-normal leading-normal uppercase tracking-wider">
                      O total de faturamento bruto que você estima receber em vendas todo mês.
                    </span>
                  </span>
                </label>
                
                <div className="flex items-center border border-slate-200 hover:border-slate-400 bg-slate-50/50 focus-within:border-teal-600 focus-within:bg-white transition-all rounded-none">
                  <span className="pl-4 font-bold text-slate-400 text-sm">R$</span>
                  <input
                    type="number"
                    min={0}
                    max={10000000}
                    value={activeScenario.monthlyRevenue}
                    onChange={(e) => updateActiveScenarioField('monthlyRevenue', Math.max(0, Number(e.target.value)))}
                    className="w-full p-3 pt-4 text-base font-bold text-slate-800 bg-transparent focus:outline-none"
                  />
                </div>
              </div>
              <input
                id="revenue-slider"
                type="range"
                min={0}
                max={150000}
                step={500}
                value={activeScenario.monthlyRevenue > 150000 ? 150000 : activeScenario.monthlyRevenue}
                onChange={(e) => updateActiveScenarioField('monthlyRevenue', Number(e.target.value))}
                className="w-full h-1 bg-slate-150 accent-teal-600 cursor-pointer rounded-none"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-mono tracking-wider font-bold">
                <span>R$ 0</span>
                <span>R$ 50K</span>
                <span>R$ 150K+</span>
              </div>
            </div>

            {/* INPUT 3: Operating Costs */}
            <div className="space-y-2">
              <div className="relative mt-2">
                <label className="text-[9px] font-bold text-slate-500 uppercase absolute -top-2 left-3 bg-white px-1 z-10 flex items-center gap-1">
                  3. Gastos Operacionais Mensais
                  <span className="group relative cursor-help">
                    <Info className="w-3 h-3 text-slate-400" />
                    <span className="pointer-events-none absolute left-0 bottom-full mb-1.5 w-48 rounded-none bg-slate-900 p-2 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100 z-10 font-normal leading-normal uppercase tracking-wider">
                      Despesas fixas e variáveis recorrentes para rodar a operação todos os meses (aluguel, salários, marketing, matéria-prima, etc).
                    </span>
                  </span>
                </label>
                
                <div className="flex items-center border border-slate-200 hover:border-slate-400 bg-slate-50/50 focus-within:border-rose-500 focus-within:bg-white transition-all rounded-none">
                  <span className="pl-4 font-bold text-slate-400 text-sm">R$</span>
                  <input
                    type="number"
                    min={0}
                    max={10000000}
                    value={activeScenario.monthlyCosts}
                    onChange={(e) => updateActiveScenarioField('monthlyCosts', Math.max(0, Number(e.target.value)))}
                    className="w-full p-3 pt-4 text-base font-bold text-slate-800 bg-transparent focus:outline-none"
                  />
                </div>
              </div>
              <input
                id="costs-slider"
                type="range"
                min={0}
                max={120000}
                step={500}
                value={activeScenario.monthlyCosts > 120000 ? 120000 : activeScenario.monthlyCosts}
                onChange={(e) => updateActiveScenarioField('monthlyCosts', Number(e.target.value))}
                className="w-full h-1 bg-slate-150 accent-rose-500 cursor-pointer rounded-none"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-mono tracking-wider font-bold">
                <span>R$ 0</span>
                <span>R$ 40K</span>
                <span>R$ 120K+</span>
              </div>
            </div>

            {/* Quick Result Box: Net Profit */}
            <div className="bg-slate-50 rounded-none p-4 border border-slate-200 text-[11px] text-slate-600 space-y-2 font-sans">
              <div className="font-bold text-slate-700 uppercase tracking-wide flex items-center justify-between">
                <span>Demonstrativo Líquido Simplificado</span>
                <span className="font-mono text-[9px] bg-slate-200 text-slate-700 px-1.5 py-0.2">DRE</span>
              </div>
              <p className="leading-tight">
                Faturamento bruto subtraído dos saques de custos operacionais geram o seguinte fluxo de sobra mensal livre:
              </p>
              <div className="font-mono bg-white rounded-none p-3 border border-slate-200 text-center font-bold text-[13px] text-slate-800">
                {formatBRL(activeScenario.monthlyRevenue)} - {formatBRL(activeScenario.monthlyCosts)} ={' '}
                <span className={roiResult.monthlyNetProfit >= 0 ? 'text-emerald-600' : 'text-rose-500'}>
                  {formatBRL(roiResult.monthlyNetProfit)} ao mês
                </span>
              </div>
            </div>

            {/* Break-even box from design HTML */}
            <div className="bg-slate-950 text-white p-5 rounded-none flex items-center justify-between border border-slate-800">
              <div>
                <p className="text-[9px] uppercase opacity-60 tracking-widest font-bold">Ponto de Equilíbrio Projetado</p>
                <p className="text-xl font-bold font-sans uppercase">
                  {roiResult.isProfitable ? `${roiResult.paybackPeriodMonths} Meses` : 'Inviável'}
                </p>
              </div>
              <div className="h-10 w-10 border-2 border-emerald-500 rounded-none flex items-center justify-center rotate-45 shrink-0 bg-slate-900/50">
                <span className="text-[9px] font-bold tracking-widest -rotate-45 text-emerald-400">PAY</span>
              </div>
            </div>

          </div>

          {/* RIGHT: Live Visual ROI & Payback KPIs Dashboard */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Main Return Dashboard Widget */}
            <div className="bg-white border border-slate-200 rounded-none p-6 shadow-sm space-y-6">
              
              {/* Header metrics info */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Painel Gerencial de Desempenho</span>
                  <h3 className="font-sans font-bold text-slate-900 text-sm uppercase tracking-tight mt-1">
                    {activeScenario.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Investimento Total</span>
                  <span className="font-mono font-bold text-slate-900 text-xs bg-slate-100 border border-slate-200 px-2 py-0.5">
                    {formatBRL(activeScenario.initialInvestment)}
                  </span>
                </div>
              </div>

              {/* Core Output Highlight Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Metric A: Time of payback duration (Tempo de investimento / payback period) */}
                <div className="bg-white border border-slate-200 p-8 flex flex-col justify-between relative overflow-hidden rounded-none min-h-[220px]">
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <div className="w-24 h-24 border-[12px] border-slate-900 rounded-full"></div>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">
                      Tempo de Recuperação (Payback)
                    </span>
                    <div className="mt-2 flex items-baseline gap-1">
                      {roiResult.isProfitable ? (
                        <>
                          <span className="text-6xl font-black text-slate-900 italic tracking-tight">
                            {String(roiResult.paybackPeriodMonths).padStart(2, '0')}
                          </span>
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                            {roiResult.paybackPeriodMonths === 1 ? 'mês' : 'meses'}
                          </span>
                        </>
                      ) : (
                        <span className="text-3xl font-black text-rose-600 leading-snug uppercase tracking-tight">
                          Sem Retorno
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
                    {roiResult.isProfitable ? (
                      <div>
                        Em <strong className="text-slate-900 font-bold">{roiResult.paybackPeriodMonths} {roiResult.paybackPeriodMonths === 1 ? 'mês' : 'meses'}</strong>, o lucro gerado líquido resgata toda a aplicação inicial.
                      </div>
                    ) : (
                      <div className="text-rose-600 font-medium uppercase tracking-wide text-[10px]">
                        Operação com prejuízo líquido recorrente.
                      </div>
                    )}
                  </div>
                </div>

                {/* Metric B: ROI % Anual */}
                <div className="bg-white border border-slate-200 p-8 flex flex-col justify-between relative overflow-hidden rounded-none min-h-[220px]">
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <div className="w-24 h-24 border-[12px] border-slate-900"></div>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">
                      Retorno Anual Estimado (ROI)
                    </span>
                    <div className="mt-2 flex items-baseline gap-1">
                      {roiResult.isProfitable ? (
                        <>
                          <span className="text-5xl font-black text-emerald-600 tracking-tight">
                            {roiResult.roiAnnualPercentage}
                          </span>
                          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest pl-1">
                            % a.a.
                          </span>
                        </>
                      ) : (
                        <span className="text-3xl font-black text-rose-600 leading-snug uppercase tracking-tight">
                          Negativo
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
                    {roiResult.isProfitable ? (
                      <div>
                        Gera <strong className="text-slate-900 font-bold">{formatBRL(roiResult.annualNetProfit)}</strong> líquido por ano. Equivale a <strong className="text-emerald-700 font-bold">{roiResult.roiAnnualPercentage}%</strong> anual.
                      </div>
                    ) : (
                      <div className="text-rose-500 font-medium uppercase tracking-wide text-[10px]">
                        Prejuízo anual estimado em {formatBRL(Math.abs(roiResult.annualNetProfit))}.
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Status Alert Banner with custom color severity indicator */}
              <div className={`p-4 border rounded-none flex items-start gap-3 transition-colors duration-300 ${statusColorInfo.bg} ${statusColorInfo.border} ${statusColorInfo.text}`}>
                <span className="text-lg shrink-0 mt-0.5">{statusColorInfo.emoji}</span>
                <div className="text-xs space-y-1">
                  <div className="font-bold uppercase tracking-wider text-[10px]">{statusColorInfo.label}</div>
                  <p className="opacity-90 leading-normal">
                    {roiResult.isProfitable 
                      ? `Multiplicador em 3 anos: Este investimento renderá ${roiResult.investmentMultiplier3Years}x o capital investido inicial (totalizando faturamento líquido acumulado de ${formatBRL(roiResult.monthlyNetProfit * 36)})`
                      : 'Revise os valores operacionais. Ajuste os sliders de faturamento anual ou limite os gastos para equilibrar o caixa do negócio.'
                    }
                  </p>
                </div>
              </div>

            </div>

            {/* Payback Visual Curve Chart */}
            <PaybackChart
              initialInvestment={activeScenario.initialInvestment}
              monthlyNetProfit={roiResult.monthlyNetProfit}
              paybackMonths={roiResult.paybackPeriodMonths}
              isProfitable={roiResult.isProfitable}
            />

          </div>

        </div>

        {/* SECTION 3: Pros & Cons Lists */}
        <section id="pros-cons-section" className="bg-white border border-slate-200 rounded-none p-6 shadow-sm space-y-4">
          <div>
            <h3 className="font-sans font-bold text-slate-900 text-[11px] uppercase tracking-widest flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-slate-900" />
              BALANÇO ESTRATÉGICO: PRÓS & CONTRAS DO NEGÓCIO
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {activeScenario.isCustom
                ? 'Registre os pontos positivos e negativos para avaliar o investimento com total clareza geométrica.'
                : 'Fatores estratégicos do mercado atual mapeados para reflexão antecipada.'}
            </p>
          </div>

          <ProsCons
            pros={activeScenario.pros}
            cons={activeScenario.cons}
            isEditable={activeScenario.isCustom}
            onUpdatePros={(updatedPros) => updateActiveScenarioField('pros', updatedPros)}
            onUpdateCons={(updatedCons) => updateActiveScenarioField('cons', updatedCons)}
          />
        </section>

        {/* SECTION 4: Comparative Ranking list */}
        <section id="comparison-ranking-section">
          <ComparePanel
            scenarios={scenarios}
            activeScenarioId={activeScenarioId}
            onSelectScenario={(id) => setActiveScenarioId(id)}
          />
        </section>

        {/* FOOTER & EXPLAINER CARD */}
        <footer className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-500 bg-white p-6 rounded-none border border-slate-200 shadow-xs leading-relaxed">
          <div className="space-y-2">
            <h5 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider text-[10px]">
              <div className="w-1.5 h-1.5 bg-slate-900" /> O que é o ROI?
            </h5>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              O Retorno Sobre Investimento (ROI) indica quanto lucro você obtém proporcionalmente ao valor investido em custos iniciais. É crucial para comparar alternativas de investimento de capital.
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider text-[10px]">
              <div className="w-1.5 h-1.5 bg-slate-900" /> O que é Payback?
            </h5>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              É o tempo de espera necessário para recuperar cada centavo inicial aplicado. Quanto menor o número de meses, mais rápido você diminui sua exposição ao risco de perdas de mercado.
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider text-[10px]">
              <div className="w-1.5 h-1.5 bg-slate-900" /> Decisão Geométrica
            </h5>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              Equilibrar baixo capital inicial de entrada com alto retorno líquido mensal recorrente desenha um desenho financeiro ideal, salvaguardando a estabilidade do investidor independente.
            </p>
          </div>
        </footer>

        {/* Bottom design strip */}
        <div className="h-10 border-t border-slate-200 bg-white px-6 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <span>Calculadora Simples de ROI</span>
          <span className="text-slate-300">|</span>
          <span>Modelo de Balanço Geométrico</span>
        </div>

      </div>
    </div>
  );
}

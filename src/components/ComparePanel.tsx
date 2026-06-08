import React from 'react';
import { BusinessScenario } from '../types';
import { calculateROI, formatBRL } from '../businessData';
import { ArrowDownAZ, Star, HelpCircle } from 'lucide-react';

interface ComparePanelProps {
  scenarios: BusinessScenario[];
  activeScenarioId: string;
  onSelectScenario: (id: string) => void;
}

export default function ComparePanel({
  scenarios,
  activeScenarioId,
  onSelectScenario,
}: ComparePanelProps) {
  // Map scenarios to include calculated results
  const items = scenarios.map((s) => {
    const result = calculateROI(s.initialInvestment, s.monthlyRevenue, s.monthlyCosts);
    return {
      scenario: s,
      result,
    };
  });

  // Sort items by payback period (fastest first), or unfeasible ones last
  const sortedItems = [...items].sort((a, b) => {
    const aProf = a.result.isProfitable;
    const bProf = b.result.isProfitable;
    
    if (aProf && !bProf) return -1;
    if (!aProf && bProf) return 1;
    if (!aProf && !bProf) return 0;
    
    return a.result.paybackPeriodMonths - b.result.paybackPeriodMonths;
  });

  // Find max payback period to scale the visual progress bars properly
  const maxPaybackVal = Math.max(
    ...sortedItems.filter(i => i.result.isProfitable).map(i => i.result.paybackPeriodMonths),
    12
  );

  return (
    <div className="w-full bg-white border border-slate-200 rounded-none p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="font-sans font-bold text-slate-800 text-xs uppercase tracking-widest">
            Comparador de Tempo de Investimento (Payback)
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Comparação direta dos negócios ordenados por menor tempo de retorno
          </p>
        </div>
        <div className="p-2 rounded-none bg-slate-100 text-slate-500 border border-slate-200">
          <ArrowDownAZ className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-4">
        {sortedItems.map((item, idx) => {
          const isActive = item.scenario.id === activeScenarioId;
          const { isProfitable, paybackPeriodMonths, roiAnnualPercentage } = item.result;
          const pct = isProfitable 
            ? Math.min(100, (paybackPeriodMonths / maxPaybackVal) * 100) 
            : 100;

          // Color based on payback speed
          let strokeColor = 'bg-slate-300';
          let textColor = 'text-slate-600';
          let badgeText = '';

          if (!isProfitable) {
            strokeColor = 'bg-rose-450 bg-rose-500';
            textColor = 'text-rose-500';
            badgeText = 'Sem Retorno';
          } else if (paybackPeriodMonths <= 6) {
            strokeColor = 'bg-emerald-600';
            textColor = 'text-emerald-600 font-bold';
            badgeText = '⚡ Retorno Flash';
          } else if (paybackPeriodMonths <= 12) {
            strokeColor = 'bg-teal-600';
            textColor = 'text-teal-600 font-semibold';
            badgeText = '👍 Retorno Rápido';
          } else if (paybackPeriodMonths <= 24) {
            strokeColor = 'bg-amber-600';
            textColor = 'text-amber-600 font-medium';
            badgeText = '⏳ Retorno Médio';
          } else {
            strokeColor = 'bg-orange-600';
            textColor = 'text-orange-600';
            badgeText = '📉 Longo Prazo';
          }

          return (
            <div
              id={`compare-row-${item.scenario.id}`}
              key={item.scenario.id}
              onClick={() => onSelectScenario(item.scenario.id)}
              className={`p-3 rounded-none border transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isActive
                  ? 'bg-slate-50/80 border-slate-400 ring-1 ring-slate-400/20'
                  : 'bg-white border-slate-200/50 hover:bg-slate-50/40 hover:border-slate-300'
              }`}
            >
              {/* Left Column: Business name and selection position */}
              <div className="flex items-center gap-3 min-w-[180px]">
                <div className="flex items-center justify-center w-6 h-6 rounded-none bg-slate-900 font-mono text-[10px] font-bold text-white">
                  {idx + 1}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans font-bold text-xs uppercase tracking-tight text-slate-800">
                      {item.scenario.name}
                    </span>
                    {item.scenario.isCustom && (
                      <span className="bg-slate-900 text-white font-mono text-[8px] font-bold px-1 py-0.2 rounded-none">
                        SIMULAÇÃO
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 block -mt-0.5 font-sans">
                    INV: {formatBRL(item.scenario.initialInvestment)}
                  </span>
                </div>
              </div>

              {/* Middle Column: Progress bar indicating payback months */}
              <div className="flex-1 min-w-[120px]">
                <div className="flex justify-between items-center text-[9px] mb-1 uppercase font-bold tracking-wider">
                  <span className="text-slate-400">Tempo de Espera</span>
                  <span className={`font-mono ${textColor}`}>
                    {isProfitable 
                      ? `${paybackPeriodMonths} ${paybackPeriodMonths === 1 ? 'mês' : 'meses'}` 
                      : 'Negócio com Prejuízo'
                    }
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-150 rounded-none overflow-hidden border border-slate-200">
                  <div
                    className={`h-full rounded-none transition-all duration-500 ${strokeColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Right Column: ROI and Tag Badge */}
              <div className="flex items-center justify-between sm:justify-end gap-3 min-w-[130px] border-t sm:border-0 pt-2 sm:pt-0 border-slate-100">
                <div className="text-right">
                  <span className="text-[8px] text-slate-400 block font-bold uppercase tracking-wider">ROI ANUAL %</span>
                  <span className={`text-xs font-mono font-bold ${isProfitable ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {isProfitable ? `+${roiAnnualPercentage}%` : 'Sem retorno'}
                  </span>
                </div>
                <span className="inline-block px-2 py-0.5 rounded-none bg-slate-100 border border-slate-200 text-[9px] font-sans font-bold uppercase tracking-wider text-slate-600 text-center whitespace-nowrap min-w-[95px]">
                  {badgeText}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

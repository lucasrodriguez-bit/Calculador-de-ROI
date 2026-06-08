import React from 'react';
import { 
  ShoppingBag, 
  Truck, 
  Coffee, 
  Laptop, 
  Store, 
  Sparkles,
  Trash2
} from 'lucide-react';
import { BusinessScenario } from '../types';
import { formatBRL, calculateROI } from '../businessData';

interface TemplateCardProps {
  scenario: BusinessScenario;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: (e: React.MouseEvent) => void;
  key?: string;
}

// Icon mapper helper
const getIcon = (iconName: string, className: string) => {
  const props = { className, size: 20 };
  switch (iconName) {
    case 'ShoppingBag':
      return <ShoppingBag className={className} size={20} />;
    case 'Truck':
      return <Truck className={className} size={20} />;
    case 'Coffee':
      return <Coffee className={className} size={20} />;
    case 'Laptop':
      return <Laptop className={className} size={20} />;
    case 'Store':
      return <Store className={className} size={20} />;
    default:
      return <Sparkles className={className} size={20} />;
  }
};

export default function TemplateCard({ scenario, isSelected, onSelect, onDelete }: TemplateCardProps) {
  const result = calculateROI(
    scenario.initialInvestment,
    scenario.monthlyRevenue,
    scenario.monthlyCosts
  );

  return (
    <div
      id={`template-card-${scenario.id}`}
      onClick={onSelect}
      className={`relative w-full text-left p-4 rounded-none border transition-all duration-300 flex flex-col justify-between h-full group cursor-pointer ${
        isSelected
          ? 'bg-slate-50 border-emerald-600 shadow-sm ring-1 ring-emerald-600/30'
          : 'bg-white border-slate-200 hover:border-slate-400'
      }`}
    >
      <div className="w-full">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-none transition-colors duration-300 flex items-center justify-center shrink-0 ${
              isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
            }`}>
              {getIcon(scenario.icon, 'w-4 h-4')}
            </div>
            <div className="pr-6">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-sans">
                {scenario.category}
              </span>
              <h3 className="font-sans font-bold text-slate-800 text-xs leading-snug uppercase tracking-tight">
                {scenario.name}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {isSelected && (
              <div className="w-2.5 h-2.5 bg-emerald-600 animate-pulse" />
            )}
            <button
              id={`delete-scenario-${scenario.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onDelete(e);
              }}
              className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all cursor-pointer opacity-70 sm:opacity-0 sm:group-hover:opacity-100 rounded-none z-10"
              title="Excluir este negócio"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Short info row */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Investimento</span>
            <span className="text-xs font-semibold font-mono text-slate-700">
              {formatBRL(scenario.initialInvestment)}
            </span>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Payback Esperado</span>
            <span className="text-xs font-bold font-mono text-emerald-600">
              {result.paybackPeriodMonths > 0 && result.isProfitable 
                ? `${result.paybackPeriodMonths} m` 
                : 'N/A'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

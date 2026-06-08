import React, { useState } from 'react';
import { Check, AlertTriangle, Plus, Trash2 } from 'lucide-react';

interface ProsConsProps {
  pros: string[];
  cons: string[];
  isEditable?: boolean;
  onUpdatePros?: (newPros: string[]) => void;
  onUpdateCons?: (newCons: string[]) => void;
}

export default function ProsCons({
  pros,
  cons,
  isEditable = false,
  onUpdatePros,
  onUpdateCons,
}: ProsConsProps) {
  const [newPro, setNewPro] = useState('');
  const [newCon, setNewCon] = useState('');

  const handleAddPro = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPro.trim() && onUpdatePros) {
      onUpdatePros([...pros, newPro.trim()]);
      setNewPro('');
    }
  };

  const handleAddCon = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCon.trim() && onUpdateCons) {
      onUpdateCons([...cons, newCon.trim()]);
      setNewCon('');
    }
  };

  const handleRemovePro = (index: number) => {
    if (onUpdatePros) {
      onUpdatePros(pros.filter((_, i) => i !== index));
    }
  };

  const handleRemoveCon = (index: number) => {
    if (onUpdateCons) {
      onUpdateCons(cons.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Pros Panel */}
      <div className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-none">
        <h4 className="font-sans font-bold text-emerald-700 text-xs uppercase tracking-widest flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-emerald-500"></div>
          Prós Estratégicos
        </h4>

        {pros.length === 0 ? (
          <p className="text-xs text-slate-400 italic py-2 font-sans uppercase tracking-wider">
            Nenhum benefício listado ainda.
          </p>
        ) : (
          <ul className="space-y-4">
            {pros.map((pro, idx) => {
              // Try to split bold first phrase if possible, or just present it beautifully
              const parts = pro.split(' (');
              const mainText = parts[0];
              const contextText = parts[1] ? ` (${parts[1]}` : '';

              return (
                <li key={idx} className="flex gap-3 justify-between items-start text-xs leading-relaxed font-sans text-slate-600">
                  <div className="flex gap-3 items-start">
                    <span className="text-emerald-600 font-bold text-sm leading-none">+</span>
                    <p className="text-xs text-slate-600">
                      <span className="font-bold text-slate-800 block uppercase tracking-tight text-[10px] mb-0.5">
                        {mainText}
                      </span>
                      {contextText ? contextText.slice(1, -1) : 'Parâmetro estratégico e competitivo.'}
                    </p>
                  </div>
                  {isEditable && (
                    <button
                      id={`remove-pro-${idx}`}
                      onClick={() => handleRemovePro(idx)}
                      className="text-slate-400 hover:text-rose-600 transition-colors p-1 rounded-none hover:bg-rose-50 cursor-pointer shrink-0 ml-1"
                      title="Remover vantagem"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {isEditable && (
          <form onSubmit={handleAddPro} className="mt-6 flex gap-2 pt-4 border-t border-emerald-100">
            <input
              id="new-pro-input"
              type="text"
              placeholder="Adicionar vantagem..."
              value={newPro}
              onChange={(e) => setNewPro(e.target.value)}
              className="flex-1 bg-white border border-slate-200 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
            />
            <button
              id="add-pro-button"
              type="submit"
              disabled={!newPro.trim()}
              className="px-3 bg-slate-900 text-white font-bold text-[10px] uppercase tracking-wider hover:bg-emerald-600 disabled:opacity-40 transition-all rounded-none"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>

      {/* Cons Panel */}
      <div className="bg-rose-50/50 border border-rose-100 p-6 rounded-none">
        <h4 className="font-sans font-bold text-rose-700 text-xs uppercase tracking-widest flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-rose-500"></div>
          Riscos Identificados
        </h4>

        {cons.length === 0 ? (
          <p className="text-xs text-slate-400 italic py-2 font-sans uppercase tracking-wider">
            Nenhum risco listado ainda.
          </p>
        ) : (
          <ul className="space-y-4">
            {cons.map((con, idx) => {
              const parts = con.split(' (');
              const mainText = parts[0];
              const contextText = parts[1] ? ` (${parts[1]}` : '';

              return (
                <li key={idx} className="flex gap-3 justify-between items-start text-xs leading-relaxed font-sans text-slate-600">
                  <div className="flex gap-3 items-start">
                    <span className="text-rose-5050 text-rose-500 font-bold text-sm leading-none">-</span>
                    <p className="text-xs text-slate-600">
                      <span className="font-bold text-slate-800 block uppercase tracking-tight text-[10px] mb-0.5">
                        {mainText}
                      </span>
                      {contextText ? contextText.slice(1, -1) : 'Requer atenção operacional e mitigação.'}
                    </p>
                  </div>
                  {isEditable && (
                    <button
                      id={`remove-con-${idx}`}
                      onClick={() => handleRemoveCon(idx)}
                      className="text-slate-400 hover:text-rose-600 transition-colors p-1 rounded-none hover:bg-rose-50 cursor-pointer shrink-0 ml-1"
                      title="Remover alerta"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {isEditable && (
          <form onSubmit={handleAddCon} className="mt-6 flex gap-2 pt-4 border-t border-rose-100">
            <input
              id="new-con-input"
              type="text"
              placeholder="Adicionar alerta..."
              value={newCon}
              onChange={(e) => setNewCon(e.target.value)}
              className="flex-1 bg-white border border-slate-200 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-rose-500"
            />
            <button
              id="add-con-button"
              type="submit"
              disabled={!newCon.trim()}
              className="px-3 bg-slate-900 text-white font-bold text-[10px] uppercase tracking-wider hover:bg-rose-600 disabled:opacity-40 transition-all rounded-none"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

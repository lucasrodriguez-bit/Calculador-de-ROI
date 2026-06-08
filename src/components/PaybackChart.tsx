import React from 'react';
import { formatBRL } from '../businessData';

interface PaybackChartProps {
  initialInvestment: number;
  monthlyNetProfit: number;
  paybackMonths: number;
  isProfitable: boolean;
}

export default function PaybackChart({
  initialInvestment,
  monthlyNetProfit,
  paybackMonths,
  isProfitable,
}: PaybackChartProps) {
  // Chart standard dimensions
  const width = 600;
  const height = 240;
  const paddingX = 64;
  const paddingY = 32;

  // We plot 0 to 24 months or paybackMonths * 1.5, whichever is greater, up to 36 months helper limit
  const maxMonths = isProfitable && paybackMonths > 0 
    ? Math.min(36, Math.max(12, Math.round(paybackMonths * 1.5)))
    : 24;

  const steps = 6;
  const monthsData: { month: number; cumulativeProfit: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const month = Math.round((maxMonths / steps) * i);
    const cumulativeProfit = -initialInvestment + (monthlyNetProfit * month);
    monthsData.push({ month, cumulativeProfit });
  }

  // Calculate scales
  const minProfitVal = -initialInvestment;
  const maxProfitVal = -initialInvestment + (monthlyNetProfit * maxMonths);
  
  // Prevent division by zero
  const valRange = maxProfitVal - minProfitVal || 1;
  
  // Map coordinates
  const getX = (month: number) => {
    return paddingX + (month / maxMonths) * (width - paddingX * 2);
  };
  
  const getY = (val: number) => {
    // scale val from [minProfitVal, maxProfitVal] to [height - paddingY, paddingY]
    const ratio = (val - minProfitVal) / valRange;
    return height - paddingY - ratio * (height - paddingY * 2);
  };

  const zeroY = getY(0);

  // SVG Path strings
  const points = monthsData.map((d) => `${getX(d.month)},${getY(d.cumulativeProfit)}`);
  const linePath = points.join(' ');

  // Create area coordinates
  const areaPointsAbove = [];
  const areaPointsBelow = [];

  // Break-even point estimation on X coordinate
  let breakEvenX = -1;
  if (isProfitable && paybackMonths <= maxMonths) {
    breakEvenX = getX(paybackMonths);
  }

  return (
    <div className="w-full bg-white border border-slate-200 rounded-none p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 border-b border-slate-100 pb-4">
        <div>
          <h4 className="font-sans font-bold text-slate-800 text-xs uppercase tracking-widest">
            Curva de Recuperação e Lucro Projetado
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Evolução realística do caixa líquido acumulado ao longo de {maxMonths} meses
          </p>
        </div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0 text-[10px] font-bold uppercase tracking-wider">
          <span className="flex items-center gap-1.5 text-slate-500">
            <span className="inline-block w-2.5 h-2.5 bg-rose-500 rounded-none"></span> Recuperação
          </span>
          <span className="flex items-center gap-1.5 text-slate-500">
            <span className="inline-block w-2.5 h-2.5 bg-emerald-600 rounded-none"></span> Lucro Líquido
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto select-none">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[500px] h-auto drop-shadow-sm overflow-visible"
        >
          {/* Grid lines */}
          <line
            x1={paddingX}
            y1={paddingY}
            x2={width - paddingX}
            y2={paddingY}
            stroke="#f1f5f9"
            strokeWidth="1.5"
            strokeDasharray="4"
          />
          <line
            x1={paddingX}
            y1={height - paddingY}
            x2={width - paddingX}
            y2={height - paddingY}
            stroke="#f1f5f9"
            strokeWidth="1.5"
            strokeDasharray="4"
          />

          {/* Zero break-even horizontal line */}
          {zeroY > paddingY && zeroY < height - paddingY && (
            <g>
              <line
                x1={paddingX}
                y1={zeroY}
                x2={width - paddingX}
                y2={zeroY}
                stroke="#cbd5e1"
                strokeWidth="2"
              />
              <text
                x={paddingX - 8}
                y={zeroY + 4}
                className="font-mono text-[9px] fill-slate-400 text-right font-bold"
                textAnchor="end"
              >
                R$ 0
              </text>
            </g>
          )}

          {/* Y Axis bounds labels */}
          <text
            x={paddingX - 8}
            y={paddingY + 4}
            className="font-mono text-[9px] fill-emerald-700 font-bold"
            textAnchor="end"
          >
            {formatBRL(maxProfitVal)}
          </text>
          <text
            x={paddingX - 8}
            y={height - paddingY + 4}
            className="font-mono text-[9px] fill-rose-600 font-bold"
            textAnchor="end"
          >
            {formatBRL(minProfitVal)}
          </text>

          {/* Area under the curve: Red block below zero table */}
          {zeroY > paddingY && zeroY < height - paddingY && (
            <path
              d={`
                M ${getX(0)} ${getY(-initialInvestment)}
                L ${isProfitable && breakEvenX > 0 ? breakEvenX : getX(maxMonths)} ${isProfitable && breakEvenX > 0 ? zeroY : getY(-initialInvestment + monthlyNetProfit * maxMonths)}
                L ${isProfitable && breakEvenX > 0 ? breakEvenX : getX(maxMonths)} ${zeroY}
                L ${getX(0)} ${zeroY}
                Z
              `}
              fill="rgba(244, 63, 94, 0.05)"
            />
          )}

          {/* Area above zero table for profit */}
          {isProfitable && breakEvenX > 0 && (
            <path
              d={`
                M ${breakEvenX} ${zeroY}
                L ${getX(maxMonths)} ${getY(-initialInvestment + monthlyNetProfit * maxMonths)}
                L ${getX(maxMonths)} ${zeroY}
                Z
              `}
              fill="rgba(5, 150, 105, 0.05)"
            />
          )}

          {/* Connect points with main curve line */}
          <polyline
            fill="none"
            stroke={isProfitable ? '#059669' : '#e11d48'}
            strokeWidth="3.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
            points={linePath}
          />

          {/* Plot Data Dots */}
          {monthsData.map((d, idx) => {
            const x = getX(d.month);
            const y = getY(d.cumulativeProfit);
            const isAboveZero = d.cumulativeProfit >= 0;
            return (
              <g key={idx} className="group cursor-help">
                <rect
                  x={x - 4}
                  y={y - 4}
                  width="8"
                  height="8"
                  fill="white"
                  stroke={isAboveZero ? '#059669' : '#e11d48'}
                  strokeWidth="3"
                />
                {/* Micro tooltip */}
                <title>{`Mês ${d.month}: ${formatBRL(d.cumulativeProfit)}`}</title>
              </g>
            );
          })}

          {/* Label exact Breakeven point */}
          {isProfitable && breakEvenX > 0 && breakEvenX < width - paddingX && (
            <g>
              <line
                x1={breakEvenX}
                y1={zeroY}
                x2={breakEvenX}
                y2={paddingY - 5}
                stroke="#059669"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
              <rect
                x={breakEvenX - 44}
                y={paddingY - 10}
                width="88"
                height="18"
                rx="0"
                fill="#f0fdf4"
                stroke="#a7f3d0"
                strokeWidth="1"
              />
              <text
                x={breakEvenX}
                y={paddingY + 2}
                className="font-sans font-bold text-[8px] uppercase tracking-wider fill-emerald-900"
                textAnchor="middle"
              >
                PONTO NEUTRO
              </text>
              <circle cx={breakEvenX} cy={zeroY} r="7" fill="#10b981" opacity="0.3" />
              <circle cx={breakEvenX} cy={zeroY} r="3" fill="#047857" />
            </g>
          )}

          {/* Month labels on X Axis */}
          {monthsData.map((d, idx) => {
            const x = getX(d.month);
            // Stagger or align bottom
            return (
              <text
                key={idx}
                x={x}
                y={height - paddingY + 16}
                className="font-sans text-[9px] fill-slate-500 font-bold uppercase tracking-wider"
                textAnchor="middle"
              >
                {d.month === 0 ? 'START' : `M${d.month}`}
              </text>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 bg-slate-50 rounded-none p-4 border border-slate-200 flex items-start gap-3 text-xs text-slate-600 leading-normal">
        <span className="text-sm shrink-0">📈</span>
        <p>
          {isProfitable ? (
            <>
              O gráfico projeta o caixa de fluxo de capital saindo do valor empregado negativo de{' '}
              <strong className="text-slate-800 font-bold">{formatBRL(initialInvestment)}</strong> até cruzar a linha neutra no{' '}
              <strong className="text-emerald-700 font-bold">Mês {paybackMonths}</strong> (Ponto Neutro). Daí em diante, cada período subsequente soma lucro puro de{' '}
              <strong className="text-emerald-700 font-bold">{formatBRL(monthlyNetProfit)}</strong> direto ao fluxo do negócio.
            </>
          ) : (
            <>
              <strong className="text-rose-600 font-semibold">Alerta de Viabilidade:</strong> Os custos operacionais superam o faturamento. A curva se projeta em declive constante, sinalizando risco crítico e ausência de retorno no horizonte simulado.
            </>
          )}
        </p>
      </div>
    </div>
  );
}

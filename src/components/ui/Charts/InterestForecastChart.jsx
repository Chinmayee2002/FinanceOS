import React from 'react';

const CURRENT_COLOR = "#bb392f";
const OPTIMIZED_COLOR = "#1f8a5b";

function buildPoints(values, xs, dataMin, dataMax, plotTop, plotBottom) {
  return values
    .map((v, i) => {
      const y = plotBottom - ((v - dataMin) / (dataMax - dataMin || 1)) * (plotBottom - plotTop);
      return `${xs[i]},${y.toFixed(1)}`;
    })
    .join(' ');
}

/**
 * InterestForecastChart — current vs optimized annual interest cost path.
 *
 * @param {Array} data - [{ year: "FY26", current: 52, optimized: 52 }, ...],
 *   ₹ Cr, ordered chronologically. `current` and `optimized` are both
 *   required on every point.
 */
export default function InterestForecastChart({ data = [] }) {
  if (!data.length) return null;

  const plotLeft = 40;
  const plotRight = 500;
  const plotTop = 30;
  const plotBottom = 135;
  const axisY = 145;

  const years = data.map((d) => d.year);
  const currentVals = data.map((d) => d.current);
  const optimizedVals = data.map((d) => d.optimized);
  const allVals = [...currentVals, ...optimizedVals];
  const dataMin = Math.min(...allVals);
  const dataMax = Math.max(...allVals);

  const xs =
    data.length <= 1
      ? [plotLeft]
      : data.map((_, i) => plotLeft + (i * (plotRight - plotLeft)) / (data.length - 1));

  const currentPoints = buildPoints(currentVals, xs, dataMin, dataMax, plotTop, plotBottom);
  const optimizedPoints = buildPoints(optimizedVals, xs, dataMin, dataMax, plotTop, plotBottom);

  const lastX = xs[xs.length - 1];
  const lastCurrent = currentVals[currentVals.length - 1];
  const lastOptimized = optimizedVals[optimizedVals.length - 1];
  const lastCurrentY = plotBottom - ((lastCurrent - dataMin) / (dataMax - dataMin || 1)) * (plotBottom - plotTop);
  const lastOptimizedY = plotBottom - ((lastOptimized - dataMin) / (dataMax - dataMin || 1)) * (plotBottom - plotTop);

  const savings = lastCurrent - lastOptimized;
  const savingsPct = lastCurrent !== 0 ? Math.round((savings / lastCurrent) * 100) : 0;

  return (
    <div>
      <div className="flex justify-end mb-1">
        <span className="text-[11px] text-mut">
          Saves <span className="mono font-semibold text-ink2">₹{savings.toFixed(0)} Cr</span> by {years[years.length - 1]} ({savingsPct}%)
        </span>
      </div>

      <svg viewBox="0 0 520 190" className="w-full h-auto">
        <line x1={plotLeft} y1={axisY} x2={plotRight} y2={axisY} stroke="#e2e7ee" />

        <polyline fill="none" stroke={CURRENT_COLOR} strokeWidth="2.5" points={currentPoints} />
        <polyline fill="none" stroke={OPTIMIZED_COLOR} strokeWidth="2.5" points={optimizedPoints} />

        <circle cx={lastX} cy={lastCurrentY} r="3.5" fill={CURRENT_COLOR} />
        <circle cx={lastX} cy={lastOptimizedY} r="3.5" fill={OPTIMIZED_COLOR} />
        <text x={lastX - 8} y={lastCurrentY - 8} fontSize="10" fontWeight="700" fill={CURRENT_COLOR} textAnchor="end">
          ₹{lastCurrent.toFixed(0)}
        </text>
        <text x={lastX - 8} y={lastOptimizedY + 14} fontSize="10" fontWeight="700" fill={OPTIMIZED_COLOR} textAnchor="end">
          ₹{lastOptimized.toFixed(0)}
        </text>

        {years.map((year, i) => (
          <text
            key={year}
            x={xs[i]}
            y={axisY + 17}
            fontSize="9"
            fill="#95a1b2"
            className="mono"
            textAnchor={i === 0 ? "start" : i === years.length - 1 ? "end" : "middle"}
          >
            {year}
          </text>
        ))}
      </svg>

      <div className="flex gap-[18px] text-[11.5px] text-mut mt-1.5">
        <span className="flex items-center gap-1.5">
          <i className="inline-block w-3.5 h-[3px] align-middle" style={{ background: CURRENT_COLOR }} />
          Current ₹{lastCurrent.toFixed(0)} Cr
        </span>
        <span className="flex items-center gap-1.5">
          <i className="inline-block w-3.5 h-[3px] align-middle" style={{ background: OPTIMIZED_COLOR }} />
          Optimized ₹{lastOptimized.toFixed(0)} Cr
        </span>
      </div>
    </div>
  );
}
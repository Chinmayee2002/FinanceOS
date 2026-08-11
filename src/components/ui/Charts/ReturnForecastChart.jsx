import React from 'react';

const WITH_DEPLOYMENT_COLOR = "#1f8a5b";
const CURRENT_PATH_COLOR = "#95a1b2";

function scaleY(v, dataMin, dataMax, plotTop, plotBottom) {
  return plotBottom - ((v - dataMin) / (dataMax - dataMin || 1)) * (plotBottom - plotTop);
}

function buildPoints(values, xs, dataMin, dataMax, plotTop, plotBottom) {
  return values
    .map((v, i) => `${xs[i]},${scaleY(v, dataMin, dataMax, plotTop, plotBottom).toFixed(1)}`)
    .join(' ');
}

/**
 * ReturnForecastChart — projected portfolio value with vs without a
 * proposed deployment.
 *
 * @param {Array} data - [{ period: "FY26", withDeployment: 120, currentPath: 120 }, ...],
 *   ₹ Cr, ordered chronologically.
 */
export default function ReturnForecastChart({ data = [] }) {
  if (!data.length) return null;

  const plotLeft = 40;
  const plotRight = 520;
  const plotTop = 40;
  const plotBottom = 150;

  const periods = data.map((d) => d.period);
  const deployVals = data.map((d) => d.withDeployment);
  const currentVals = data.map((d) => d.currentPath);
  const allVals = [...deployVals, ...currentVals];
  const dataMin = Math.min(...allVals);
  const dataMax = Math.max(...allVals);

  const xs =
    data.length <= 1
      ? [plotLeft]
      : data.map((_, i) => plotLeft + (i * (plotRight - plotLeft)) / (data.length - 1));

  const deployPoints = buildPoints(deployVals, xs, dataMin, dataMax, plotTop, plotBottom);
  const currentPoints = buildPoints(currentVals, xs, dataMin, dataMax, plotTop, plotBottom);

  const areaPath = `M${deployPoints} L${plotRight},${plotBottom} L${plotLeft},${plotBottom} Z`;

  const lastX = xs[xs.length - 1];
  const lastDeploy = deployVals[deployVals.length - 1];
  const lastCurrent = currentVals[currentVals.length - 1];
  const lastDeployY = scaleY(lastDeploy, dataMin, dataMax, plotTop, plotBottom);
  const lastCurrentY = scaleY(lastCurrent, dataMin, dataMax, plotTop, plotBottom);

  const uplift = lastDeploy - lastCurrent;
  const upliftPct = lastCurrent !== 0 ? Math.round((uplift / lastCurrent) * 100) : 0;

  return (
    <div>
      <div className="flex justify-end mb-1">
        <span className="text-[11px] text-mut">
          <span className="mono font-semibold text-ink2">+₹{uplift.toFixed(0)} Cr</span> uplift by {periods[periods.length - 1]} ({upliftPct}%)
        </span>
      </div>

      <svg viewBox="0 0 560 180" className="w-full h-auto">
        <path d={areaPath} fill="rgba(31,138,91,.12)" />

        <polyline fill="none" stroke={WITH_DEPLOYMENT_COLOR} strokeWidth="2.5" points={deployPoints} />
        <polyline
          fill="none"
          stroke={CURRENT_PATH_COLOR}
          strokeWidth="1.8"
          strokeDasharray="4 4"
          points={currentPoints}
        />

        <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} stroke="#e2e7ee" />

        <circle cx={lastX} cy={lastDeployY} r="3.5" fill={WITH_DEPLOYMENT_COLOR} />
        <circle cx={lastX} cy={lastCurrentY} r="3.5" fill={CURRENT_PATH_COLOR} />
        <text x={lastX - 8} y={lastDeployY - 8} fontSize="10" fontWeight="700" fill={WITH_DEPLOYMENT_COLOR} textAnchor="end">
          ₹{lastDeploy.toFixed(0)}
        </text>
        <text x={lastX - 8} y={lastCurrentY + 14} fontSize="10" fontWeight="700" fill={CURRENT_PATH_COLOR} textAnchor="end">
          ₹{lastCurrent.toFixed(0)}
        </text>

        {periods.map((period, i) => (
          <text
            key={period}
            x={xs[i]}
            y={plotBottom + 17}
            fontSize="9"
            fill="#95a1b2"
            className="mono"
            textAnchor={i === 0 ? "start" : i === periods.length - 1 ? "end" : "middle"}
          >
            {period}
          </text>
        ))}
      </svg>

      <div className="flex gap-[18px] text-[11.5px] text-mut mt-1">
        <span className="flex items-center gap-1.5">
          <i className="inline-block w-3.5 h-[3px] align-middle" style={{ background: WITH_DEPLOYMENT_COLOR }} />
          With deployment · ₹{lastDeploy.toFixed(0)} Cr
        </span>
        <span className="flex items-center gap-1.5">
          <i className="inline-block w-3.5 h-[3px] align-middle" style={{ background: CURRENT_PATH_COLOR }} />
          Current path · ₹{lastCurrent.toFixed(0)} Cr
        </span>
      </div>
    </div>
  );
}
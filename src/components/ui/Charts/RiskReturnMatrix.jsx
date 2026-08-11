import React from 'react';

function darken(hex, amount = 0.35) {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.round(((num >> 16) & 0xff) * (1 - amount));
  const g = Math.round(((num >> 8) & 0xff) * (1 - amount));
  const b = Math.round((num & 0xff) * (1 - amount));
  return `rgb(${r}, ${g}, ${b})`;
}

function withAlpha(hex, alpha) {
  const num = parseInt(hex.slice(1), 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Area-proportional radius (scales with sqrt of allocation, not allocation
// directly) — otherwise a 2x bigger allocation looks 4x bigger on screen.
function scaleRadius(allocation, allAllocations) {
  const maxAlloc = Math.max(...allAllocations, 1);
  const minR = 14;
  const maxR = 34;
  const t = Math.sqrt(allocation) / Math.sqrt(maxAlloc);
  return minR + t * (maxR - minR);
}

/**
 * RiskReturnMatrix — sleeve positioning by risk/return; bubble size = allocation.
 *
 * @param {Array} sleeves - [{ name, risk, return, allocation, color }, ...].
 *   `risk` and `return` are 0-100 (relative positioning within the plot),
 *   `allocation` is ₹ Cr and drives bubble size.
 */
export default function RiskReturnMatrix({ sleeves = [] }) {
  if (!sleeves.length) return null;

  const plotLeft = 46;
  const plotRight = 440;
  const plotTop = 10;
  const plotBottom = 185;
  const midY = (plotTop + plotBottom) / 2;

  const allocations = sleeves.map((s) => s.allocation);
  const midX = plotLeft + (plotRight - plotLeft) / 2;

  return (
    <svg viewBox="0 0 460 220" className="w-full h-auto">
      <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} stroke="#e2e7ee" />
      <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} stroke="#e2e7ee" />

      {/* Quadrant guide — gives the eye a mid-scale reference instead of
          only relative bubble position with no sense of where "average"
          risk/return actually sits. */}
      <line x1={midX} y1={plotTop} x2={midX} y2={plotBottom} stroke="#eef1f5" strokeDasharray="3 3" />
      <line x1={plotLeft} y1={midY} x2={plotRight} y2={midY} stroke="#eef1f5" strokeDasharray="3 3" />

      <text x={plotLeft - 4} y={plotBottom - 2} fontSize="7.5" fill="#c3cad4" textAnchor="end">
        Low
      </text>
      <text x={plotLeft - 4} y={plotTop + 8} fontSize="7.5" fill="#c3cad4" textAnchor="end">
        High
      </text>

      {/* Rotated in place around its own anchor point — the original rotated
          around a different point than it was drawn at, which pushed the
          label off its intended position. */}
      <text
        x="14"
        y={midY}
        fontSize="9"
        fill="#95a1b2"
        textAnchor="middle"
        transform={`rotate(-90 14 ${midY})`}
      >
        Return →
      </text>
      <text x={plotRight} y={plotBottom + 18} fontSize="9" fill="#95a1b2" textAnchor="end">
        Risk →
      </text>

      {sleeves.map((sleeve) => {
        const cx = plotLeft + (sleeve.risk / 100) * (plotRight - plotLeft);
        const cy = plotBottom - (sleeve.return / 100) * (plotBottom - plotTop);
        const r = scaleRadius(sleeve.allocation, allocations);
        return (
          <g key={sleeve.name}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill={withAlpha(sleeve.color, 0.22)}
              stroke={sleeve.color}
              strokeWidth="1.5"
            />
            <text x={cx} y={cy + 3} textAnchor="middle" fontSize="8" fill={darken(sleeve.color)}>
              {sleeve.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
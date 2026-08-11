import React from 'react';

const NEAR = { r: 0x45, g: 0x53, b: 0xb8 };
const FAR = { r: 0xd6, g: 0xda, b: 0xea };

function shade(t) {
  const r = Math.round(NEAR.r + (FAR.r - NEAR.r) * t);
  const g = Math.round(NEAR.g + (FAR.g - NEAR.g) * t);
  const b = Math.round(NEAR.b + (FAR.b - NEAR.b) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * MaturityLadderChart — principal maturing per year/bucket.
 *
 * @param {Array} bars - [{ year: "2026", amount: 92 }, ...], ₹ Cr, ordered nearest-first.
 */
export default function MaturityLadderChart({ bars = [] }) {
  if (!bars.length) return null;

  const plotLeft = 26;
  const plotRight = 534;
  const baseline = 108;
  const barTop = 30;
  const maxBarHeight = baseline - barTop;

  const total = bars.reduce((s, b) => s + b.amount, 0);
  const nearTermPct = total > 0 ? Math.round((bars[0].amount / total) * 100) : 0;

  const maxVal = Math.max(...bars.map((b) => b.amount), 1);
  const scale = maxBarHeight / (maxVal * 1.15);

  const slotWidth = (plotRight - plotLeft) / bars.length;
  const barWidth = Math.min(46, slotWidth * 0.58);

  return (
    <div>
      <div className="flex justify-end mb-1">
        <span className="text-[11px] text-mut">
          Next 12 mo: <span className="mono font-semibold text-ink2">₹{bars[0].amount.toFixed(0)} Cr</span> · {nearTermPct}% of total
        </span>
      </div>

      <svg viewBox="0 0 560 140" className="w-full h-auto">
        <line x1={plotLeft} y1={baseline} x2={plotRight} y2={baseline} stroke="#e2e7ee" />

        {bars.map((bar, i) => {
          const cx = plotLeft + slotWidth * i + slotWidth / 2;
          const h = Math.max(bar.amount * scale, 1);
          const y = baseline - h;
          const color = shade(bars.length > 1 ? i / (bars.length - 1) : 0);

          return (
            <g key={bar.year}>
              <rect x={cx - barWidth / 2} y={y} width={barWidth} height={h} rx="4" fill={color} />
              <text x={cx} y={y - 6} fontSize="10" fontWeight="700" fill="#33394a" textAnchor="middle">
                {bar.amount.toFixed(0)}
              </text>
              <text x={cx} y={baseline + 15} fontSize="9.5" fill="#95a1b2" textAnchor="middle">
                {bar.year}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

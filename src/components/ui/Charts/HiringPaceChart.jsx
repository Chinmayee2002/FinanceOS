import React, { useMemo, useState } from "react";

// Cool/light = low incremental cost, warm/saturated = high.
// Intensity tracks spend instead of an arbitrary per-bar color pick.
const LOW = { r: 0xc5, g: 0xd3, b: 0xe2 };
const HIGH = { r: 0xb7, g: 0x80, b: 0x1a };

function shade(t) {
  const r = Math.round(LOW.r + (HIGH.r - LOW.r) * t);
  const g = Math.round(LOW.g + (HIGH.g - LOW.g) * t);
  const b = Math.round(LOW.b + (HIGH.b - LOW.b) * t);

  return `rgb(${r}, ${g}, ${b})`;
}

const SCENARIO_META = {
  Freeze: {
    description: "No new hiring",
  },
  Slow: {
    description: "Limited hiring",
  },
  Plan: {
    description: "Planned hiring",
  },
  Fast: {
    description: "Accelerated hiring",
  },
};

function formatCr(value) {
  return `₹${value} Cr`;
}

function formatMonthly(value) {
  return `₹${value} Cr/month`;
}

function formatAnnual(value) {
  return `₹${value} Cr/year`;
}

/**
 * HiringPaceChart
 *
 * Existing data structure is preserved:
 * bars = [
 *   { pace: "Freeze", amount: 0 },
 *   { pace: "Slow", amount: 3 },
 *   { pace: "Plan", amount: 6 },
 *   { pace: "Fast", amount: 11 }
 * ]
 *
 * amount = additional monthly payroll cost, ₹ Cr/month.
 *
 * Hover-only: no click/selection state. Hovering a bar highlights it and
 * shows the detail tooltip; nothing persists after the mouse leaves.
 */
export default function HiringPaceChart({ bars = [] }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const chartData = useMemo(() => {
    return bars.map((bar, index) => {
      const previousAmount = index > 0 ? bars[index - 1].amount : 0;

      return {
        ...bar,
        description: SCENARIO_META[bar.pace]?.description || "Hiring scenario",
        annualized: bar.amount * 12,
        difference: index === 0 ? 0 : bar.amount - previousAmount,
        cashFlowImpact: bar.amount,
      };
    });
  }, [bars]);

  if (!bars.length) return null;

  // Compact chart dimensions.
  const width = 620;
  const height = 235;

  const plotLeft = 70;
  const plotRight = 595;
  const plotTop = 24;
  const baseline = 142;

  const plotHeight = baseline - plotTop;

  const maxVal = Math.max(...bars.map((b) => b.amount), 1);

  // Leave enough headroom for the prominent value labels.
  const scale = plotHeight / (maxVal * 1.22);

  const slotWidth = (plotRight - plotLeft) / bars.length;
  const barWidth = Math.min(62, slotWidth * 0.52);

  const centers = bars.map((_, i) => plotLeft + slotWidth * i + slotWidth / 2);

  const ticks = [0, Math.ceil(maxVal / 2), maxVal].filter(
    (value, index, arr) => arr.indexOf(value) === index,
  );

  const tooltipScenario =
    hoveredIndex !== null ? chartData[hoveredIndex] : null;

  return (
    <div className="w-full">
      {/* Chart */}
      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full overflow-visible"
          role="img"
          aria-label="Additional monthly payroll cost by hiring scenario"
        >
          {/* Horizontal grid */}
          {ticks.map((tick) => {
            const y = baseline - Math.max(tick * scale, tick === 0 ? 0 : 1);

            return (
              <g key={`tick-${tick}`}>
                <line
                  x1={plotLeft}
                  y1={y}
                  x2={plotRight}
                  y2={y}
                  stroke="#e7ecf2"
                  strokeWidth="1"
                />

                <text
                  x={plotLeft - 10}
                  y={y + 3}
                  fontSize="8.5"
                  fill="#8b98aa"
                  textAnchor="end"
                  className="mono"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Y-axis label */}
          <text
            x="13"
            y={(plotTop + baseline) / 2}
            fontSize="8.5"
            fill="#6a7789"
            textAnchor="middle"
            transform={`rotate(-90 13 ${(plotTop + baseline) / 2})`}
          >
            Additional Payroll (₹ Cr/month)
          </text>

          {/* Baseline */}
          <line
            x1={plotLeft}
            y1={baseline}
            x2={plotRight}
            y2={baseline}
            stroke="#cfd7e1"
            strokeWidth="1"
          />

          {chartData.map((bar, i) => {
            const isHovered = i === hoveredIndex;

            const t = maxVal > 0 ? bar.amount / maxVal : 0;

            // Give zero a tiny visual footprint so Freeze still reads as a bar.
            const h = bar.amount === 0 ? 3 : Math.max(bar.amount * scale, 4);

            const y = baseline - h;

            return (
              <g
                key={bar.pace}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ cursor: "default" }}
              >
                {/* Hover background */}
                {isHovered && (
                  <rect
                    x={centers[i] - slotWidth / 2 + 5}
                    y={plotTop - 4}
                    width={slotWidth - 10}
                    height={baseline - plotTop + 16}
                    rx="7"
                    fill="#f7f9fb"
                    stroke="#e5eaf0"
                    strokeWidth="1"
                  />
                )}

                {/* Actual number — intentionally more prominent */}
                <text
                  x={centers[i]}
                  y={Math.max(y - 12, 13)}
                  fontSize="15"
                  fontWeight="800"
                  fill="#273142"
                  textAnchor="middle"
                  className="mono"
                >
                  {formatCr(bar.amount)}
                </text>

                {/* Bar */}
                <rect
                  x={centers[i] - barWidth / 2}
                  y={y}
                  width={barWidth}
                  height={h}
                  rx="4"
                  fill={shade(t)}
                />

                {/* Scenario name */}
                <text
                  x={centers[i]}
                  y={baseline + 16}
                  fontSize="10"
                  fontWeight={isHovered ? "700" : "600"}
                  fill={isHovered ? "#33394a" : "#6a7789"}
                  textAnchor="middle"
                >
                  {bar.pace}
                </text>

                {/* Scenario description */}
                <text
                  x={centers[i]}
                  y={baseline + 28}
                  fontSize="7.5"
                  fill="#95a1b2"
                  textAnchor="middle"
                >
                  {bar.description}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {tooltipScenario && (
          <div
            className="pointer-events-none absolute z-20 w-[190px] rounded-lg border border-[#d9e0e8] bg-white px-3 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.12)]"
            style={{
              left: `${Math.min(
                Math.max(((centers[hoveredIndex] - 95) / width) * 100, 2),
                66,
              )}%`,
              top: "2px",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-bold text-[#33394a]">
                {tooltipScenario.pace}
              </div>

              <div className="font-mono text-[12px] font-extrabold text-[#273142]">
                {formatMonthly(tooltipScenario.amount)}
              </div>
            </div>

            <div className="mt-1 text-[9px] text-[#8b98aa]">
              {tooltipScenario.description}
            </div>

            <div className="my-2 h-px bg-[#edf0f4]" />

            <div className="space-y-1.5 text-[9px]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7d8999]">
                  Monthly additional payroll
                </span>
                <span className="font-mono font-semibold text-[#33394a]">
                  {formatMonthly(tooltipScenario.amount)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7d8999]">Annualized cost</span>
                <span className="font-mono font-semibold text-[#33394a]">
                  {formatAnnual(tooltipScenario.annualized)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7d8999]">Difference vs previous</span>
                <span className="font-mono font-semibold text-[#33394a]">
                  {tooltipScenario.difference === 0
                    ? "—"
                    : `+${formatCr(tooltipScenario.difference)}`}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7d8999]">Cash-flow impact</span>
                <span className="font-mono font-semibold text-[#33394a]">
                  −{formatMonthly(tooltipScenario.cashFlowImpact)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

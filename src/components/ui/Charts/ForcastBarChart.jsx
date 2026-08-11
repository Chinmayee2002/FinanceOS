import React, { useState, useCallback } from "react";

// Two bars per week now instead of a bar + marker line: Forecast stays a
// fixed neutral gray (it's the reference, not itself "over" or "under"),
// Actual is colored by variance so the comparison still reads at a glance.
const FORECAST_COLOR = "#c7ccd6";
const ACCENT_OVER = "#1f8a5b"; // actual came in above forecast
const ACCENT_UNDER = "#bb392f"; // actual came in below forecast
const ACCENT_FLAT = "#8a93a3"; // close enough to forecast to call "on track"

function formatDelta(value) {
  const sign = value > 0 ? "+" : value < 0 ? "\u2212" : "";
  return `${sign}${Math.abs(value).toFixed(1)}`;
}

function BarLegend() {
  return (
    <div className="flex items-center gap-4 text-[10.5px] text-mut mt-1.5">
      <span className="flex items-center gap-1.5">
        <i
          className="inline-block w-2.5 h-2.5 rounded-[2px]"
          style={{ background: FORECAST_COLOR }}
        />
        Forecast
      </span>
      <span className="flex items-center gap-1.5">
        <i
          className="inline-block w-2 h-2 rounded-full"
          style={{ background: ACCENT_OVER }}
        />
        Actual · Over
      </span>
      <span className="flex items-center gap-1.5">
        <i
          className="inline-block w-2 h-2 rounded-full"
          style={{ background: ACCENT_UNDER }}
        />
        Actual · Under
      </span>
    </div>
  );
}

/**
 * ForecastBarChart — weekly Forecast vs Actual for AR collections, as
 * paired bars (Forecast left, Actual right) per week.
 *
 * @param {Array} bars - [{ label: "Jul W2", forecast: 47.0, actual: 43.0 }, ...]
 *   Values are ₹ Cr; `label` is whatever you want under the bars (week
 *   number, week-ending date, etc).
 */
export default function ForecastBarChart({ bars = [] }) {
  const [hover, setHover] = useState(null); // { x, y, series, label, value }

  const handleEnter = useCallback((e, series, label, value) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHover({
      x: rect.left + rect.width / 2,
      y: rect.top - 8,
      series,
      label,
      value,
    });
  }, []);

  const handleLeave = useCallback(() => setHover(null), []);

  if (!bars.length) return null;

  const plotLeft = 26;
  const plotRight = 534;
  const baseline = 108;
  const barTop = 26;
  const maxBarHeight = baseline - barTop;

  const maxVal = Math.max(...bars.flatMap((b) => [b.forecast, b.actual]), 1);
  const scale = maxBarHeight / (maxVal * 1.12); // 12% headroom so the tallest bar isn't flush with the top

  const slotWidth = (plotRight - plotLeft) / bars.length;
  const barWidth = Math.min(16, slotWidth * 0.2);
  const gap = 4;

  return (
    <div>
      <svg viewBox="0 0 560 150" className="w-full h-auto">
        <line
          x1={plotLeft}
          y1={baseline}
          x2={plotRight}
          y2={baseline}
          stroke="#e2e7ee"
        />

        {bars.map((bar, i) => {
          const cx = plotLeft + slotWidth * i + slotWidth / 2;
          const forecastH = Math.max(bar.forecast * scale, 1);
          const actualH = Math.max(bar.actual * scale, 1);
          const forecastX = cx - gap / 2 - barWidth;
          const actualX = cx + gap / 2;
          const delta = bar.actual - bar.forecast;
          const epsilon = Math.max(bar.forecast * 0.02, 0.15); // within ~2% counts as "on track"
          const accent =
            Math.abs(delta) < epsilon
              ? ACCENT_FLAT
              : delta > 0
                ? ACCENT_OVER
                : ACCENT_UNDER;
          const labelY = baseline - Math.max(forecastH, actualH) - 6;

          return (
            <g key={bar.label ?? i}>
              <rect
                x={forecastX}
                y={baseline - forecastH}
                width={barWidth}
                height={forecastH}
                rx="2.5"
                fill={FORECAST_COLOR}
                stroke={
                  hover?.series === "Forecast" && hover?.label === bar.label
                    ? "#33394a"
                    : "none"
                }
                strokeWidth="1.5"
                style={{ cursor: "default" }}
                onMouseEnter={(e) =>
                  handleEnter(e, "Forecast", bar.label, bar.forecast)
                }
                onMouseLeave={handleLeave}
              />
              <rect
                x={actualX}
                y={baseline - actualH}
                width={barWidth}
                height={actualH}
                rx="2.5"
                fill={accent}
                opacity="0.9"
                stroke={
                  hover?.series === "Actual" && hover?.label === bar.label
                    ? "#1f2430"
                    : "none"
                }
                strokeWidth="1.5"
                style={{ cursor: "default" }}
                onMouseEnter={(e) =>
                  handleEnter(e, "Actual", bar.label, bar.actual)
                }
                onMouseLeave={handleLeave}
              />
              <text
                x={cx}
                y={labelY}
                fontSize="9"
                fontWeight="700"
                fill={accent}
                textAnchor="middle"
              >
                {formatDelta(delta)}
              </text>
              <text
                x={cx}
                y={baseline + 14}
                fontSize="9"
                fill="#95a1b2"
                textAnchor="middle"
              >
                {bar.label}
              </text>
            </g>
          );
        })}
      </svg>
      <BarLegend />

      {hover && (
        <div
          className="fixed z-50 pointer-events-none px-2.5 py-1.5 rounded-[7px] bg-[#1f2430] text-white shadow-lg"
          style={{
            left: hover.x,
            top: hover.y,
            transform: "translate(-50%, 100%)",
          }}
        >
          <div className="text-[10.5px] font-semibold whitespace-nowrap">
            {hover.series} · {hover.label}
          </div>
          <div className="mono text-[11px] opacity-90 whitespace-nowrap">
            ₹{hover.value.toFixed(1)} Cr
          </div>
        </div>
      )}
    </div>
  );
}

// Same sample data as before — July net variance still comes out to -8 Cr.
export const BARS = [
  { label: "Jun W1", forecast: 42.0, actual: 42.3 },
  { label: "Jun W2", forecast: 44.5, actual: 44.0 },
  { label: "Jun W3", forecast: 43.0, actual: 43.4 },
  { label: "Jun W4", forecast: 45.0, actual: 44.8 },
  { label: "Jul W1", forecast: 46.5, actual: 44.5 },
  { label: "Jul W2", forecast: 47.0, actual: 43.0 },
  { label: "Jul W3", forecast: 45.5, actual: 44.0 },
  { label: "Jul W4", forecast: 48.0, actual: 47.5 },
];

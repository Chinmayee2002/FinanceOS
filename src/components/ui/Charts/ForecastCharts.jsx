import React from 'react';

const MONTH_ABBR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function ChartCard({ title, value, children }) {
  return (
    <div className="bg-card border border-line rounded-[11px] px-[18px] py-[15px]">
      <div className="flex justify-between items-baseline">
        <span className="text-[13px] font-semibold">{title}</span>
        <span className="mono text-[12.5px] font-semibold text-ink2">{value}</span>
      </div>
      {children}
    </div>
  );
}

function Legend({ color }) {
  return (
    <div className="flex gap-3.5 text-[10.5px] text-mut mt-2">
      <span className="flex items-center gap-1">
        <i className="inline-block w-3.5" style={{ borderTop: `3px solid ${color}` }} />
        Actual
      </span>
      <span className="flex items-center gap-1">
        <i className="inline-block w-3.5" style={{ borderTop: `3px dashed ${color}` }} />
        Forecast
      </span>
    </div>
  );
}

function generatePoints(dataArray, minX, maxX, minY, maxY, dataMin, dataMax) {
  if (!dataArray || dataArray.length === 0) return "";
  if (dataArray.length === 1) {
      const y = maxY - ((dataArray[0] - dataMin) / (dataMax - dataMin || 1)) * (maxY - minY);
      return `${minX},${y.toFixed(1)} ${maxX},${y.toFixed(1)}`;
  }
  
  const stepX = (maxX - minX) / (dataArray.length - 1);
  return dataArray.map((val, i) => {
    const x = minX + i * stepX;
    const y = maxY - ((val - dataMin) / (dataMax - dataMin || 1)) * (maxY - minY);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

// Mirrors generatePoints' x-coordinate math so axis ticks/labels land exactly
// under the data point they describe.
function getAxisX(count, minX, maxX) {
  if (count <= 1) return [minX];
  const stepX = (maxX - minX) / (count - 1);
  return Array.from({ length: count }, (_, i) => minX + i * stepX);
}

// One label per unique data point: `actualCount` trailing months ending at
// `referenceDate` (inclusive), then `forecastCount - 1` months after it —
// the first forecast point shares its month with the last actual point, so
// it isn't labeled twice.
function getMonthLabels(actualCount, forecastCount, referenceDate = new Date()) {
  const labels = [];
  for (let i = actualCount - 1; i >= 0; i--) {
    const d = new Date(referenceDate.getFullYear(), referenceDate.getMonth() - i, 1);
    labels.push(MONTH_ABBR[d.getMonth()]);
  }
  for (let i = 1; i <= forecastCount - 1; i++) {
    const d = new Date(referenceDate.getFullYear(), referenceDate.getMonth() + i, 1);
    labels.push(MONTH_ABBR[d.getMonth()]);
  }
  return labels;
}

function DynamicChart({ actuals, forecast, color, fill, labels, referenceDate }) {
  let forecastArr = Array.isArray(forecast) ? forecast : [actuals[actuals.length - 1], forecast];
  if (Array.isArray(forecast) && forecast[0] !== actuals[actuals.length - 1]) {
      forecastArr = [actuals[actuals.length - 1], ...forecast];
  }

  const allData = [...actuals, ...forecastArr];
  const dataMin = Math.min(...allData);
  const dataMax = Math.max(...allData);
  
  const minY = 20;
  const maxY = 120;
  
  const actualPoints = generatePoints(actuals, 40, 330, minY, maxY, dataMin, dataMax);
  const forecastPoints = generatePoints(forecastArr, 330, 520, minY, maxY, dataMin, dataMax);
  
  const forecastCoords = forecastPoints.split(' ');
  const startY = forecastCoords[0].split(',')[1];
  let pathD = `M330,${startY} `;
  forecastCoords.forEach(coord => {
      pathD += `L${coord} `;
  });
  pathD += `L520,128 L330,128 Z`;

  const endY = forecastCoords[forecastCoords.length - 1].split(',')[1];

  // X-axis month labels — one per unique data point (actual + forecast,
  // minus the shared boundary point where the dashed line begins).
  const axisX = [
    ...getAxisX(actuals.length, 40, 330),
    ...getAxisX(forecastArr.length, 330, 520).slice(1),
  ];
  const monthLabels =
    labels && labels.length === axisX.length
      ? labels
      : getMonthLabels(actuals.length, forecastArr.length, referenceDate);

  // Thin labels out on dense charts (e.g. 14 monthly points) so they don't
  // collide; always keep the first and last.
  const maxLabels = 7;
  const labelStep = monthLabels.length > maxLabels ? Math.ceil(monthLabels.length / maxLabels) : 1;

  return (
      <svg viewBox="0 0 560 150" className="w-full h-auto">
        <path d={pathD} fill={fill} />
        <line x1="330" y1="10" x2="330" y2="128" stroke="#c5d3e2" strokeDasharray="3 3" />
        <text x="336" y="20" fontSize="9" fill="#95a1b2">now</text>
        
        <polyline fill="none" stroke={color} strokeWidth="2.5" points={actualPoints} />
        <polyline fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="5 4" points={forecastPoints} />
        
        <line x1="40" y1="128" x2="520" y2="128" stroke="#e2e7ee" />

        {axisX.map((x, i) => {
          if (i % labelStep !== 0 && i !== axisX.length - 1) return null;
          return (
            <g key={i}>
              <line x1={x} y1="128" x2={x} y2="132" stroke="#c5d3e2" />
              <text x={x} y="143" fontSize="9" fill="#95a1b2" textAnchor="middle">
                {monthLabels[i]}
              </text>
            </g>
          );
        })}
        
        <circle cx="520" cy={endY} r="3.5" fill={color} />
      </svg>
  );
}

const MOCK_DATA = {
    "revenue": [2.8, 9.7, 15.1, 19.4, 27.0, 33.0, 40.6, 48.4, 54.8, 58.8, 65.2, 73.7, 82.9, 86.1],
    "income": {
        "actual": [35.4, 79.0, 123.7],
        "forecast_cr": 201.5
    },
    "outflow": {
        "actual": [61.8, 122.0, 184.6],
        "forecast_cr": 473.3
    },
    "net_difference_cr": -219.0
};

export default function ForecastCharts({ data = MOCK_DATA }) {
  const chartData = data || MOCK_DATA;

  // Revenue
  const revData = chartData.revenue || [];
  const revActuals = revData.length > 3 ? revData.slice(0, revData.length - 3) : [0];
  const revForecast = revData.length > 3 ? revData.slice(revData.length - 4) : [0];
  const revValue = revData.length > 0 ? revData[revData.length - 1] : 0;

  // Income
  const incActuals = chartData.income?.actual || [0];
  const incForecast = chartData.income?.forecast_cr || 0;
  const incCurrent = incActuals[incActuals.length - 1];

  // Outflow
  const outActuals = chartData.outflow?.actual || [0];
  const outForecast = chartData.outflow?.forecast_cr || 0;
  const outCurrent = outActuals[outActuals.length - 1];

  // Net Difference
  const netDiff = chartData.net_difference_cr || 0;
  // Make up some past data for the chart to look nice, based on income - outflow if available
  const netActuals = incActuals.map((inc, i) => inc - (outActuals[i] || 0));
  const netForecast = netDiff;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-[22px]">
      <ChartCard title="Revenue" value={`₹${revActuals[revActuals.length - 1]?.toFixed(1) || 0} Cr → ₹${revValue?.toFixed(1) || 0} Cr`}>
        <DynamicChart actuals={revActuals} forecast={revForecast} color="#1f8a5b" fill="rgba(31,138,91,.08)" />
        <Legend color="#1f8a5b" />
      </ChartCard>

      <ChartCard title="Total Income" value={`₹${incCurrent?.toFixed(1) || 0} Cr → ₹${incForecast?.toFixed(1) || 0} Cr`}>
        <DynamicChart actuals={incActuals} forecast={incForecast} color="#2a6aa6" fill="rgba(42,106,166,.08)" />
        <Legend color="#2a6aa6" />
      </ChartCard>

      <ChartCard title="Total Outflow" value={`₹${outCurrent?.toFixed(1) || 0} Cr → ₹${outForecast?.toFixed(1) || 0} Cr`}>
        <DynamicChart actuals={outActuals} forecast={outForecast} color="#bb392f" fill="rgba(187,57,47,.08)" />
        <Legend color="#bb392f" />
      </ChartCard>

      <ChartCard title="Difference (Net Cash)" value={`₹${netActuals[netActuals.length - 1]?.toFixed(1) || 0} Cr → ₹${netForecast?.toFixed(1) || 0} Cr`}>
        <DynamicChart actuals={netActuals} forecast={netForecast} color="#b7801a" fill="rgba(183,128,26,.09)" />
        <Legend color="#b7801a" />
      </ChartCard>
    </div>
  );
}
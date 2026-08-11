  import { useState } from 'react';

const MOCK_DATA = {
  hero_strip: {
    revenue_qtd: {
      value_cr: 86.1,
      trend: [
        2.8,
        9.7,
        15.1,
        19.4,
        27.0,
        33.0,
        40.6,
        48.4,
        54.8,
        58.8,
        65.2,
        73.7,
        82.9,
        86.1
      ],
      basis: "INVOICE_CREATED (accrual proxy)"
    },

    total_income: {
      actual_cr: 123.7,
      forecast_cr: 201.5,
      trend: [35.4, 79.0, 123.7, 201.5]
    },

    total_outflow: {
      actual_cr: 184.6,
      forecast_cr: 473.3,
      trend: [61.8, 122.0, 184.6, 473.3]
    },

    net_difference: {
      value_cr: -271.8,
      horizon_days: 84,
      label: "Net Difference (12wk)"
    }
  }
};

  const generatePoints = (data) => {
    if (!data || !data.length) return "0,20 70,20";
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const w = 70;
    const h = 22;
    return data.map((val, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((val - min) / range) * h + 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  };

  export default function HeroStrip({ data = MOCK_DATA }) {
    const [selectedCard, setSelectedCard] = useState(null);

    const heroStrip = data || {};

  const CARDS = [
    {
      label: 'Revenue · QTD',
      value: `₹${heroStrip.revenue_qtd?.value_cr ?? 0} Cr`,
      delta: 'QTD actual',
      dir: 'up',
      stroke: '#1f8a5b',
      points: generatePoints(heroStrip.revenue_qtd?.trend),
      detail:
        'Revenue generated from the beginning of the current quarter to date. The current figure uses invoices created as an accrual proxy.',
      breakdown: [
        [
          'Quarter-to-date',
          `₹${heroStrip.revenue_qtd?.value_cr ?? 0} Cr`
        ],
        [
          'Basis',
          heroStrip.revenue_qtd?.basis ?? 'N/A'
        ]
      ],
    },
    {
      label: 'Total Income',
      value: `₹${heroStrip.total_income?.forecast_cr ?? 0} Cr`,
      delta: `▲ ₹${(
        (heroStrip.total_income?.forecast_cr ?? 0) -
        (heroStrip.total_income?.actual_cr ?? 0)
      ).toFixed(1)} Cr forecast`,
      dir: 'up',
      stroke: '#2a6aa6',
      points: generatePoints(heroStrip.total_income?.trend),
      detail:
        'Total income represents the projected income over the forecast period, including realized income and expected future income.',
      breakdown: [
        [
          'Forecast',
          `₹${heroStrip.total_income?.forecast_cr ?? 0} Cr`
        ],
        [
          'Actual',
          `₹${heroStrip.total_income?.actual_cr ?? 0} Cr`
        ],
        [
          'Forecast increase',
          `₹${(
            (heroStrip.total_income?.forecast_cr ?? 0) -
            (heroStrip.total_income?.actual_cr ?? 0)
          ).toFixed(1)} Cr`
        ]
      ],
    },
    {
      label: 'Total Outflow',
      value: `₹${heroStrip.total_outflow?.forecast_cr ?? 0} Cr`,
      delta: `▲ ₹${(
        (heroStrip.total_outflow?.forecast_cr ?? 0) -
        (heroStrip.total_outflow?.actual_cr ?? 0)
      ).toFixed(1)} Cr forecast`,
      dir: 'dn',
      stroke: '#bb392f',
      points: generatePoints(heroStrip.total_outflow?.trend),
      detail:
        'Total outflow represents the projected cash leaving the business during the forecast period, including operating and other planned cash requirements.',
      breakdown: [
        [
          'Forecast outflow',
          `₹${heroStrip.total_outflow?.forecast_cr ?? 0} Cr`
        ],
        [
          'Actual outflow',
          `₹${heroStrip.total_outflow?.actual_cr ?? 0} Cr`
        ],
        [
          'Forecast increase',
          `₹${(
            (heroStrip.total_outflow?.forecast_cr ?? 0) -
            (heroStrip.total_outflow?.actual_cr ?? 0)
          ).toFixed(1)} Cr`
        ]
      ],
    },
    {
      label:
        heroStrip.net_difference?.label ||
        'Net Difference · 12-wk',

      value: `${
        heroStrip.net_difference?.value_cr < 0
          ? '−'
          : ''
      }₹${Math.abs(
        heroStrip.net_difference?.value_cr ?? 0
      ).toFixed(1)} Cr`,

      delta: '▼ ₹271.8 Cr projected gap',

      dir: 'dn',

      stroke: '#bb392f',

      points:
        '0,5 14,7 28,10 42,13 56,17 70,21',

      detail:
        'Net difference represents projected income minus projected outflow over the next 12 weeks. A negative value indicates that projected outflows exceed projected income.',

      breakdown: [
        [
          'Projected income',
          `₹${heroStrip.total_income?.forecast_cr ?? 0} Cr`
        ],
        [
          'Projected outflow',
          `₹${heroStrip.total_outflow?.forecast_cr ?? 0} Cr`
        ],
        [
          'Net difference',
          `−₹${Math.abs(
            heroStrip.net_difference?.value_cr ?? 0
          ).toFixed(1)} Cr`
        ],
        [
          'Horizon',
          '12 weeks'
        ]
      ],
    },
  ];

    const selected = CARDS.find((card) => card.label === selectedCard);

    return (
      <>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-[18px]">
          {CARDS.map((c) => {
            const isSelected = selectedCard === c.label;

            return (
              <button
                key={c.label}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCard(c.label)}
                className={`group rounded-[11px] px-[17px] py-[15px] relative overflow-hidden border text-left cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 ${isSelected
                  ? 'bg-gradient-to-br from-[#0e1a2c] to-[#152742] border-[#1b2c45] shadow-[0_8px_20px_rgba(21,39,66,.18)]'
                  : 'bg-card border-line hover:bg-gradient-to-br hover:from-[#0e1a2c] hover:to-[#152742] hover:border-[#1b2c45] hover:shadow-[0_8px_20px_rgba(21,39,66,.18)]'
                  }`}
              >
                <div className={`text-[11px] uppercase tracking-[.4px] font-semibold ${isSelected ? 'text-[#8194ad]' : 'text-mut group-hover:text-[#8194ad]'}`}>
                  {c.label}
                </div>
                <div className={`text-[25px] font-semibold mono tracking-[-.6px] mt-2 leading-none ${isSelected ? 'text-white' : 'text-ink group-hover:text-white'}`}>
                  {c.value}
                </div>
                <div className={`text-[11.5px] mt-1.5 mono ${c.dir === 'up' ? (isSelected ? 'text-[#5fd79a]' : 'text-green group-hover:text-[#5fd79a]') : 'text-red group-hover:text-[#ffaaa2]'}`}>
                  {c.delta}
                </div>
                <svg width="70" height="26" className="absolute right-3.5 bottom-3.5" style={{ opacity: isSelected ? 0.6 : 0.5 }}>
                  <polyline fill="none" stroke={c.stroke} strokeWidth="1.6" points={c.points} />
                </svg>
              </button>
            );
          })}
        </div>

        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e1a2c]/45 p-4"
            role="presentation"
            onClick={() => setSelectedCard(null)}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="metric-detail-title"
              className="w-full max-w-[480px] rounded-[12px] border border-line bg-card p-6 shadow-[0_20px_60px_rgba(14,26,44,.3)]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[.4px] font-semibold text-mut">Metric details</p>
                  <h2 id="metric-detail-title" className="mt-1 text-[20px] font-semibold text-ink">{selected.label}</h2>
                </div>
                <button
                  type="button"
                  aria-label="Close metric details"
                  onClick={() => setSelectedCard(null)}
                  className="ml-auto border-0 bg-transparent p-1 text-[22px] leading-none text-mut cursor-pointer hover:text-ink"
                >
                  ×
                </button>
              </div>
              <div className="mt-5 rounded-[9px] bg-[#f4f6f8] px-4 py-3">
                <p className="mono text-[24px] font-semibold text-ink">{selected.value}</p>
                <p className={`mt-1 mono text-[12px] ${selected.dir === 'up' ? 'text-green' : 'text-red'}`}>{selected.delta}</p>
              </div>
              <p className="mt-4 text-[13px] leading-[1.6] text-ink2">{selected.detail}</p>
              <dl className="mt-5 divide-y divide-line border-y border-line">
                {selected.breakdown.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between py-2.5 text-[13px]">
                    <dt className="text-mut">{label}</dt>
                    <dd className="mono font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        )}
      </>
    );
  }

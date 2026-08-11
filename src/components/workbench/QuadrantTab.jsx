const QUADRANTS = [
  { tone: 'text-green', label: '◐ Actual Credits', value: '₹138 Cr', pct: '76%', barColor: 'var(--color-green)', note: '76% of predicted credits realized to date', dashed: false },
  { tone: 'text-green', label: '◑ Predicted Credits', value: '₹180 Cr', pct: '100%', barColor: '#9dd0b6', note: 'Full-horizon forecast · 91% confidence', dashed: true },
  { tone: 'text-red', label: '◐ Actual Debits', value: '₹151 Cr', pct: '63%', barColor: 'var(--color-red)', note: '63% of predicted debits incurred to date', dashed: false },
  { tone: 'text-red', label: '◑ Predicted Debits', value: '₹240 Cr', pct: '100%', barColor: '#e5aaa4', note: 'Full-horizon forecast · includes ₹25 Cr deferrable', dashed: true },
];

const INSIGHTS = [
  {
    tone: 'miss',
    color: 'text-red',
    value: '₹42 Cr',
    text: <><b>Predicted credits did not materialize.</b> Two enterprise receivables slipped past their expected receipt window.</>,
    reason: 'Collection slippage',
    action: 'Escalate collection',
    confidence: '89%',
    ownerCode: 'RK',
    owner: 'Collections',
  },
  {
    tone: 'defer',
    color: 'text-red',
    value: '₹17 Cr',
    text: <><b>Unexpected debits occurred.</b> Unplanned capex overrun and an early vendor settlement drew liquidity forward.</>,
    reason: 'Capex overrun',
    action: 'Review approvals',
    confidence: '82%',
    ownerCode: 'AP',
    owner: 'Controller',
  },
  {
    tone: 'defer',
    color: 'text-amber',
    value: '₹25 Cr',
    text: <><b>Planned debits can be deferred.</b> Low-priority vendor payments can move without relationship risk.</>,
    reason: 'Timing flexibility',
    action: 'Delay 7–10 days',
    confidence: '93%',
    ownerCode: 'TR',
    owner: 'Treasury',
  },
  {
    tone: 'gain',
    color: 'text-green',
    value: '₹9 Cr',
    text: <><b>Unexpected credits improved liquidity.</b> An early asset-sale receipt landed ahead of schedule.</>,
    reason: 'Early receipt',
    action: 'Sweep to treasury',
    confidence: '95%',
    ownerCode: 'TR',
    owner: 'Treasury',
  },
];

const ICARD_BORDER = { miss: 'border-l-red', defer: 'border-l-amber', gain: 'border-l-green' };

export default function QuadrantTab() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {QUADRANTS.map((q) => (
          <div key={q.label} className={`rounded-[11px] p-5 border border-line relative overflow-hidden ${q.dashed ? 'bg-white border-dashed' : 'bg-[#f7f9fb]'}`}>
            <div className={`text-[12px] font-semibold uppercase tracking-[.5px] mb-3 flex items-center gap-2 ${q.tone}`}>{q.label}</div>
            <div className="text-[34px] font-bold mono tracking-[-1px]">{q.value}</div>
            <div className="h-2 rounded-[5px] mt-3.5 bg-line overflow-hidden">
              <div className="block h-full rounded-[5px]" style={{ width: q.pct, background: q.barColor }} />
            </div>
            <div className="text-[11.5px] text-mut mt-2">{q.note}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        {INSIGHTS.map((c, i) => (
          <div key={i} className={`border border-line rounded-[10px] px-[18px] py-4 bg-white border-l-[3px] ${ICARD_BORDER[c.tone]}`}>
            <div className={`text-[22px] font-bold mono tracking-[-.5px] ${c.color}`}>{c.value}</div>
            <div className="text-[12.5px] text-ink2 my-2 leading-[1.5]">{c.text}</div>
            <div className="flex gap-3.5 flex-wrap text-[11.5px] text-mut mt-2.5 pt-2.5 border-t border-line2">
              <span>
                Reason: <b className="text-ink2">{c.reason}</b>
              </span>
              <span>
                Action: <b className="text-ink2">{c.action}</b>
              </span>
              <span>
                Confidence <b className="text-ink2">{c.confidence}</b>
              </span>
              <span className="inline-flex items-center gap-1.5">
                Owner{' '}
                <span className="w-5 h-5 rounded-full bg-[#d6dee8] text-[#4a5a6e] text-[9.5px] font-bold inline-flex items-center justify-center">
                  {c.ownerCode}
                </span>
                <b className="text-ink2">{c.owner}</b>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

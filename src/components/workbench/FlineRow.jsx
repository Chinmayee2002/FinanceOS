import { useEffect, useRef, useState } from 'react';

export default function FlineRow({ row, pulseLine, side }) {
  const [pulsing, setPulsing] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (!pulseLine || !pulseLine.startsWith(row.line + ':')) return;
    setPulsing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPulsing(false), 1400);
    return undefined;
  }, [pulseLine, row.line]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const dormant = row.val === 0;
  const hit = row.delta !== 0;
  const barColor = side === 'credit' ? 'linear-gradient(90deg,#3aa06a,#1f8a5b)' : 'linear-gradient(90deg,#cf6258,#bb392f)';

  return (
    <div
      className={`relative px-1.5 py-2.5 border-b border-line2 last:border-b-0 transition-colors duration-200 ${
        pulsing ? 'bg-[rgba(109,176,236,.14)] rounded-[7px]' : ''
      } ${dormant ? 'opacity-40' : ''}`}
    >
      {pulsing && <span className="absolute left-[-1px] top-1.5 bottom-1.5 w-[3px] rounded-[3px] bg-blue" />}
      <div className="flex items-center gap-2">
        <span className="w-[7px] h-[7px] rounded-full flex-none" style={{ background: row.dot }} />
        <span className={`text-[12.5px] text-ink2 font-medium ${dormant ? 'italic' : ''}`}>{row.name}</span>
        <span className="text-[9.5px] text-mut2 ml-0.5 mono">{row.tag}</span>
        <span className="ml-auto mono font-semibold text-[13px] text-ink">{row.valFmt}</span>
        {hit && <span className="text-[10px] mono font-semibold ml-1.5 text-green">{row.delta > 0 ? '+' : '−'}{Math.abs(Math.round(row.delta))}</span>}
      </div>
      <div className="h-1 rounded-[3px] mt-1.5 bg-line2 overflow-hidden">
        <div className="block h-full rounded-[3px] transition-[width] duration-500" style={{ width: `${row.barPct}%`, background: barColor }} />
      </div>
    </div>
  );
}

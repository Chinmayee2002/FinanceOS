import FlineRow from './FlineRow.jsx';

export default function BridgePillar({ side, title, total, rows, pulseLine }) {
  const isCredit = side === 'credit';
  return (
    <div className="flex flex-col">
      <div className={`px-[18px] pt-3.5 pb-3 text-[12px] font-bold uppercase tracking-[.6px] flex items-center justify-between ${isCredit ? 'bg-greenbg text-green' : 'bg-redbg text-red'}`}>
        <span>{title}</span>
        <span className="mono text-[16px] tracking-[-.3px] normal-case">{total}</span>
      </div>
      <div className="px-3.5 pt-1.5 pb-3 flex-1">
        {rows.map((row) => (
          <FlineRow key={row.line} row={row} pulseLine={pulseLine} side={side} />
        ))}
      </div>
      <div className="flex items-center justify-between px-5 py-3 font-bold text-[13px] bg-[#f7f9fb] border-t border-line">
        <span>Total {isCredit ? 'Credits' : 'Debits'}</span>
        <span className={`mono text-[16px] tracking-[-.3px] ${isCredit ? 'text-green' : 'text-red'}`}>{total}</span>
      </div>
    </div>
  );
}

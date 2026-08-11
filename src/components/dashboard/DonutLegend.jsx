export default function DonutLegend({ items }) {
  return (
    <div className="flex flex-col gap-2.5 flex-1">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-2.5 text-[12.5px]">
          <span className="w-[11px] h-[11px] rounded-[3px] flex-none" style={{ background: it.color }} />
          {it.label}
          <span className="ml-auto mono font-semibold text-ink">{it.amount}</span>
        </div>
      ))}
    </div>
  );
}

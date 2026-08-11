export default function ReserveStack({ items }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((it) => (
        <div key={it.label}>
          <div className="flex justify-between text-[12px] mb-1">
            <span>{it.label}</span>
            <b className="mono">{it.value}</b>
          </div>
          <div className="h-[9px] bg-[#e6eaf0] rounded-[5px] overflow-hidden">
            <i className="block h-full rounded-[5px]" style={{ width: it.pct, background: it.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

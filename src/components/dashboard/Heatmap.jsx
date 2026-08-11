export default function Heatmap({ cells }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
      {cells.map((c) => (
        <div key={c.label} className="rounded-[9px] px-3.5 py-[15px] text-white" style={{ background: c.color }}>
          <div className="text-[11.5px] opacity-90 font-medium">{c.label}</div>
          <div className="text-[22px] font-bold mono mt-2 tracking-[-.5px]">{c.value}</div>
          <div className="text-[11px] opacity-85 mt-[3px]">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

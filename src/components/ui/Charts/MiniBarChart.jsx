export default function MiniBarChart({ bars }) {
  return (
    <div className="flex items-end gap-3 h-[150px] pt-2.5">
      {bars.map((b) => (
        <div key={b.caption} className="flex-1 flex flex-col items-center justify-end h-full">
          <div className="text-[11px] mono font-semibold mb-1.5">{b.value}</div>
          <div className="w-full rounded-t-[5px] min-h-[2px]" style={{ height: b.height, background: b.color }} />
          <div className="text-[10.5px] text-mut mt-1.5 text-center leading-[1.25]">{b.caption}</div>
        </div>
      ))}
    </div>
  );
}

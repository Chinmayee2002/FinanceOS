const EVENT_TONE = {
  blue: 'bg-bluebg text-blue',
  red: 'bg-redbg text-red',
  green: 'bg-greenbg text-green',
  violet: 'bg-[#ecebf6] text-violet',
  amber: 'bg-amberbg text-amber',
};

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function Calendar({ cells }) {
  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5 mb-1.5">
        {DAYS.map((d, i) => (
          <span key={i} className="text-[10px] uppercase tracking-[.5px] text-mut text-center font-semibold">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((c, i) => (
          <div
            key={i}
            className={`border rounded-[7px] min-h-[74px] px-2 py-1.5 text-[11px] ${
              c.dim ? 'bg-[#f4f6f8] text-mut2 border-line' : 'bg-white text-ink border-line'
            }`}
          >
            <div className="mono text-[11px] text-mut2 mb-1.5">{c.day}</div>
            {c.events?.map((e, j) => (
              <div key={j} className={`text-[10px] px-1.5 py-0.5 rounded mb-0.5 font-semibold leading-[1.25] ${EVENT_TONE[e.tone]}`}>
                {e.text}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

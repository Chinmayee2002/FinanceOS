export default function Tabs({ tabs, active, onChange, className = '' }) {
  return (
    <div className={`flex gap-0.5 bg-[#e6eaf0] p-1 rounded-[10px] mb-[22px] w-fit overflow-x-auto ${className}`}>
      {tabs.map((t) => (
        <div
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`px-4 py-2 rounded-[7px] text-[13px] font-semibold cursor-pointer whitespace-nowrap transition-all duration-[120ms] ${
            active === t.key ? 'bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,.08)]' : 'text-mut hover:text-ink2'
          }`}
        >
          {t.label}
        </div>
      ))}
    </div>
  );
}

export function TabView({ active, children, className = '' }) {
  if (!active) return null;
  return <div className={`animate-fadein ${className}`}>{children}</div>;
}

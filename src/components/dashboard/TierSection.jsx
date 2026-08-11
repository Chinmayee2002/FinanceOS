const TONE = {
  rec: { icon: 'bg-green', badge: '✓' },
  opt: { icon: 'bg-blue', badge: '○' },
  no: { icon: 'bg-red', badge: '✕' },
};

export default function TierSection({ tone, title, subtitle, count, children }) {
  const t = TONE[tone];
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2.5 mb-3.5 flex-wrap">
        <span className={`w-[27px] h-[27px] rounded-lg flex items-center justify-center text-[15px] font-bold text-white flex-none ${t.icon}`}>
          {t.badge}
        </span>
        <span className="text-[15.5px] font-semibold">{title}</span>
        <span className="text-[12px] text-mut ml-0.5">{subtitle}</span>
        <span className="ml-auto text-[11px] font-semibold text-mut bg-line2 px-2.5 py-1 rounded-full">{count}</span>
      </div>
      {children}
    </div>
  );
}

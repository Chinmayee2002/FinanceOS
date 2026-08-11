export default function PageHeader({ eyebrow, title, subtitle, actions }) {
  return (
    <div className="flex items-start gap-4 mb-[22px] flex-wrap">
      <div className="flex-1 min-w-[240px]">
        {eyebrow && <div className="text-[11px] tracking-[1.2px] uppercase text-blue font-semibold mb-1.5">{eyebrow}</div>}
        <h1 className="text-[25px] font-semibold m-0 tracking-[-.4px]">{title}</h1>
        {subtitle && <div className="text-mut text-[13.5px] mt-[5px] max-w-[640px] leading-[1.5]">{subtitle}</div>}
      </div>
      {actions && <div className="flex gap-2.5 items-center flex-none">{actions}</div>}
    </div>
  );
}

export function PageContainer({ children, className = '' }) {
  return <section className={`px-[18px] sm:px-[30px] py-[26px] pb-[60px] max-w-[1440px] mx-auto ${className}`}>{children}</section>;
}

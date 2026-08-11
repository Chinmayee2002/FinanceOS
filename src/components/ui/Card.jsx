export default function Card({ className = '', pad0 = false, children, ...rest }) {
  return (
    <div
      className={`bg-card border border-line rounded-[11px] min-w-0 ${pad0 ? 'p-0' : 'px-5 py-[18px]'} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return <h3 className={`text-[14px] font-semibold mb-[3px] tracking-[-0.1px] ${className}`}>{children}</h3>;
}

export function CardDesc({ children, className = '' }) {
  return <p className={`text-[12px] text-mut mb-3.5 ${className}`}>{children}</p>;
}

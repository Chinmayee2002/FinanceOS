export function Table({ children, className = '' }) {
  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className={`w-full border-collapse text-[13px] ${className}`}>{children}</table>
    </div>
  );
}

export function Th({ children, num = false, className = '', ...props }) {
  return (
    <th
      className={`text-left text-[10.5px] tracking-[.5px] uppercase text-mut font-semibold px-4 py-3 border-b border-line whitespace-nowrap ${num ? 'text-right mono' : ''
        } ${className}`}
      {...props}
    >
      {children}
    </th>
  );
}

export function Td({ children, num = false, strong = false, wrap = false, className = '' }) {
  return (
    <td
      className={`px-4 py-3.5 border-b border-line2 text-ink2 align-middle ${wrap ? '' : 'whitespace-nowrap'} ${num ? 'text-right mono' : ''
        } ${strong ? 'text-ink font-semibold' : ''} ${className}`}
    >
      {children}
    </td>
  );
}

export function Tr({ children, className = '' }) {
  return <tr className={`last:[&>td]:border-b-0 hover:bg-[#f9fafc] ${className}`}>{children}</tr>;
}

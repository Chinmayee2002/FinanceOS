import { Children, cloneElement, isValidElement, useState } from 'react';

function KpiDetailsDialog({ metric, onClose }) {
  if (!metric) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e1a2c]/45 p-4"
      role="presentation"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="kpi-detail-title"
        className="w-full max-w-[440px] rounded-[12px] border border-line bg-card p-6 shadow-[0_20px_60px_rgba(14,26,44,.3)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[.4px] font-semibold text-mut">Metric details</p>
            <h2 id="kpi-detail-title" className="mt-1 text-[20px] font-semibold text-ink">{metric.label}</h2>
          </div>
          <button
            type="button"
            aria-label="Close metric details"
            onClick={onClose}
            className="ml-auto border-0 bg-transparent p-1 text-[22px] leading-none text-mut cursor-pointer hover:text-ink"
          >
            ×
          </button>
        </div>
        <div className="mt-5 rounded-[9px] bg-[#f4f6f8] px-4 py-3">
          <div className="text-[24px] font-semibold mono tracking-[-.6px] text-ink">{metric.value}</div>
          {metric.delta && (
            <p className={`mt-1 mono text-[12px] ${metric.deltaDir === 'up' ? 'text-green' : metric.deltaDir === 'dn' ? 'text-red' : 'text-mut'}`}>
              {metric.delta}
            </p>
          )}
        </div>
        <p className="mt-4 text-[13px] leading-[1.6] text-ink2">
          This view shows the current {metric.label.toLowerCase()} metric for this module.
        </p>
      </section>
    </div>
  );
}

export function KpiRow({ children, className = '', interactive = false }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const metrics = Children.toArray(children);
  const selectedMetric = selectedIndex === null ? null : metrics[selectedIndex]?.props;

  return (
    <>
      <div className={`grid gap-3.5 mb-5 ${className}`}>
        {metrics.map((child, index) => (
          isValidElement(child)
            ? cloneElement(child, {
                interactive,
                selected: interactive && selectedIndex === index,
                onSelect: interactive ? () => setSelectedIndex(index) : undefined,
              })
            : child
        ))}
      </div>
      {interactive && <KpiDetailsDialog metric={selectedMetric} onClose={() => setSelectedIndex(null)} />}
    </>
  );
}

export default function Kpi({ label, value, delta, deltaDir, accent = false, className = '', interactive = false, selected = false, onSelect }) {
  const highlighted = interactive ? selected : accent;
  const content = (
    <>
      <div className={`text-[11.5px] font-medium uppercase tracking-[.4px] mb-2 ${highlighted ? 'text-[#8194ad]' : 'text-mut group-hover:text-[#8194ad]'}`}>
        {label}
      </div>
      <div className={`text-[23px] font-semibold mono tracking-[-.6px] leading-none ${highlighted ? 'text-white' : 'text-ink group-hover:text-white'}`}>
        {value}
      </div>
      {delta && (
        <div
          className={`text-[11.5px] mt-[7px] mono ${
            deltaDir === 'up' ? 'text-green group-hover:text-[#5fd79a]' : deltaDir === 'dn' ? 'text-red group-hover:text-[#ffaaa2]' : highlighted ? 'text-[#b9c6d7]' : 'text-mut group-hover:text-[#b9c6d7]'
          }`}
        >
          {delta}
        </div>
      )}
    </>
  );

  const cardClass = `rounded-[10px] px-4 py-[15px] border text-left transition-colors ${
    highlighted
      ? 'bg-gradient-to-br from-[#0e1a2c] to-[#152742] border-[#1b2c45] text-white shadow-[0_8px_20px_rgba(21,39,66,.18)]'
      : 'bg-card border-line'
  } ${interactive ? 'group cursor-pointer hover:bg-gradient-to-br hover:from-[#0e1a2c] hover:to-[#152742] hover:border-[#1b2c45] hover:shadow-[0_8px_20px_rgba(21,39,66,.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2' : ''} ${className}`;

  if (interactive) {
    return <button type="button" aria-pressed={selected} onClick={onSelect} className={cardClass}>{content}</button>;
  }

  return (
    <div className={cardClass}>{content}</div>
  );
}

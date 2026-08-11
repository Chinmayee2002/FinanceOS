import { useState } from 'react';
import { EE_SUMMARY, EXCEPTION_GROUPS, EFFICIENCY_GROUPS } from '../../constants/exceptionsEfficiencyData';
import EeCard from './EeCard.jsx';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'high', label: 'High priority' },
  { key: 'med', label: 'Medium' },
  { key: 'low', label: 'Low / watch' },
];

function GroupColumn({ kind, groups, filter }) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-3 sticky top-0 bg-bg py-1">
        <span className={`text-[11px] font-bold uppercase tracking-[.6px] px-[11px] py-1 rounded-[6px] ${kind === 'exc' ? 'bg-redbg text-red' : 'bg-greenbg text-green'}`}>
          {kind === 'exc' ? 'Exceptions' : 'Efficiency'}
        </span>
        <span className="text-[11.5px] text-mut">
          {kind === 'exc' ? 'Protect the enterprise — risks, misses and breaches' : 'Create enterprise value — savings and yield levers'}
        </span>
      </div>
      {groups.map((g) => (
        <div key={g.label} className="mb-2">
          <div className="text-[10px] uppercase tracking-[.7px] text-mut2 font-bold my-3.5 flex items-center gap-2">
            {g.label}
            <span className="flex-1 h-px bg-line" />
          </div>
          {g.items.map((item) => (
            <EeCard key={item.title} kind={kind} item={item} hidden={filter !== 'all' && item.sev !== filter} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function ExceptionsEfficiencyTab() {
  const [filter, setFilter] = useState('all');

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div className="rounded-xl px-[18px] py-4 border border-line relative overflow-hidden bg-gradient-to-br from-[#fbeeec] to-white">
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[.5px] text-red">◆ Exceptions · Defensive</div>
          <div className="text-[30px] font-bold mono tracking-[-1px] mt-2 mb-0.5 text-red">{EE_SUMMARY.exceptions.total}</div>
          <div className="text-[11.5px] text-mut">{EE_SUMMARY.exceptions.sub}</div>
          <div className="flex gap-2 mt-3 flex-wrap">
            {EE_SUMMARY.exceptions.counts.map(([label, cls]) => (
              <span key={label} className={`text-[10.5px] font-semibold px-2.5 py-1 rounded-full bg-black/5 text-ink2 ${cls}`}>
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl px-[18px] py-4 border border-line relative overflow-hidden bg-gradient-to-br from-[#eaf4ee] to-white">
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[.5px] text-green">◆ Efficiency · Offensive</div>
          <div className="text-[30px] font-bold mono tracking-[-1px] mt-2 mb-0.5 text-green">{EE_SUMMARY.efficiency.total}</div>
          <div className="text-[11.5px] text-mut">{EE_SUMMARY.efficiency.sub}</div>
          <div className="flex gap-2 mt-3 flex-wrap">
            {EE_SUMMARY.efficiency.counts.map(([label, cls]) => (
              <span key={label} className={`text-[10.5px] font-semibold px-2.5 py-1 rounded-full bg-black/5 text-ink2 ${cls}`}>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-3.5 flex-wrap">
        <span className="text-[11px] uppercase tracking-[.5px] text-mut font-semibold mr-0.5">Filter</span>
        {FILTERS.map((f) => (
          <span
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`text-[11.5px] font-semibold px-3 py-1.5 rounded-full border cursor-pointer transition-all duration-150 ${
              filter === f.key ? 'bg-navy2 text-white border-navy2' : 'bg-white text-ink2 border-line hover:border-[#c3ccd8]'
            }`}
          >
            {f.label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <GroupColumn kind="exc" groups={EXCEPTION_GROUPS} filter={filter} />
        <GroupColumn kind="eff" groups={EFFICIENCY_GROUPS} filter={filter} />
      </div>
    </div>
  );
}

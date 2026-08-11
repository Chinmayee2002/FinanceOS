import Button from '../ui/Button.jsx';

const SEV_BADGE = {
  high: 'bg-redbg text-red',
  med: 'bg-amberbg text-amber',
  low: 'bg-line2 text-mut',
  opp: 'bg-greenbg text-green',
};

const SEV_BORDER_EXC = { high: 'border-l-red', med: 'border-l-amber', low: 'border-l-[#7d93ac]' };
const SEV_BORDER_EFF = { high: 'border-l-green', med: 'border-l-[#5aa9c9]', low: 'border-l-[#7d93ac]' };

export default function EeCard({ kind, item, hidden }) {
  const isExc = kind === 'exc';
  const sevLabel = isExc ? { high: 'High', med: 'Med', low: 'Low' }[item.sev] : { high: 'High value', med: 'Med', low: 'Low' }[item.sev];
  const sevBadgeTone = isExc ? item.sev : 'opp';
  const borderCls = isExc ? SEV_BORDER_EXC[item.sev] : SEV_BORDER_EFF[item.sev];
  const valueColor = isExc ? 'text-red' : 'text-green';
  const sparkColor = isExc ? 'text-red' : 'text-green';

  return (
    <div className={`border border-line rounded-[10px] px-3.5 py-3 mb-2.5 bg-white border-l-[3px] transition-[box-shadow,transform] duration-150 hover:shadow-[0_4px_14px_rgba(20,40,70,.08)] hover:-translate-y-px ${borderCls} ${hidden ? 'hidden' : ''}`}>
      <div className="flex items-start gap-2.5 mb-1.5">
        <span className={`text-[9px] font-bold uppercase tracking-[.4px] px-[7px] py-0.5 rounded-[5px] flex-none mt-0.5 ${SEV_BADGE[sevBadgeTone]}`}>
          {sevLabel}
        </span>
        <span className="text-[13px] font-semibold leading-[1.25]">{item.title}</span>
        <span className={`mono font-bold text-[15px] ml-auto whitespace-nowrap ${valueColor}`}>{item.val}</span>
      </div>
      <div className="text-[11.5px] text-ink2 leading-[1.45] my-0.5">
        <b className="text-ink font-semibold">{isExc ? 'Root cause:' : item.causeLabel}</b> {item.cause}
      </div>
      <div className="text-[11.5px] text-ink2 leading-[1.45] my-0.5">
        <b className="text-ink font-semibold">{isExc ? 'Action:' : item.impactLabel}</b> {isExc ? item.action : item.impact}
      </div>
      <div className="flex items-center gap-2.5 mt-2.5 pt-2.5 border-t border-line2 text-[10.5px] text-mut flex-wrap">
        <span>
          Conf <b className="text-ink2">{item.conf}</b>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-[#d6dee8] text-[#4a5a6e] text-[9.5px] font-bold inline-flex items-center justify-center">
            {item.ownerCode}
          </span>
          {item.owner}
        </span>
        <span>{item.days}</span>
        {item.spark && (
          <span className={`inline-flex items-end gap-[1.5px] h-3.5 ${sparkColor}`}>
            {item.spark.map((h, i) => (
              <i key={i} className="w-[3px] rounded-[1px] bg-current opacity-50" style={{ height: `${h}%` }} />
            ))}
          </span>
        )}
        <Button size="sm" variant={isExc ? 'primary' : 'ok'} className="ml-auto">
          {item.buttonLabel ?? (isExc ? 'Assign' : 'Approve')}
        </Button>
      </div>
    </div>
  );
}

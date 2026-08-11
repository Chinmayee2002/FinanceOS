import Badge from '../ui/Badge.jsx';

export default function EventListRow({ day, month, title, note, amount, badge }) {
  return (
    <div className="flex items-center gap-3.5 px-3.5 py-3 border border-line rounded-[9px] flex-wrap sm:flex-nowrap">
      <div className="text-center flex-none w-12">
        <div className="mono text-[18px] font-bold">{day}</div>
        <div className="text-[10px] text-mut">{month}</div>
      </div>
      <div className="flex-1 min-w-[140px]">
        <div className="font-semibold text-[13px]">{title}</div>
        <div className="text-[12px] text-mut leading-[1.5]">{note}</div>
      </div>
      <div className="mono font-bold text-[15px]">{amount}</div>
      <Badge tone={badge[1]}>{badge[0]}</Badge>
    </div>
  );
}

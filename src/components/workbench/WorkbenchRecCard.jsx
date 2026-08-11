import { useState } from 'react';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export default function WorkbenchRecCard({ rec }) {
  const [status, setStatus] = useState(null);

  return (
    <Card className={`border-l-[3px] ${rec.border}`}>
      <div className="flex gap-4 items-start flex-wrap">
        <div className="flex-1 min-w-[280px]">
          <h3 className="text-[14px] font-semibold m-0">{rec.title}</h3>
          <div className="text-[12px] text-mut leading-[1.5] mt-1.5">{rec.note}</div>
          <div className="flex gap-[26px] flex-wrap mt-3.5">
            {rec.stats.map((s) => (
              <div key={s.label}>
                <div className="text-[11px] text-mut uppercase tracking-[.4px]">{s.label}</div>
                {s.badge ? (
                  <div className="mt-1.5">
                    <Badge tone={s.badge[1]}>{s.badge[0]}</Badge>
                  </div>
                ) : s.owner ? (
                  <div className="text-[13px] pt-[7px] inline-flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#d6dee8] text-[#4a5a6e] text-[9.5px] font-bold inline-flex items-center justify-center">
                      {s.owner[0]}
                    </span>
                    {s.owner[1]}
                  </div>
                ) : (
                  <div className={`text-[19px] font-semibold mono mt-1 ${s.color ?? ''}`}>{s.value}</div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Button variant="ok" onClick={() => setStatus('Approved')}>
            {status === 'Approved' ? '✓ Approved' : 'Approve'}
          </Button>
          <Button variant="review" onClick={() => setStatus('Reviewing')}>
            {status === 'Reviewing' ? 'Under review' : 'Review'}
          </Button>
          <Button variant="no" onClick={() => setStatus('Rejected')}>
            {status === 'Rejected' ? 'Rejected' : 'Reject'}
          </Button>
        </div>
      </div>
    </Card>
  );
}

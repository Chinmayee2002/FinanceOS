import { useState } from 'react';
import Button from '../Button.jsx';
import Badge from '../Badge.jsx';

export default function MiniRecCard({ title, impact, impactColor = 'text-green' }) {
  const [status, setStatus] = useState(null);

  return (
    <div className="flex-1 min-w-[200px] border border-line rounded-[9px] px-[15px] py-[13px]">
      <div className="font-semibold text-[13px]">{title}</div>
      <div className={`mono text-[18px] font-semibold my-1.5 ${impactColor}`}>{impact}</div>
      <div className="flex items-center gap-2 flex-wrap">
        <Button size="sm" variant="ok" onClick={() => setStatus('approved')}>
          Approve
        </Button>
        <Button size="sm" variant="no" onClick={() => setStatus('rejected')}>
          Reject
        </Button>
        {status && <Badge tone={status === 'approved' ? 'green' : 'red'}>{status === 'approved' ? 'Approved' : 'Rejected'}</Badge>}
      </div>
    </div>
  );
}

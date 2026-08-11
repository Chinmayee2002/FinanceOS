import { useState } from 'react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export default function RecListRow({ num, tone = 'blue', text, buttonLabel = 'Approve', buttonVariant = 'ok' }) {
  const [status, setStatus] = useState(null);
  return (
    <div className="flex items-center gap-2.5">
      <Badge tone={tone}>{num}</Badge>
      <span className="text-[13px]">{text}</span>
      <Button size="sm" variant={buttonVariant} className="ml-auto" onClick={() => setStatus(buttonLabel)}>
        {status ?? buttonLabel}
      </Button>
    </div>
  );
}

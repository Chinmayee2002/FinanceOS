import { useState } from 'react';
import PageHeader, { PageContainer } from '../components/layout/PageHeader.jsx';
import BackToHome from '../components/layout/BackToHome.jsx';
import Card, { CardTitle, CardDesc } from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import { Table, Th, Td, Tr } from '../components/ui/Table.jsx';
import ReserveStack from '../components/dashboard/ReserveStack.jsx';
import DonutLegend from '../components/dashboard/DonutLegend.jsx';
import RecListRow from '../components/dashboard/RecListRow.jsx';

const ALLOCATION = [
  { label: 'Hold as liquid cash', amount: '₹125 Cr', color: '#2a6aa6' },
  { label: 'Repay loans', amount: '₹42 Cr', color: '#b7801a' },
  { label: 'Allocate to investments', amount: '₹68 Cr', color: '#1f8a5b' },
];

const TRADEOFFS = [
  { label: 'Liquidity', value: 'High', pct: '78%', color: '#2a6aa6' },
  { label: 'Interest cost', value: 'Low', pct: '34%', color: '#1f8a5b' },
  { label: 'Investment return', value: '8.4%', pct: '70%', color: '#b7801a' },
  { label: 'Risk', value: 'Medium', pct: '50%', color: '#5b5aa8' },
];

const BEFORE_AFTER = [
  { metric: 'Cash', before: '₹384 Cr', after: '₹482 Cr' },
  { metric: 'Interest cost', before: '₹42 Cr', after: '₹31 Cr' },
  { metric: 'Investment return', before: '7.6%', after: '8.4%' },
  { metric: 'Risk', before: 'High', after: 'Medium' },
  { metric: 'Liquidity buffer', before: '26%', after: '31%' },
];

const PARETO_POINTS = [
  { key: 'Conservative', cx: 90, cy: 150, r: 8, fill: '#2a6aa6', textColor: '#3a4759', labelY: 172, info: 'Conservative — Cash ₹482 Cr · Return 7.9% · Risk Low. Protects liquidity above all.' },
  { key: 'Balanced', cx: 200, cy: 96, r: 11, fill: '#1f8a5b', stroke: '#0d5a38', textColor: '#187048', bold: true, labelY: 80, label: 'Balanced ★', info: 'Balanced — Cash ₹482 Cr · Return 8.4% · Risk Medium. Recommended: best return within the buffer floor.' },
  { key: 'Aggressive', cx: 340, cy: 58, r: 8, fill: '#b7801a', textColor: '#8a6013', labelY: 46, info: 'Aggressive — Cash ₹438 Cr · Return 9.6% · Risk High. Higher return, buffer falls to 24%.' },
  { key: 'Custom', cx: 270, cy: 120, r: 7, fill: '#5b5aa8', textColor: '#45448a', labelY: 140, info: 'Custom — Cash ₹474 Cr · Return 8.1% · Risk Medium. Simulator-tuned posture.' },
];

const ACTIONS = [
  { badge: ['Liquidity', 'blue'], text: 'Hold ₹125 Cr as liquid cash to stay above the 31% buffer' },
  { badge: ['Debt', 'amber'], text: 'Repay ₹42 Cr of high-cost loans — save ₹5.4 Cr/yr' },
  { badge: ['Return', 'green'], text: 'Invest ₹68 Cr in liquid treasury funds at 5.2%' },
];

export default function OptimizerPage() {
  const [selected, setSelected] = useState('Balanced');
  const selectedPoint = PARETO_POINTS.find((p) => p.key === selected);

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Cash Allocation Decision Workspace"
        title="Cash Flow Optimizer"
        subtitle="Given every constraint, here is the recommended way to split allocable cash — and what each posture costs on the frontier."
        actions={
          <>
            <BackToHome />
            <Button>Constraints</Button>
            <Button variant="primary">Apply allocation</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-[18px] mb-[18px]">
        <Card>
          <CardTitle>Recommended Allocation of ₹235 Cr</CardTitle>
          <CardDesc>Balanced posture &middot; maximizes return within the 31% buffer floor.</CardDesc>
          <div className="flex gap-6 items-center flex-wrap">
            <svg viewBox="0 0 120 120" width="150" height="150" className="flex-none">
              <circle cx="60" cy="60" r="46" fill="none" stroke="#e6eaf0" strokeWidth="20" />
              <circle cx="60" cy="60" r="46" fill="none" stroke="#2a6aa6" strokeWidth="20" strokeDasharray="153.7 289" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="46" fill="none" stroke="#b7801a" strokeWidth="20" strokeDasharray="51.6 289" strokeDashoffset="-153.7" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="46" fill="none" stroke="#1f8a5b" strokeWidth="20" strokeDasharray="83.6 289" strokeDashoffset="-205.3" transform="rotate(-90 60 60)" />
              <text x="60" y="57" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono">₹235</text>
              <text x="60" y="72" textAnchor="middle" fontSize="8" fill="#95a1b2">Cr allocable</text>
            </svg>
            <div className="flex-1 min-w-[220px]">
              <DonutLegend items={ALLOCATION} />
              <div className="flex items-center gap-2.5 text-[12.5px] pt-2.5 mt-2.5 border-t border-line">
                <span className="w-[11px] h-[11px] rounded-[3px] flex-none bg-transparent" />
                <b>Total allocable</b>
                <span className="ml-auto mono font-semibold text-ink">₹235 Cr</span>
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <CardTitle>Objective Trade-offs</CardTitle>
          <div className="mt-3">
            <ReserveStack items={TRADEOFFS} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] mb-[18px]">
        <Card pad0>
          <div className="px-[18px] pt-4 pb-1">
            <CardTitle>Before vs After</CardTitle>
            <CardDesc>Enterprise state at recommended allocation.</CardDesc>
          </div>
          <Table>
            <thead>
              <tr>
                <Th>Metric</Th>
                <Th num>Before</Th>
                <Th></Th>
                <Th num>After</Th>
              </tr>
            </thead>
            <tbody>
              {BEFORE_AFTER.map((r) => (
                <Tr key={r.metric}>
                  <Td strong>{r.metric}</Td>
                  <Td num>{r.before}</Td>
                  <Td className="text-green">→</Td>
                  <Td num className="text-green">{r.after}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Card>
        <Card>
          <CardTitle>Decision Frontier</CardTitle>
          <CardDesc>Every efficient posture &middot; click a point to inspect.</CardDesc>
          <svg viewBox="0 0 480 220" className="w-full h-auto">
            <line x1="46" y1="16" x2="46" y2="186" stroke="#e2e7ee" />
            <line x1="46" y1="186" x2="456" y2="186" stroke="#e2e7ee" />
            <text x="10" y="30" fontSize="9" fill="#95a1b2" transform="rotate(-90 14 100)">Return →</text>
            <text x="410" y="205" fontSize="9" fill="#95a1b2">Risk →</text>
            <path d="M70,160 Q180,60 430,40" fill="none" stroke="#c5d3e2" strokeWidth="2" strokeDasharray="4 4" />
            {PARETO_POINTS.map((p) => (
              <g key={p.key} onClick={() => setSelected(p.key)} className="cursor-pointer">
                <circle
                  cx={p.cx}
                  cy={p.cy}
                  r={selected === p.key ? p.r + (p.stroke ? 0 : 2) : p.r}
                  fill={p.fill}
                  stroke={selected === p.key ? p.stroke ?? '#0d5a38' : 'none'}
                  strokeWidth={p.stroke ? 2.5 : 0}
                />
                <text
                  x={p.cx}
                  y={p.labelY}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight={selected === p.key ? '700' : '400'}
                  fill={p.textColor}
                >
                  {selected === p.key ? p.label ?? p.key : p.key}
                </text>
              </g>
            ))}
          </svg>
          <div className="text-[12px] text-mut leading-[1.5] mt-1.5 bg-[#f4f6f8] px-3 py-2.5 rounded-[7px] border border-line">
            {selectedPoint?.info}
          </div>
        </Card>
      </div>

      <Card className="border-l-[3px] border-l-green">
        <CardTitle>Recommended Actions</CardTitle>
        <div className="flex flex-col gap-2.5 mt-3">
          {ACTIONS.map((a) => (
            <RecListRow key={a.text} num={a.badge[0]} tone={a.badge[1]} text={a.text} />
          ))}
        </div>
      </Card>
    </PageContainer>
  );
}

import { useState } from 'react';
import PageHeader, { PageContainer } from '../components/layout/PageHeader.jsx';
import BackToHome from '../components/layout/BackToHome.jsx';
import Card, { CardTitle, CardDesc } from '../components/ui/Card.jsx';
import Kpi, { KpiRow } from '../components/ui/Kpi.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import { Table, Th, Td, Tr } from '../components/ui/Table.jsx';
import ReserveStack from '../components/dashboard/ReserveStack.jsx';

const QUEUE = [
  { title: 'Accelerate top 12 AR accounts', type: 'AR', cash: ['+₹28 Cr', 'text-green'], impact: '+0.2%', risk: ['↓', 'green'], conf: '91%', owner: 'RK', status: ['Approval Needed', 'amber'] },
  { title: 'Delay low-priority vendor payments', type: 'AP', cash: ['+₹18 Cr', 'text-green'], impact: '₹0', risk: ['=', 'amber'], conf: '93%', owner: 'AP', status: ['Approval Needed', 'amber'] },
  { title: 'Repay Loan B partially', type: 'Loans', cash: ['−₹50 Cr', 'text-red'], impact: '−₹5.0 Cr', impactColor: 'text-green', risk: ['↓', 'green'], conf: '88%', owner: 'TR', status: ['Reviewed', 'blue'] },
  { title: 'Sweep idle bank cash', type: 'Treasury', cash: ['Neutral', ''], impact: '+0.6%', impactColor: 'text-green', risk: ['↓', 'green'], conf: '90%', owner: 'TR', status: ['Approved', 'green'] },
  { title: 'Increase September tax reserve', type: 'Taxes', cash: ['Reserved', ''], impact: '−0.1%', risk: ['↓', 'green'], conf: '92%', owner: 'TX', status: ['Approval Needed', 'amber'] },
  { title: 'Increase treasury fund allocation', type: 'Investments', cash: ['Neutral', ''], impact: '+0.8%', impactColor: 'text-green', risk: ['=', 'amber'], conf: '89%', owner: 'TR', status: ['Reviewed', 'blue'] },
  { title: 'Defer discretionary bonus accrual', type: 'Payroll', cash: ['+₹4 Cr', 'text-green'], impact: '₹0', risk: ['=', 'amber'], conf: '85%', owner: 'HR', status: ['Generated', 'gray'] },
];

const WORKFLOW = [
  { label: 'Generated', value: '14', pct: '100%', color: '#95a1b2' },
  { label: 'Reviewed', value: '6', pct: '43%', color: '#2a6aa6' },
  { label: 'Approved', value: '3', pct: '21%', color: '#1f8a5b' },
  { label: 'Rejected', value: '1', pct: '7%', color: '#bb392f' },
  { label: 'Executed', value: '2', pct: '14%', color: '#5b5aa8' },
  { label: 'Monitored', value: '2', pct: '14%', color: '#b7801a' },
];

function QueueRow({ row }) {
  const [status, setStatus] = useState(row.status);
  return (
    <Tr>
      <Td strong>{row.title}</Td>
      <Td>{row.type}</Td>
      <Td num className={row.cash[1]}>{row.cash[0]}</Td>
      <Td num className={row.impactColor}>{row.impact}</Td>
      <Td>
        <Badge tone={row.risk[1]}>{row.risk[0]}</Badge>
      </Td>
      <Td num>{row.conf}</Td>
      <Td>
        <span className="w-5 h-5 rounded-full bg-[#d6dee8] text-[#4a5a6e] text-[9.5px] font-bold inline-flex items-center justify-center">
          {row.owner}
        </span>
      </Td>
      <Td>
        <Badge tone={status[1]}>{status[0]}</Badge>
      </Td>
      <Td>
        <div className="flex gap-1.5">
          <Button size="sm" variant="ok" onClick={() => setStatus(['Approved', 'green'])}>
            ✓
          </Button>
          <Button size="sm" variant="no" onClick={() => setStatus(['Rejected', 'red'])}>
            ✕
          </Button>
        </div>
      </Td>
    </Tr>
  );
}

export default function RecommendationsPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Enterprise Decision Queue"
        title="Recommendations"
        subtitle="Every recommended action across modules, with its impact, owner and approval status in one queue."
        actions={
          <>
            <BackToHome />
            <Button>Filter</Button>
            <Button variant="primary">Approve all reviewed</Button>
          </>
        }
      />

      <KpiRow className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        <Kpi label="Generated" value="14" />
        <Kpi label="Reviewed" value="6" />
        <Kpi label="Approval Needed" value={<span className="text-amber">5</span>} />
        <Kpi label="Approved" value={<span className="text-green">3</span>} />
        <Kpi label="Executed" value="2" />
        <Kpi label="Total Value" value="₹58 Cr" />
      </KpiRow>

      <div className="grid grid-cols-1 gap-[18px]">
        <Card pad0>
          <div className="px-[18px] pt-4 pb-1">
            <CardTitle>Decision Queue</CardTitle>
            <CardDesc>Cross-functional &middot; ranked by value.</CardDesc>
          </div>
          <Table>
            <thead>
              <tr>
                <Th>Recommendation</Th>
                <Th>Type</Th>
                <Th num>Cash</Th>
                <Th num>Int/Ret</Th>
                <Th>Risk</Th>
                <Th num>Conf.</Th>
                <Th>Owner</Th>
                <Th>Status</Th>
                <Th></Th>
              </tr>
            </thead>
            <tbody>
              {QUEUE.map((row) => (
                <QueueRow key={row.title} row={row} />
              ))}
            </tbody>
          </Table>
        </Card>

        <Card>
          <CardTitle>Workflow</CardTitle>
          <CardDesc>Recommendations by stage.</CardDesc>
          <ReserveStack items={WORKFLOW} />
          <div className="h-px bg-line my-5" />
          <h3 className="text-[12.5px] font-semibold mb-2">Top pending</h3>
          <div className="flex flex-col gap-2">
            <div className="border border-line rounded-[8px] px-3 py-2.5 text-[12.5px]">
              <b>Accelerate top 12 AR accounts</b>
              <div className="text-[12px] text-mut leading-[1.5] mt-[3px]">+₹28 Cr &middot; CFO approval required</div>
            </div>
            <div className="border border-line rounded-[8px] px-3 py-2.5 text-[12.5px]">
              <b>Delay vendor payments</b>
              <div className="text-[12px] text-mut leading-[1.5] mt-[3px]">+₹18 Cr &middot; AP Lead sign-off</div>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}

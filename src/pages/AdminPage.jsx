import PageHeader, { PageContainer } from '../components/layout/PageHeader.jsx';
import BackToHome from '../components/layout/BackToHome.jsx';
import Card, { CardTitle, CardDesc } from '../components/ui/Card.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import { Table, Th, Td, Tr } from '../components/ui/Table.jsx';

const SCENARIO_SETTINGS = [
  ['Default scenario', 'Conservative'],
  ['Forecast horizon', '12 weeks'],
  ['Confidence display', 'On'],
];

const LEVER_DEFAULTS = [
  ['Liquidity buffer floor', '28%'],
  ['Payroll reserve', '2 cycles'],
  ['Risk appetite', 'Medium'],
];

const SYSTEM_STATUS = [
  ['green', 'Bank feeds — synced 2 min ago'],
  ['green', 'Ledger refresh — current'],
  ['green', 'Forecast — recalculated 08:12'],
  ['amber', 'Transfer pricing feed — review'],
];

const APPROVAL_WORKFLOW = [
  { band: 'Operational', threshold: '< ₹10 Cr', approver: 'Treasurer' },
  { band: 'Material', threshold: '₹10–50 Cr', approver: 'CFO' },
  { band: 'Strategic', threshold: '> ₹50 Cr', approver: 'CFO + Board' },
];

const USER_ROLES = [
  { code: 'AS', name: 'A. Sharma', role: 'CFO', access: ['Full · Approve', 'blue'] },
  { code: 'TR', name: 'T. Rao', role: 'Treasurer', access: ['Treasury · Loans', 'green'] },
  { code: 'RK', name: 'R. Kapoor', role: 'Collections', access: ['AR only', 'gray'] },
  { code: 'PN', name: 'P. Nair', role: 'Controller', access: ['Read + AP', 'gray'] },
];

const AUDIT_LOG = [
  { time: '08:41', user: 'T. Rao', action: 'Approved sweep of ₹30 Cr idle cash to treasury fund' },
  { time: '08:12', user: 'System', action: 'Recalculated 12-week forecast · confidence 91%' },
  { time: 'Yst 17:30', user: 'A. Sharma', action: 'Set active scenario to Conservative' },
  { time: 'Yst 16:04', user: 'R. Kapoor', action: 'Escalated Zenith Retail collection (₹18 Cr)' },
];

function KvList({ items }) {
  return (
    <div className="flex flex-col gap-0 mt-1.5">
      {items.map(([label, value], i) => (
        <div key={label} className={`flex justify-between text-[13px] py-1.5 ${i < items.length - 1 ? 'border-b border-line2' : ''}`}>
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}

const DOT_COLOR = { green: 'bg-green', amber: 'bg-amber' };

export default function AdminPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Finance Policy &amp; Governance"
        title="Administration"
        subtitle="Scenario defaults, approval workflow, roles and system health."
        actions={<><BackToHome /><Button variant="primary">Save policy</Button></>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px] mb-[18px]">
        <Card>
          <CardTitle>Scenario Settings</CardTitle>
          <CardDesc>Default posture for new projections.</CardDesc>
          <KvList items={SCENARIO_SETTINGS} />
        </Card>
        <Card>
          <CardTitle>Business Lever Defaults</CardTitle>
          <CardDesc>Baseline values across the enterprise.</CardDesc>
          <KvList items={LEVER_DEFAULTS} />
        </Card>
        <Card>
          <CardTitle>System Status</CardTitle>
          <CardDesc>Data and forecast health.</CardDesc>
          <div className="flex flex-col gap-2.5 mt-2">
            {SYSTEM_STATUS.map(([tone, text]) => (
              <div key={text} className="flex items-center gap-2.5 text-[13px]">
                <span className={`w-1.5 h-1.5 rounded-full inline-block flex-none ${DOT_COLOR[tone]}`} />
                {text}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] mb-[18px]">
        <Card pad0>
          <div className="px-[18px] pt-4 pb-1">
            <CardTitle>Approval Workflow</CardTitle>
          </div>
          <Table>
            <thead>
              <tr>
                <Th>Decision band</Th>
                <Th>Threshold</Th>
                <Th>Approver</Th>
              </tr>
            </thead>
            <tbody>
              {APPROVAL_WORKFLOW.map((r) => (
                <Tr key={r.band}>
                  <Td strong>{r.band}</Td>
                  <Td num>{r.threshold}</Td>
                  <Td>{r.approver}</Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Card>
        <Card pad0>
          <div className="px-[18px] pt-4 pb-1">
            <CardTitle>User Roles</CardTitle>
          </div>
          <Table>
            <thead>
              <tr>
                <Th>User</Th>
                <Th>Role</Th>
                <Th>Access</Th>
              </tr>
            </thead>
            <tbody>
              {USER_ROLES.map((u) => (
                <Tr key={u.code}>
                  <Td strong>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-[#d6dee8] text-[#4a5a6e] text-[9.5px] font-bold inline-flex items-center justify-center">
                        {u.code}
                      </span>
                      {u.name}
                    </span>
                  </Td>
                  <Td>{u.role}</Td>
                  <Td>
                    <Badge tone={u.access[1]}>{u.access[0]}</Badge>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Card>
      </div>

      <Card pad0>
        <div className="px-[18px] pt-4 pb-1">
          <CardTitle>Audit Log</CardTitle>
        </div>
        <Table>
          <thead>
            <tr>
              <Th>Time</Th>
              <Th>User</Th>
              <Th>Action</Th>
            </tr>
          </thead>
          <tbody>
            {AUDIT_LOG.map((r, i) => (
              <Tr key={i}>
                <Td className="mono">{r.time}</Td>
                <Td>{r.user}</Td>
                <Td>{r.action}</Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </PageContainer>
  );
}

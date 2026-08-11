import { useState } from 'react';
import PageHeader, { PageContainer } from '../components/layout/PageHeader.jsx';
import BackToHome from '../components/layout/BackToHome.jsx';
import Card, { CardTitle, CardDesc } from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';
import Lever from '../components/dashboard/Lever.jsx';
import { useAppState } from '../hooks/useAppState.jsx';

const SIM_SCENARIOS = [
  { key: 'Base', name: 'Base Case', tag: 'Planning baseline', cash: '₹465 Cr', buffer: '28%', return: '7.6%', post: 'Execute plan as approved' },
  { key: 'Conservative', name: 'Conservative', tag: 'Protect liquidity', cash: '₹482 Cr', buffer: '31%', return: '8.4%', post: 'Reduce expensive debt' },
  { key: 'Aggressive', name: 'Aggressive', tag: 'Maximize return', cash: '₹438 Cr', buffer: '24%', return: '9.6%', post: 'Deploy surplus' },
  { key: 'Worst', name: 'Worst Case', tag: 'Stress test', cash: '₹398 Cr', buffer: '19%', return: '6.9%', post: 'Freeze discretionary spend' },
  { key: 'Custom', name: 'Custom', tag: 'Lever-driven', cash: 'live', buffer: 'live', return: 'live', post: 'Tuned by the sliders below' },
];

const IO_BARS = [
  { inflow: 60, outflow: 80 },
  { inflow: 66, outflow: 72 },
  { inflow: 74, outflow: 64 },
  { inflow: 88, outflow: 58 },
];

const DEFAULT_LEVERS = { buffer: 31, coll: 78, delay: 7, debt: 40, invAgg: 45 };

export default function SimulatorPage() {
  const { metrics, applyScenario, recomputeFromLevers } = useAppState();
  const [levers, setLevers] = useState(DEFAULT_LEVERS);
  const [simRec, setSimRec] = useState('Deferring low-priority vendor payments frees ₹11 Cr; buffer held at 31%.');

  const selectedKey = metrics.scenario === 'Worst Case' ? 'Worst' : metrics.scenario;

  const updateLever = (key, value) => {
    const next = { ...levers, [key]: value };
    setLevers(next);
    const result = recomputeFromLevers(next);
    setSimRec(
      next.delay > 7
        ? `Deferring low-priority vendor payments frees ₹${Math.round(next.delay * 1.6)} Cr; buffer held at ${result.buf}%.`
        : `Buffer at ${result.buf}% with collection efficiency ${next.coll ?? 78}% — posture is balanced.`
    );
  };

  const reset = () => {
    setLevers(DEFAULT_LEVERS);
    applyScenario('Conservative');
    setSimRec('Deferring low-priority vendor payments frees ₹11 Cr; buffer held at 31%.');
  };

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Scenario Studio"
        title="Cash Flow Simulator"
        subtitle="Pick a posture, pull the levers, and watch the enterprise state update live in the ribbon above."
        actions={
          <>
            <BackToHome />
            <Button onClick={reset}>Reset</Button>
            <Button variant="primary">Save as scenario</Button>
          </>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-[22px]">
        {SIM_SCENARIOS.map((s) => (
          <div
            key={s.key}
            onClick={() => applyScenario(s.key)}
            className={`border rounded-[11px] p-4 bg-white cursor-pointer transition-all duration-150 hover:border-[#b9c6d6] hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(20,40,70,.08)] ${
              selectedKey === s.key ? 'border-blue shadow-[0_0_0_2px_rgba(42,106,166,.18)]' : 'border-line'
            }`}
          >
            <div className="font-semibold text-[13.5px] mb-0.5">{s.name}</div>
            <div className="text-[11px] text-mut mb-3">{s.tag}</div>
            {[
              ['Cash', s.key === 'Custom' ? 'live' : s.cash],
              ['Buffer', s.key === 'Custom' ? 'live' : s.buffer],
              ['Return', s.key === 'Custom' ? 'live' : s.return],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-[11.5px] py-1 border-b border-line2 text-mut last:border-b-0">
                <span>{label}</span>
                <b className="text-ink mono font-semibold">{value}</b>
              </div>
            ))}
            <div className="text-[11.5px] text-ink2 mt-2.5 leading-[1.45] italic">{s.post}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-[18px] mb-[18px]">
        <Card>
          <CardTitle>Business Levers</CardTitle>
          <CardDesc>Adjust — the ribbon updates instantly.</CardDesc>
          <div className="flex flex-col gap-3.5">
            <Lever label="Liquidity Buffer" min={15} max={45} initial={31} format={(v) => `${v}%`} onChange={(v) => updateLever('buffer', v)} />
            <Lever label="Collection Efficiency" min={60} max={100} initial={78} format={(v) => `${v}%`} onChange={(v) => updateLever('coll', v)} />
            <Lever label="Vendor Payment Delay" min={0} max={15} initial={7} format={(v) => `${v} days`} onChange={(v) => updateLever('delay', v)} />
            <Lever label="Debt Repayment Priority" min={0} max={100} initial={40} onChange={(v) => updateLever('debt', v)} />
            <Lever label="Investment Aggressiveness" min={0} max={100} initial={45} onChange={(v) => updateLever('invAgg', v)} />
            <Lever label="Risk Appetite" min={0} max={3} initial={1} labels={['Low', 'Medium', 'High', 'Aggressive']} />
            <Lever label="Tax Reserve" min={30} max={70} initial={44} format={(v) => `₹${v} Cr`} />
            <Lever label="Payroll Buffer" min={1} max={4} initial={2} format={(v) => `${v} cycles`} />
          </div>
        </Card>
        <div className="flex flex-col gap-[18px]">
          <Card>
            <CardTitle>Cash Forecast</CardTitle>
            <CardDesc>Projected enterprise cash under current levers.</CardDesc>
            <svg viewBox="0 0 640 190" className="w-full h-auto">
              <line x1="40" y1="160" x2="620" y2="160" stroke="#e2e7ee" />
              <path d="M40,120 L150,108 L260,92 L370,74 L480,58 L620,46 L620,160 L40,160 Z" fill="rgba(31,138,91,.10)" />
              <polyline fill="none" stroke="#1f8a5b" strokeWidth="2.5" points="40,120 150,108 260,92 370,74 480,58 620,46" />
              <line x1="40" y1="132" x2="620" y2="132" stroke="#e0918a" strokeDasharray="5 4" />
            </svg>
          </Card>
          <Card>
            <CardTitle>Inflow vs Outflow</CardTitle>
            <CardDesc>₹ Cr / week.</CardDesc>
            <div className="flex items-end gap-3 h-[120px]">
              {IO_BARS.map((b, i) => (
                <div key={i} className="flex-1 flex gap-[3px] items-end justify-center h-full">
                  <div className="w-3.5 rounded-t-[3px]" style={{ height: `${b.inflow}%`, background: '#1f8a5b' }} />
                  <div className="w-3.5 rounded-t-[3px]" style={{ height: `${b.outflow}%`, background: '#bb392f' }} />
                </div>
              ))}
            </div>
            <div className="flex gap-4 text-[11.5px] text-mut mt-1.5">
              <span className="flex items-center gap-1.5">
                <i className="w-1.5 h-1.5 rounded-full inline-block bg-green" /> Inflow
              </span>
              <span className="flex items-center gap-1.5">
                <i className="w-1.5 h-1.5 rounded-full inline-block bg-red" /> Outflow
              </span>
            </div>
          </Card>
        </div>
      </div>

      <Card className="border-l-[3px] border-l-blue">
        <div className="flex items-center gap-3 flex-wrap">
          <Badge tone="blue">Live recommendation</Badge>
          <span className="text-[13.5px] text-ink2">{simRec}</span>
        </div>
      </Card>
    </PageContainer>
  );
}

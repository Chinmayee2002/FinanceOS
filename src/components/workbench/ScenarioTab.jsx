import Card, { CardTitle, CardDesc } from '../ui/Card.jsx';
import { Table, Th, Td, Tr } from '../ui/Table.jsx';
import Badge from '../ui/Badge.jsx';
import ScenarioCard from './ScenarioCard.jsx';
import { SCENARIO_CARDS } from '../../constants/scenarioCards';
import { useAppState } from '../../hooks/useAppState.jsx';

const RISK_TONE = { Medium: 'amber', High: 'red' };

export default function ScenarioTab() {
  const { metrics, applyScenario } = useAppState();
  const selectedKey = metrics.scenario === 'Worst Case' ? 'Worst' : metrics.scenario;

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-[22px]">
        {SCENARIO_CARDS.map((s) => (
          <ScenarioCard key={s.key} scn={s} selected={selectedKey === s.key} onSelect={() => applyScenario(s.key)} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-[18px]">
        <Card>
          <CardTitle>12-week cash forecast by scenario</CardTitle>
          <CardDesc>Projected enterprise cash position, ₹ Cr.</CardDesc>
          <svg viewBox="0 0 620 240" className="w-full h-auto">
            <line x1="46" y1="200" x2="600" y2="200" stroke="#e2e7ee" />
            <line x1="46" y1="140" x2="600" y2="140" stroke="#eef1f5" />
            <line x1="46" y1="80" x2="600" y2="80" stroke="#eef1f5" />
            <line x1="46" y1="20" x2="600" y2="20" stroke="#eef1f5" />
            <text x="8" y="204" fontSize="10" fill="#95a1b2" fontFamily="IBM Plex Mono">380</text>
            <text x="8" y="84" fontSize="10" fill="#95a1b2" fontFamily="IBM Plex Mono">460</text>
            <text x="8" y="24" fontSize="10" fill="#95a1b2" fontFamily="IBM Plex Mono">500</text>
            <polyline fill="none" stroke="#2a6aa6" strokeWidth="2.5" points="46,150 138,138 230,128 322,120 414,110 506,100 600,96" />
            <polyline fill="none" stroke="#1f8a5b" strokeWidth="2.5" points="46,150 138,132 230,118 322,104 414,90 506,74 600,62" />
            <polyline fill="none" stroke="#b7801a" strokeWidth="2" strokeDasharray="5 4" points="46,150 138,160 230,150 322,138 414,126 506,120 600,116" />
            <polyline fill="none" stroke="#bb392f" strokeWidth="2" strokeDasharray="2 4" points="46,150 138,172 230,182 322,188 414,190 506,186 600,182" />
            <circle cx="600" cy="62" r="3.5" fill="#1f8a5b" />
          </svg>
          <div className="flex gap-[18px] flex-wrap mt-2 text-[11.5px] text-mut">
            <span className="flex items-center gap-1.5"><i className="inline-block w-3.5 h-[3px] bg-[#1f8a5b] align-middle" /> Conservative</span>
            <span className="flex items-center gap-1.5"><i className="inline-block w-3.5 h-[3px] bg-[#2a6aa6] align-middle" /> Base</span>
            <span className="flex items-center gap-1.5"><i className="inline-block w-3.5 h-[3px] bg-[#b7801a] align-middle" /> Aggressive</span>
            <span className="flex items-center gap-1.5"><i className="inline-block w-3.5 h-[3px] bg-[#bb392f] align-middle" /> Worst</span>
          </div>
        </Card>
        <Card pad0>
          <div className="px-[18px] pt-4 pb-1">
            <CardTitle>Comparison</CardTitle>
          </div>
          <Table>
            <thead>
              <tr>
                <Th>Scenario</Th>
                <Th num>Cash</Th>
                <Th num>Buffer</Th>
                <Th>Risk</Th>
              </tr>
            </thead>
            <tbody>
              {SCENARIO_CARDS.map((s) => (
                <Tr key={s.key}>
                  <Td strong>{s.name.replace(' Case', '')}</Td>
                  <Td num>{s.cash.replace(' Cr', '')}</Td>
                  <Td num>{s.buffer}</Td>
                  <Td>
                    <Badge tone={RISK_TONE[s.risk]}>{s.risk === 'Medium' ? 'Med' : s.risk}</Badge>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Card>
      </div>
    </div>
  );
}

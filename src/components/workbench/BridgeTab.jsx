import { useBridgeEngine } from '../../hooks/useBridgeEngine';
import BridgePillar from './BridgePillar.jsx';
import DecisionCore from './DecisionCore.jsx';
import Badge from '../ui/Badge.jsx';

export default function BridgeTab() {
  const bridge = useBridgeEngine();

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr_1fr] items-stretch bg-card border border-line rounded-[14px] overflow-hidden shadow-[0_2px_14px_rgba(20,40,70,.05)]">
        <BridgePillar side="credit" title="▲ Credits · Inflows" total={bridge.totCFmt} rows={bridge.creditRows} pulseLine={bridge.pulseLine} />
        <DecisionCore bridge={bridge} />
        <BridgePillar side="debit" title="▼ Debits · Outflows" total={bridge.totDFmt} rows={bridge.debitRows} pulseLine={bridge.pulseLine} />
      </div>
      <div className="flex items-center gap-2 mt-3 text-[12px] text-mut leading-[1.5]">
        <Badge tone="blue">How to read it</Badge>
        Toggle a recommendation in the core — the affected pillar line pulses and re-scales, the net gauge and live bridge recompute, and the
        optimization result updates. The core drives the sides; the sides create the gap the core solves.
      </div>
    </div>
  );
}

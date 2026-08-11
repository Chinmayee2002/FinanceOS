import RangeSlider from '../ui/RangeSlider.jsx';
import ArmRow from './ArmRow.jsx';
import { DRIVER_CHIPS } from '../../constants/bridgeData';

export default function DecisionCore({ bridge }) {
  const { netOk, netTag, netFmt, balC, balD, balCV, balDV, arms, toggleArm, execRate, setExecRate, waterfall, wfScale, optGap, optGapOk, optBuf, optFreed, capReady, capText } = bridge;

  return (
    <div className="relative bg-gradient-to-br from-[#0d1928] via-[#14263f] to-[#0f1d31] text-[#dce4ef] border-l border-r border-[#1b2c45]">
      <div className="px-5 py-3.5 border-b border-[#22344f] flex items-center justify-between">
        <span className="font-semibold text-white text-[13px] tracking-[.2px] flex items-center gap-2">◎ FinanceOS Decision Core</span>
        <span className="text-[10.5px] bg-[rgba(109,176,236,.16)] text-[#8fc0f0] px-2.5 py-1 rounded-full font-semibold">91% confidence</span>
      </div>
      <div className="px-5 pt-4 pb-5">
        <div
          className={`rounded-[11px] px-4 py-3.5 mb-4 border transition-all duration-[400ms] ${
            netOk ? 'bg-[rgba(31,138,91,.15)] border-[rgba(31,138,91,.4)]' : 'bg-[rgba(187,57,47,.13)] border-[rgba(187,57,47,.35)]'
          }`}
        >
          <div className={`text-[10.5px] uppercase tracking-[.6px] flex justify-between ${netOk ? 'text-[#8fe0b4]' : 'text-[#f0a9a1]'}`}>
            <span>Net Position · 12-week</span>
            <span>{netTag}</span>
          </div>
          <div className={`text-[30px] font-bold mono tracking-[-1px] mt-1.5 leading-none ${netOk ? 'text-[#5fd79a]' : 'text-[#ff8f83]'}`}>{netFmt}</div>
          <div className="mt-3">
            <div className="flex items-center gap-2 mb-1.5 text-[10.5px] mono">
              <span className="w-[52px] text-[#9fb0c6]">Inflows</span>
              <span className="flex-1 h-[7px] bg-white/[.08] rounded-[5px] overflow-hidden">
                <span className="block h-full rounded-[5px] bg-[#3aa06a] transition-[width] duration-500" style={{ width: `${balC}%` }} />
              </span>
              <span className="w-11 text-right text-white">₹{balCV}</span>
            </div>
            <div className="flex items-center gap-2 text-[10.5px] mono">
              <span className="w-[52px] text-[#9fb0c6]">Outflows</span>
              <span className="flex-1 h-[7px] bg-white/[.08] rounded-[5px] overflow-hidden">
                <span className="block h-full rounded-[5px] bg-[#cf6258] transition-[width] duration-500" style={{ width: `${balD}%` }} />
              </span>
              <span className="w-11 text-right text-white">₹{balDV}</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-[10.5px] uppercase tracking-[.6px] text-[#6d81a0] font-semibold mb-2.5 flex items-center gap-1.5">
            Why the gap exists<span className="flex-1 h-px bg-[#1e3050]" />
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2 mb-1">
            {DRIVER_CHIPS.map((c) => (
              <span key={c} className="text-[11px] bg-[#1b2c45] text-[#a7bdd8] px-2.5 py-1 rounded-[6px] border border-[#26385a]">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <div className="text-[10.5px] uppercase tracking-[.6px] text-[#6d81a0] font-semibold mb-2.5 flex items-center gap-1.5">
            Arm recommendations — each reshapes the pillars<span className="flex-1 h-px bg-[#1e3050]" />
          </div>
          {arms.map((arm) => (
            <ArmRow key={arm.id} arm={arm} onToggle={() => toggleArm(arm.id)} />
          ))}
        </div>

        <div className="mt-4">
          <div className="text-[10.5px] uppercase tracking-[.6px] text-[#6d81a0] font-semibold mb-2.5 flex items-center gap-1.5">
            Simulate execution<span className="flex-1 h-px bg-[#1e3050]" />
          </div>
          <div className="px-3 py-2.5 border border-[#1e3050] rounded-[9px] bg-white/[.015]">
            <div className="flex justify-between text-[11px] text-[#aebdd2] mb-2.5">
              <span>Assumed execution rate</span>
              <b className="text-[#8fc0f0] mono">{execRate}%</b>
            </div>
            <RangeSlider
              min={60}
              max={100}
              value={execRate}
              onChange={(e) => setExecRate(Number(e.target.value))}
              trackColor="#22344f"
              thumbColor="#6db0ec"
              thumbBorder="#0f1d31"
            />
          </div>
        </div>

        <div className="mt-4">
          <div className="text-[10.5px] uppercase tracking-[.6px] text-[#6d81a0] font-semibold mb-2.5 flex items-center gap-1.5">
            Live bridge<span className="flex-1 h-px bg-[#1e3050]" />
          </div>
          <div className="flex items-end gap-1.5 h-[120px] pt-1.5 px-0.5">
            {waterfall.map((s) => {
              const h = Math.max(3, (Math.abs(s.value) / wfScale) * 100);
              return (
                <div key={s.label} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div className="text-[9px] mono font-semibold mb-1 text-[#c8d2e0]">
                    {s.value < 0 ? '−' : ''}₹{Math.abs(Math.round(s.value))}
                  </div>
                  <div className="w-full rounded-t-[4px] min-h-[2px] transition-[height] duration-500" style={{ height: `${h}%`, background: s.color }} />
                  <div className="text-[8.5px] text-[#7688a0] mt-1 text-center">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 border border-[#22344f] rounded-[10px] overflow-hidden">
          <div className="bg-[rgba(109,176,236,.08)] px-3.5 py-2 text-[10.5px] uppercase tracking-[.6px] text-[#8fc0f0] font-semibold">
            Optimization result
          </div>
          <div className="flex justify-between px-3.5 py-2 text-[12px] text-[#9fb0c6] border-t border-[#17273f]">
            <span>Residual gap</span>
            <b className={`mono ${optGapOk ? 'text-[#5fd79a]' : 'text-white'}`}>{optGap}</b>
          </div>
          <div className="flex justify-between px-3.5 py-2 text-[12px] text-[#9fb0c6] border-t border-[#17273f]">
            <span>Liquidity buffer</span>
            <b className="mono text-white">{optBuf}</b>
          </div>
          <div className="flex justify-between px-3.5 py-2 text-[12px] text-[#9fb0c6] border-t border-[#17273f]">
            <span>Cash freed this cycle</span>
            <b className="mono text-[#5fd79a]">{optFreed}</b>
          </div>
        </div>
      </div>
      <div
        className={`mx-5 mb-[18px] rounded-[8px] px-3.5 py-2.5 text-[12px] flex items-center gap-2 ${
          capReady ? 'bg-[rgba(31,138,91,.15)] border border-[rgba(31,138,91,.42)] text-[#7fe3ad]' : 'bg-[rgba(183,128,26,.15)] border border-[rgba(183,128,26,.4)] text-[#f2c266]'
        }`}
      >
        {capText}
      </div>
    </div>
  );
}

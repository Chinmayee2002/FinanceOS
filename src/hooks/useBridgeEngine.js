import { useMemo, useState } from 'react';
import { ARMS, CREDIT_LINES, DEBIT_LINES } from '../constants/bridgeData';
import { formatCr as fmt } from '../utils/format';

// Ports the mockup's bridgeRecompute() calculation engine 1:1 into React state.
export function useBridgeEngine() {
  const [execRate, setExecRate] = useState(100);
  const [arms, setArms] = useState(ARMS);
  const [pulseLine, setPulseLine] = useState(null);

  const toggleArm = (id) => {
    const arm = arms.find((a) => a.id === id);
    setArms((prev) => prev.map((a) => (a.id === id ? { ...a, on: !a.on } : a)));
    if (arm) {
      setPulseLine(arm.line + ':' + Date.now());
    }
  };

  const computed = useMemo(() => {
    const exec = execRate / 100;
    const cAdd = {};
    const dSub = {};
    arms.forEach((a) => {
      if (!a.on) return;
      const delta = a.delta * exec;
      if (a.side === 'credit') cAdd[a.line] = (cAdd[a.line] || 0) + delta;
      else dSub[a.line] = (dSub[a.line] || 0) + delta;
    });

    let totC = 0;
    let totD = 0;
    const creditRows = CREDIT_LINES.map((l) => {
      const val = l.base + (cAdd[l.line] || 0);
      totC += val;
      return { ...l, val, valFmt: fmt(val), delta: cAdd[l.line] || 0 };
    });
    const debitRows = DEBIT_LINES.map((l) => {
      const val = l.base - (dSub[l.line] || 0);
      totD += val;
      return { ...l, val, valFmt: fmt(val), delta: dSub[l.line] ? -dSub[l.line] : 0 };
    });

    const maxC = Math.max(...creditRows.map((r) => r.val), 1);
    const maxD = Math.max(...debitRows.map((r) => r.val), 1);
    creditRows.forEach((r) => (r.barPct = Math.round((r.val / maxC) * 100)));
    debitRows.forEach((r) => (r.barPct = Math.round((r.val / maxD) * 100)));

    const net = totC - totD;
    const mx = Math.max(totC, totD, 1);
    const balC = Math.round((totC / mx) * 100);
    const balD = Math.round((totD / mx) * 100);

    const freed = 60 - Math.max(0, -net);
    const buf = Math.min(38, Math.round(26 + Math.max(0, freed) / 12));

    const waterfall = [
      { label: 'Credits', value: totC, color: '#3aa06a' },
      { label: 'Debits', value: -totD, color: '#cf6258' },
      { label: 'Net', value: net, color: net >= 0 ? '#1f8a5b' : '#bb392f' },
    ];
    const wfScale = Math.max(totC, totD, 1);

    return {
      creditRows,
      debitRows,
      totC,
      totD,
      totCFmt: fmt(totC),
      totDFmt: fmt(totD),
      net,
      netFmt: fmt(net),
      netTag: net >= 0 ? 'Surplus' : 'Shortfall',
      netOk: net >= 0,
      balC,
      balD,
      balCV: Math.round(totC),
      balDV: Math.round(totD),
      optGap: net >= 0 ? '₹0 Cr' : fmt(net),
      optGapOk: net >= 0,
      optBuf: `${buf}%`,
      optFreed: `₹${Math.max(0, Math.round(freed))} Cr`,
      capReady: net >= 0,
      capText: net >= 0 ? '✓ Gap closed — ready to route for CFO approval' : `⚑ Residual gap ${fmt(net)} — arm more actions to close`,
      waterfall,
      wfScale,
    };
  }, [arms, execRate]);

  return { execRate, setExecRate, arms, toggleArm, pulseLine, ...computed };
}

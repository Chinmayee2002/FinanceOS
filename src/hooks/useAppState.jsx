import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { DEFAULT_METRICS, SCENARIOS } from '../constants/scenarios';
import { ACTIONS } from '../constants/actions';

const AppStateContext = createContext(null);

let flashTimer = 0;

export function AppStateProvider({ children }) {
  const [metrics, setMetrics] = useState(DEFAULT_METRICS);
  const [flashKey, setFlashKey] = useState(null);
  const [navFlashKey, setNavFlashKey] = useState(null);
  const [drawerActionId, setDrawerActionId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [approvedActions, setApprovedActions] = useState(new Set());

  const flash = useCallback((key) => {
    setFlashKey(key + ':' + Date.now());
    window.clearTimeout(flashTimer);
  }, []);

  const flashNav = useCallback((key) => {
    setNavFlashKey(key + ':' + Date.now());
  }, []);

  const applyScenario = useCallback(
    (name) => {
      const s = SCENARIOS[name];
      if (!s) return;
      setMetrics((m) => ({
        ...m,
        cash: s.cash,
        buffer: s.buffer,
        interest: s.interest,
        return: s.return,
        goal: s.goal,
        risk: s.risk,
        riskClass: s.riskClass,
        scenario: name === 'Worst' ? 'Worst Case' : name,
      }));
      flash('cash');
      flash('buffer');
      flash('interest');
      flash('return');
      flash('risk');
    },
    [flash]
  );

  // Mirrors the mockup's business-lever recompute formula (Simulator page).
  const recomputeFromLevers = useCallback(
    ({ buffer, coll, delay, debt, invAgg }) => {
      let cash = 465;
      let interest = 42;
      let ret = 7.6;
      let buf = 28;
      let goal = 88;
      if (buffer != null) buf = buffer;
      if (coll != null) {
        cash += (coll - 78) * 0.9;
        goal += (coll - 78) * 0.25;
      }
      if (delay != null) cash += delay * 1.6;
      if (debt != null) {
        interest -= debt * 0.13;
        cash -= debt * 0.35;
      }
      if (invAgg != null) ret += invAgg * 0.02;

      cash = Math.round(cash);
      interest = Math.max(20, Math.round(interest));
      ret = ret.toFixed(1);
      buf = Math.round(buf);
      goal = Math.min(99, Math.round(goal));
      const risk = buf < 22 ? 'High' : buf < 28 ? 'Medium' : 'Low';
      const riskClass = risk === 'High' ? 'high' : risk === 'Low' ? 'low' : 'med';

      setMetrics((m) => ({
        ...m,
        cash: `₹${cash} Cr`,
        buffer: `${buf}%`,
        interest: `₹${interest} Cr`,
        return: `${ret}%`,
        goal: `${goal}%`,
        scenario: 'Custom',
        risk,
        riskClass,
      }));
      flash('cash');
      flash('buffer');
      flash('interest');
      flash('return');
      flash('risk');

      return { cash, interest, ret, buf, goal, risk };
    },
    [flash]
  );

  const openDrawer = useCallback((actionId) => {
    if (!ACTIONS[actionId]) return;
    setDrawerActionId(actionId);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const approveDrawerAction = useCallback(() => {
    setApprovedActions((prev) => {
      const next = new Set(prev);
      if (drawerActionId) next.add(drawerActionId);
      return next;
    });
    window.setTimeout(() => setDrawerOpen(false), 600);
  }, [drawerActionId]);

  const value = useMemo(
    () => ({
      metrics,
      flashKey,
      flash,
      navFlashKey,
      flashNav,
      applyScenario,
      recomputeFromLevers,
      drawerActionId,
      drawerOpen,
      openDrawer,
      closeDrawer,
      approveDrawerAction,
      approvedActions,
    }),
    [
      metrics,
      flashKey,
      flash,
      navFlashKey,
      flashNav,
      applyScenario,
      recomputeFromLevers,
      drawerActionId,
      drawerOpen,
      openDrawer,
      closeDrawer,
      approveDrawerAction,
      approvedActions,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}

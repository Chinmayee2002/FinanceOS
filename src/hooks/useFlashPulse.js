import { useEffect, useRef, useState } from 'react';
import { useAppState } from './useAppState.jsx';

// Re-triggers a brief highlight animation whenever the given metric key flashes,
// mirroring the mockup's `.rb.flash` class toggle.
export function useFlashPulse(key) {
  const { flashKey } = useAppState();
  const [pulsing, setPulsing] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (!flashKey || !flashKey.startsWith(key + ':')) return;
    setPulsing(false);
    // Force reflow-equivalent restart via a microtask before re-enabling.
    const raf = requestAnimationFrame(() => setPulsing(true));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPulsing(false), 900);
    return () => cancelAnimationFrame(raf);
  }, [flashKey, key]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return pulsing;
}

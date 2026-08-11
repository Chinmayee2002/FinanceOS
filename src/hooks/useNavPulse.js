import { useEffect, useRef, useState } from 'react';
import { useAppState } from './useAppState.jsx';

// Mirrors the mockup's ribbon->sidebar "goto" highlight: briefly animate the
// matching nav item's background from accent blue back to transparent.
export function useNavPulse(key) {
  const { navFlashKey } = useAppState();
  const [pulsing, setPulsing] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (!navFlashKey || !navFlashKey.startsWith(key + ':')) return;
    setPulsing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPulsing(false), 700);
    return undefined;
  }, [navFlashKey, key]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return pulsing;
}

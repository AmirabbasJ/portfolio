import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { BootScreen } from '../components/BootScreen';
import { ParallaxBg } from '../components/ParallaxBg';
import './index.css';
import { Terminal } from './Terminal';

type Phase = 'boot' | 'dead' | 'flash' | 'live';

const BOOT_KEY = 'aj-booted';

function shouldBoot() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return false;

  try {
    return sessionStorage.getItem(BOOT_KEY) == null;
  } catch {
    return false;
  }
}

export default function App() {
  const [phase, setPhase] = useState<Phase>(() =>
    shouldBoot() ? 'boot' : 'live'
  );

  const finishBoot = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_KEY, '1');
    } catch {
      // storage unavailable — boot again next time
    }

    setPhase('live');
  }, []);

  const beginShutdown = useCallback(() => {
    setPhase('flash');
    document.documentElement.classList.add('tv-powered-off');
  }, []);

  useEffect(() => {
    if (phase !== 'flash') return;
    const flash = document.querySelector('.tv-flash');

    const finish = (e?: Event) => {
      if (e && e.target !== flash) return;
      setPhase('dead');
    };

    flash?.addEventListener('animationend', finish);
    const fallback = window.setTimeout(() => setPhase('dead'), 800);

    return () => {
      flash?.removeEventListener('animationend', finish);
      window.clearTimeout(fallback);
    };
  }, [phase]);

  if (phase === 'dead') return null;

  return (
    <>
      <div className="crt-overlay" aria-hidden="true" />
      {phase === 'boot' && <BootScreen onDone={finishBoot} />}
      {phase === 'live' && (
        <div className="crt-stage">
          <ParallaxBg />
          <Terminal onShutdown={beginShutdown} />
        </div>
      )}
      {phase === 'flash' &&
        createPortal(
          <div className="tv-flash" aria-hidden="true" />,
          document.body
        )}
    </>
  );
}

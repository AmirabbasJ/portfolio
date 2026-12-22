import { useEffect, useState } from 'react';

const BOOT_LINES = [
  'AJ_BIOS v4.0 — (c) Amirabbas Jalali',
  'CPU: caffeine-powered @ 4+ years ........ OK',
  'MEM: 145K products, 60K SKUs indexed .... OK',
  'Mounting /home /work /about /contact ..... OK',
  'Loading react@19 next typescript ......... OK',
  'Starting ajsh 1.0',
];

const LINE_MS = 170;
const HOLD_MS = 380;

interface BootScreenProps {
  onDone: () => void;
}

export function BootScreen({ onDone }: BootScreenProps) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown < BOOT_LINES.length) {
      const id = window.setTimeout(() => setShown((n) => n + 1), LINE_MS);
      return () => window.clearTimeout(id);
    }

    const id = window.setTimeout(onDone, HOLD_MS);
    return () => window.clearTimeout(id);
  }, [shown, onDone]);

  useEffect(() => {
    const skip = () => onDone();
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);

    return () => {
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, [onDone]);

  const progress = Math.round((shown / BOOT_LINES.length) * 100);

  return (
    <div className="boot" role="status" aria-label="Booting">
      <div className="boot__inner">
        {BOOT_LINES.slice(0, shown).map((line) => {
          const ok = line.endsWith(' OK');
          return (
            <div className="boot__line" key={line}>
              {ok ? (
                <>
                  {line.slice(0, -3)}
                  <span className="tone-accent"> OK</span>
                </>
              ) : (
                line
              )}
            </div>
          );
        })}
        <div className="boot__bar" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="boot__skip">press any key to skip</div>
      </div>
    </div>
  );
}

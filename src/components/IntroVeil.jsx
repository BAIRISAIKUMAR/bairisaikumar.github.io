import { useEffect, useState } from 'react';
import Signature from './Signature';

const IntroVeil = () => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1750;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 320);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className={`veil ${done ? 'veil--done' : ''}`} aria-hidden={done}>
      <div className="veil__sig">
        <Signature slow />
      </div>
      <div className="veil__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <p>Setting up the desk.. {progress}%</p>
    </div>
  );
};

export default IntroVeil;

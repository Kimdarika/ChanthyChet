import { useEffect, useRef, type PointerEvent } from 'react';
import { HERO_PORTRAIT } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function HeroProfileCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ active: false, nx: 0, ny: 0 });

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--float-y', '0px');
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentRx = 0;
    let currentRy = 0;
    let currentMx = 50;
    let currentMy = 35;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsed += dt;

      const idleFloatY = Math.sin(elapsed * 1.45) * 7;
      const idleRx = Math.sin(elapsed * 0.95) * 3.2;
      const idleRy = Math.cos(elapsed * 0.8) * 4.5;

      const targetRx = pointerRef.current.active
        ? -pointerRef.current.ny * 10 + idleRx * 0.25
        : idleRx;
      const targetRy = pointerRef.current.active
        ? pointerRef.current.nx * 12 + idleRy * 0.25
        : idleRy;
      const targetMx = pointerRef.current.active
        ? (pointerRef.current.nx * 0.5 + 0.5) * 100
        : 50 + Math.cos(elapsed * 0.8) * 18;
      const targetMy = pointerRef.current.active
        ? (pointerRef.current.ny * 0.5 + 0.5) * 100
        : 35 + Math.sin(elapsed * 0.95) * 15;

      const factor = 1 - Math.exp(-7.5 * dt);
      currentRx += (targetRx - currentRx) * factor;
      currentRy += (targetRy - currentRy) * factor;
      currentMx += (targetMx - currentMx) * factor;
      currentMy += (targetMy - currentMy) * factor;

      card.style.setProperty('--rx', `${currentRx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${currentRy.toFixed(2)}deg`);
      card.style.setProperty('--float-y', `${idleFloatY.toFixed(2)}px`);
      card.style.setProperty('--mx', `${currentMx.toFixed(1)}%`);
      card.style.setProperty('--my', `${currentMy.toFixed(1)}%`);

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = {
      active: true,
      nx: Math.max(-1, Math.min(1, nx)),
      ny: Math.max(-1, Math.min(1, ny)),
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { active: false, nx: 0, ny: 0 };
  };

  return (
    <div
      className="portrait-3d-stage max-w-md mx-auto lg:max-w-none py-3"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={cardRef}
        className="portrait-3d-card relative rounded-xl p-3 sm:p-4 border border-border-subtle dark:border-white/25 bg-white dark:bg-[#0D1A38] shadow-[0_20px_50px_rgba(16,24,40,0.12)] dark:shadow-[0_24px_60px_rgba(3,7,18,0.65)] transition-colors duration-state-change"
      >
        <div
          aria-hidden="true"
          className="portrait-3d-back absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#2454D6]/18 via-[#60A5FA]/15 to-[#8B5CF6]/15 dark:from-[#2563EB]/45 dark:via-[#60A5FA]/25 dark:to-[#8B5CF6]/40 blur-xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="portrait-3d-ring absolute -inset-6 rounded-full border border-[#2454D6]/25 dark:border-[#60A5FA]/35 pointer-events-none"
        />
        <div className="portrait-3d-photo relative rounded-lg overflow-hidden bg-white border border-slate-200/80 dark:border-white/40 shadow-[0_12px_32px_rgba(16,24,40,0.08)] dark:shadow-[0_18px_40px_rgba(4,9,24,0.45)]">
          <ResilientImage
            src={HERO_PORTRAIT.src}
            alt={HERO_PORTRAIT.alt}
            fallbackTitle="Chanthy Chet"
            aspectClassName="aspect-square"
            className="w-full aspect-square object-cover object-top block"
          />
          <div
            aria-hidden="true"
            className="portrait-3d-sheen absolute inset-0 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}

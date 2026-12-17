import { useEffect, useState } from 'react';

const FULL_NAME = 'Chanthy Chet';

export function HeroHeadline() {
  const [charCount, setCharCount] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return FULL_NAME.length;
    }
    return 0;
  });
  const [phase, setPhase] = useState<'typing' | 'holding' | 'erasing'>('typing');

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCharCount(FULL_NAME.length);
      setPhase('holding');
      return;
    }

    let timeoutId = 0;

    if (phase === 'typing') {
      if (charCount < FULL_NAME.length) {
        const nextChar = FULL_NAME[charCount];
        const delay = charCount === 0 ? 220 : nextChar === ' ' ? 180 : 95;
        timeoutId = window.setTimeout(() => {
          setCharCount((prev) => prev + 1);
        }, delay);
      } else {
        setPhase('holding');
      }
    } else if (phase === 'holding') {
      timeoutId = window.setTimeout(() => {
        setPhase('erasing');
      }, 4200);
    } else if (phase === 'erasing') {
      if (charCount > 0) {
        timeoutId = window.setTimeout(() => {
          setCharCount((prev) => prev - 1);
        }, 48);
      } else {
        timeoutId = window.setTimeout(() => {
          setPhase('typing');
        }, 380);
      }
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, phase]);

  const visibleText = FULL_NAME.slice(0, charCount);
  const progressRatio = charCount / FULL_NAME.length;

  return (
    <div className="flex flex-col gap-2">
      <h1
        aria-label={FULL_NAME}
        className="relative font-display text-display-md md:text-display-lg text-heading dark:text-white text-balance transition-colors duration-state-change"
      >
        <span aria-hidden="true" className="invisible select-none">
          {FULL_NAME}
        </span>
        <span aria-hidden="true" className="hero-written-glow absolute inset-0">
          <span>{visibleText}</span>
          <span
            className={`inline-block align-middle ml-1 w-[3px] md:w-[4px] h-[0.84em] rounded-full bg-gradient-to-b from-[#2454D6] via-[#3B82F6] to-[#60A5FA] dark:from-[#BAE6FD] dark:via-[#60A5FA] dark:to-[#3B82F6] shadow-[0_0_12px_rgba(36,84,214,0.45)] dark:shadow-[0_0_14px_rgba(96,165,250,0.9)] ${
              phase === 'holding' ? 'hero-caret-blink' : ''
            }`}
          />
        </span>
      </h1>
      <div
        aria-hidden="true"
        className={`hero-underline-accent h-[2px] w-36 rounded-full bg-gradient-to-r from-[#2454D6] via-[#60A5FA] dark:from-[#60A5FA] dark:via-[#A78BFA] to-transparent transition-opacity duration-300 ${
          progressRatio > 0.2 ? 'opacity-100' : 'opacity-40'
        }`}
      />
    </div>
  );
}

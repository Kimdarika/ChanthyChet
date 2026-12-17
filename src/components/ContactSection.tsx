import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

const HEADING_TEXT = 'Let’s get in touch';

function ContactWriteHeadline({ active }: { active: boolean }) {
  const [charCount, setCharCount] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return HEADING_TEXT.length;
    }
    return 0;
  });
  const [phase, setPhase] = useState<'typing' | 'holding' | 'erasing'>('typing');

  useEffect(() => {
    if (!active) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCharCount(HEADING_TEXT.length);
      setPhase('holding');
      return;
    }

    let timeoutId = 0;

    if (phase === 'typing') {
      if (charCount < HEADING_TEXT.length) {
        const nextChar = HEADING_TEXT[charCount];
        const delay = charCount === 0 ? 180 : nextChar === ' ' ? 135 : 75;
        timeoutId = window.setTimeout(() => {
          setCharCount((prev) => prev + 1);
        }, delay);
      } else {
        setPhase('holding');
      }
    } else if (phase === 'holding') {
      timeoutId = window.setTimeout(() => {
        setPhase('erasing');
      }, 4500);
    } else if (phase === 'erasing') {
      if (charCount > 0) {
        timeoutId = window.setTimeout(() => {
          setCharCount((prev) => prev - 1);
        }, 42);
      } else {
        timeoutId = window.setTimeout(() => {
          setPhase('typing');
        }, 380);
      }
    }

    return () => window.clearTimeout(timeoutId);
  }, [active, charCount, phase]);

  const visibleText = HEADING_TEXT.slice(0, charCount);
  const progressRatio = charCount / HEADING_TEXT.length;

  return (
    <div className="flex flex-col gap-2">
      <h2
        aria-label={HEADING_TEXT}
        className="relative font-headline text-headline-lg-mobile md:text-headline-lg text-heading dark:text-white text-balance"
      >
        <span aria-hidden="true" className="invisible select-none">
          {HEADING_TEXT}
        </span>
        <span aria-hidden="true" className="hero-written-glow absolute inset-0">
          <span>{visibleText}</span>
          <span
            className={`inline-block align-middle ml-1 w-[3px] h-[0.82em] rounded-full bg-gradient-to-b from-light-primary via-[#3B82F6] to-light-primary-hover dark:from-[#BAE6FD] dark:via-[#60A5FA] dark:to-[#3B82F6] shadow-[0_0_10px_rgba(36,84,214,0.45)] dark:shadow-[0_0_14px_rgba(96,165,250,0.9)] ${
              phase === 'holding' ? 'hero-caret-blink' : ''
            }`}
          />
        </span>
      </h2>
      <div
        aria-hidden="true"
        className={`hero-underline-accent h-[2px] w-32 rounded-full bg-gradient-to-r from-light-primary via-[#60A5FA] to-transparent dark:from-[#60A5FA] dark:via-[#A78BFA] transition-opacity duration-300 ${
          progressRatio > 0.2 ? 'opacity-100' : 'opacity-40'
        }`}
      />
    </div>
  );
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [hasEntered, setHasEntered] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      (!('IntersectionObserver' in window) ||
        (window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches))
    ) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEntered || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden py-section-sm lg:py-section-lg bg-white text-heading border-t border-border-subtle dark:bg-[#050A16] dark:text-white dark:border-[#1E3156] scroll-mt-20 transition-colors duration-state-change"
    >
      <img
        src="/assets/aistudio/image_8623bd9b.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hidden dark:block absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="hidden dark:block absolute inset-0 bg-gradient-to-r from-[#050A16]/88 via-[#050A16]/62 to-[#050A16]/45 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden dark:block absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050A16]/80 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <ContactWriteHeadline active={hasEntered} />

            <p
              className={`font-body text-body-lg text-body-text dark:text-slate-200 max-w-prose text-pretty ${
                hasEntered ? 'hero-reveal hero-delay-2' : 'opacity-0'
              }`}
            >
              I’m open to junior and internship opportunities in quality assurance and web development. If you’d like to discuss a role or one of my projects, I’d be happy to hear from you.
            </p>

            <div
              className={`flex flex-wrap items-center gap-gutter-md pt-2 ${
                hasEntered ? 'hero-reveal hero-delay-3' : 'opacity-0'
              }`}
            >
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-light-primary hover:bg-light-primary-hover dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-label text-label-lg whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#050A16] transition-all duration-state-change"
              >
                <Mail
                  className="w-5 h-5 transition-transform duration-state-change group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Email Me</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-lg bg-page-bg text-heading border border-border-subtle hover:bg-pale-blue hover:border-light-primary/40 dark:bg-white/10 dark:text-white dark:border-white/25 dark:hover:bg-white/20 dark:hover:border-white/40 font-label text-label-lg whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#050A16] transition-all duration-state-change"
              >
                <span>LinkedIn</span>
                <ExternalLink
                  className="w-5 h-5 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div
            className={`lg:col-span-5 bg-white border border-border-subtle shadow-sm hover:border-light-primary/50 dark:bg-[#0B152C]/84 dark:border-[#243B6B] dark:shadow-lg dark:hover:border-[#3B82F6]/60 rounded-xl p-6 flex flex-col gap-2 transition-all duration-card-hover ease-card-hover ${
              hasEntered ? 'skill-card-enter skill-card-delay-1' : 'opacity-0'
            }`}
          >
            {/* Row 1: Email */}
            <div
              className={`group/row flex items-center justify-between gap-3 py-3 px-2 -mx-2 rounded-lg transition-all duration-state-change ease-state-change hover:bg-page-bg dark:hover:bg-[#132245]/75 hover:translate-x-1 ${
                hasEntered ? 'skill-tag-enter skill-tag-delay-0' : 'opacity-0'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-pale-blue border border-light-primary/20 text-light-primary group-hover/row:border-light-primary dark:bg-[#152444] dark:border-[#2B467C] dark:text-[#60A5FA] dark:group-hover/row:border-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-card-hover ease-card-hover group-hover/row:scale-110 group-hover/row:-rotate-3">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-body-text dark:text-slate-400">
                    Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-body text-body-md sm:text-body-lg text-heading group-hover/row:text-light-primary dark:text-white dark:group-hover/row:text-[#93C5FD] transition-colors duration-state-change truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] rounded-sm"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-md text-body-text hover:text-heading hover:bg-pale-blue/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change shrink-0"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-4 h-4 text-light-primary dark:text-[#60A5FA]" aria-hidden="true" />
                    <span className="font-label text-label-sm">Copied</span>
                  </>
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Row 2: Phone */}
            <div
              className={`group/row flex items-center justify-between gap-3 py-3 px-2 -mx-2 rounded-lg border-t border-border-subtle dark:border-[#1E3156] transition-all duration-state-change ease-state-change hover:bg-page-bg dark:hover:bg-[#132245]/75 hover:translate-x-1 ${
                hasEntered ? 'skill-tag-enter skill-tag-delay-1' : 'opacity-0'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-pale-blue border border-light-primary/20 text-light-primary group-hover/row:border-light-primary dark:bg-[#152444] dark:border-[#2B467C] dark:text-[#60A5FA] dark:group-hover/row:border-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-card-hover ease-card-hover group-hover/row:scale-110 group-hover/row:-rotate-3">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-body-text dark:text-slate-400">
                    Phone
                  </span>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-body text-body-md sm:text-body-lg text-heading group-hover/row:text-light-primary dark:text-white dark:group-hover/row:text-[#93C5FD] transition-colors duration-state-change tabular-nums truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] rounded-sm"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-md text-body-text hover:text-heading hover:bg-pale-blue/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change shrink-0"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-4 h-4 text-light-primary dark:text-[#60A5FA]" aria-hidden="true" />
                    <span className="font-label text-label-sm">Copied</span>
                  </>
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Row 3: LinkedIn */}
            <div
              className={`group/row flex items-center justify-between gap-3 py-3 px-2 -mx-2 rounded-lg border-t border-border-subtle dark:border-[#1E3156] transition-all duration-state-change ease-state-change hover:bg-page-bg dark:hover:bg-[#132245]/75 hover:translate-x-1 ${
                hasEntered ? 'skill-tag-enter skill-tag-delay-2' : 'opacity-0'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-pale-blue border border-light-primary/20 text-light-primary group-hover/row:border-light-primary dark:bg-[#152444] dark:border-[#2B467C] dark:text-[#60A5FA] dark:group-hover/row:border-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-card-hover ease-card-hover group-hover/row:scale-110 group-hover/row:-rotate-3">
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-sm text-body-text dark:text-slate-400">
                    LinkedIn
                  </span>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-md text-heading group-hover/row:text-light-primary dark:text-white dark:group-hover/row:text-[#93C5FD] transition-colors duration-state-change truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] rounded-sm"
                  >
                    {CONTACT_INFO.linkedinDisplay}
                  </a>
                </div>
              </div>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn profile"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-body-text hover:text-heading hover:bg-pale-blue/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-all duration-state-change group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

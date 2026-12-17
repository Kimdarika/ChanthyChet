import { useEffect, useRef, useState } from 'react';
import { Check, ClipboardCheck, Globe, Server } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SkillsSpace3DBackground } from './SkillsSpace3DBackground';

type FilterId = 'qa' | 'frontend' | 'backend';

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: 'qa', label: 'Quality Assurance' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Data' },
];

function SkillIcon({ icon }: { icon: SkillCategory['icon'] }) {
  switch (icon) {
    case 'fact_check':
      return <ClipboardCheck className="w-5 h-5" aria-hidden="true" />;
    case 'web':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'dns':
      return <Server className="w-5 h-5" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>('qa');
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
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  const visibleCategories = SKILL_CATEGORIES.filter(
    (cat) => cat.id === activeFilter
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden py-section-sm lg:py-section-lg scroll-mt-20 bg-white text-heading border-b border-border-subtle dark:border-transparent dark:bg-[#060B18] dark:text-white transition-colors duration-state-change"
    >
      {/* Space Image + 3D WebGL Floating Geometry Background (Dark Mode) */}
      <SkillsSpace3DBackground />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
        {/* Editorial Section Header + Interactive Filter Controls */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg ${
            hasEntered ? 'hero-reveal' : 'opacity-0'
          }`}
        >
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-heading dark:text-white text-balance">
              Skills
            </h2>
            <p className="font-body text-body-md text-body-text dark:text-slate-200">
              Core software testing methodology, frontend interfaces, and backend data architecture.
            </p>
          </div>

          {/* Interactive Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter skills by discipline"
            className="flex flex-wrap items-center gap-1 p-1.5 rounded-lg bg-page-bg border border-border-subtle dark:bg-[#0C162E]/90 dark:border-[#243B6B] self-start lg:self-auto transition-colors duration-state-change"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-md font-label text-label-md whitespace-nowrap shrink-0 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] ${
                    isSelected
                      ? 'bg-light-primary dark:bg-[#2563EB] text-white shadow-xs'
                      : 'text-body-text hover:text-heading hover:bg-white dark:text-slate-200 dark:hover:text-white dark:hover:bg-[#152444]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Architectural Skill Panel */}
        <div className="grid grid-cols-1 gap-gutter-lg items-stretch">
          {visibleCategories.map((category, cardIdx) => {
            const isPrimaryQA = category.id === 'qa';
            return (
              <article
                key={category.id}
                className={`group h-full rounded-xl p-6 lg:p-8 border transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:shadow-xl ${
                  isPrimaryQA
                    ? 'bg-white border-light-primary/30 shadow-sm hover:border-light-primary/60 dark:bg-[#0B152C]/88 dark:border-[#3B82F6]/50 dark:shadow-lg dark:hover:border-[#60A5FA]/80'
                    : 'bg-white border-border-subtle shadow-sm hover:border-light-primary/45 dark:bg-[#0B152C]/84 dark:border-[#243B6B]/90 dark:shadow-lg dark:hover:border-[#3B82F6]/65'
                } ${
                  hasEntered
                    ? `skill-card-enter skill-card-delay-${Math.min(cardIdx, 3)}`
                    : 'opacity-0'
                }`}
              >
                {/* Card Header with Editorial Index & Quiet Metadata */}
                <header className="flex items-start justify-between gap-4 pb-5 border-b border-border-subtle dark:border-[#1E3156]">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-card-hover ease-card-hover group-hover:scale-105 group-hover:-rotate-3 ${
                        isPrimaryQA
                          ? 'bg-light-primary dark:bg-[#2563EB] text-white'
                          : 'bg-pale-blue text-on-pale-blue border border-light-primary/15 dark:bg-[#172B56] dark:text-[#93C5FD] dark:border-[#2B467C]'
                      }`}
                    >
                      <SkillIcon icon={category.icon} />
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2.5 text-body-text dark:text-slate-400 font-label text-label-sm tabular-nums">
                        <span>{category.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{category.skills.length} capabilities</span>
                      </div>
                      <h3 className="font-headline text-headline-md text-heading dark:text-white">
                        {category.title}
                      </h3>
                      <p className="font-body text-body-sm text-body-text dark:text-slate-300 pt-0.5">
                        {category.summary}
                      </p>
                    </div>
                  </div>
                </header>

                {/* Hairline-Ruled Capability Matrix */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 pt-2">
                  {category.skills.map((skill, tagIdx) => (
                    <li
                      key={skill}
                      className={`group/item flex items-center justify-between gap-3 py-3 border-b border-border-subtle dark:border-[#1E3156]/90 transition-transform duration-state-change ease-state-change hover:translate-x-1 ${
                        hasEntered
                          ? `skill-tag-enter skill-tag-delay-${Math.min(tagIdx, 6)}`
                          : 'opacity-0'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {isPrimaryQA ? (
                          <Check
                            className="w-4 h-4 text-light-primary dark:text-[#60A5FA] shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-xs bg-light-primary/80 dark:bg-[#60A5FA]/80 shrink-0 transition-transform duration-state-change group-hover/item:scale-125"
                          />
                        )}
                        <span className="font-label text-label-lg text-heading group-hover/item:text-light-primary dark:text-slate-100 dark:group-hover/item:text-[#93C5FD] transition-colors duration-state-change truncate">
                          {skill}
                        </span>
                      </div>

                      <span className="font-label text-label-sm tabular-nums text-slate-400 group-hover/item:text-light-primary dark:text-slate-500 dark:group-hover/item:text-[#60A5FA] transition-colors duration-state-change shrink-0">
                        {String(tagIdx + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

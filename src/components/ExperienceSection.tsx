import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-section-sm lg:py-section-lg scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-heading dark:text-[#F8FAFC]">
          Experience
        </h2>

        <div className="flex flex-col gap-6">
          {EXPERIENCE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface dark:bg-[#101C35] border border-border-subtle dark:border-[#1E3156] rounded-xl p-card-pad lg:p-card-pad-lg shadow-sm flex flex-col gap-gutter-lg transition-colors duration-state-change"
            >
              <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-sm border-b border-border-subtle dark:border-[#1E3156] pb-gutter-md">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-heading dark:text-[#F8FAFC]">
                    {item.role}
                  </h3>
                  <p className="font-title text-title-lg text-light-primary dark:text-[#60A5FA]">
                    {item.company}
                  </p>
                </div>
                <p className="font-label text-label-lg text-body-text dark:text-[#CBD5E1] md:text-right shrink-0">
                  {item.period}
                </p>
              </header>

              <ul className="flex flex-col gap-gutter-sm list-disc pl-5 text-body-text dark:text-[#CBD5E1] font-body text-body-md">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

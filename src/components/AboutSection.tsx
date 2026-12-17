import { GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-section-sm lg:py-section-lg bg-light-surface dark:bg-[#101C35] border-y border-border-subtle dark:border-[#1E3156] scroll-mt-20 transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-heading dark:text-[#F8FAFC]">
              About Me
            </h2>
            <p className="font-body text-body-md text-body-text dark:text-[#CBD5E1] max-w-prose text-pretty">
              I’m interested in how software quality and web development work together. At SoftCreative, I tested delivery, school management, point-of-sale, and loan applications. That experience taught me how to check real user workflows and communicate issues clearly to developers.
            </p>
            <p className="font-body text-body-md text-body-text dark:text-[#CBD5E1] max-w-prose text-pretty">
              I’m continuing to improve my test case writing, bug reporting, and frontend development skills. I’m open to junior roles and internships in quality assurance or web development.
            </p>
          </div>

          <div className="lg:col-span-5">
            <aside className="bg-page-bg dark:bg-[#152444] border border-border-subtle dark:border-[#243B6B] rounded-lg p-card-pad lg:p-card-pad-lg flex flex-col gap-gutter-lg transition-colors duration-state-change">
              <header className="flex items-center gap-gutter-md">
                <div className="w-11 h-11 rounded-md bg-pale-blue dark:bg-[#1B315E] text-on-pale-blue dark:text-[#93C5FD] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-sm text-heading dark:text-[#F8FAFC]">
                  Education
                </h3>
              </header>

              <div className="flex flex-col gap-gutter-md">
                {EDUCATION_ITEMS.map((item, idx) => {
                  const isLast = idx === EDUCATION_ITEMS.length - 1;
                  return (
                    <div
                      key={item.institution}
                      className={`flex flex-col gap-1 ${
                        isLast
                          ? ''
                          : 'pb-gutter-md border-b border-border-subtle dark:border-[#243B6B]'
                      }`}
                    >
                      <p className="font-headline text-label-lg text-heading dark:text-[#F8FAFC]">
                        {item.institution}
                      </p>
                      <p className="font-body text-body-sm text-body-text dark:text-[#CBD5E1]">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

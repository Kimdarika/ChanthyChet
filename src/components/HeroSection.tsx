import { ArrowDown, Download, MapPin } from 'lucide-react';
import { CV_URL } from '../data/portfolioData';
import { HeroHeadline } from './HeroHeadline';
import { HeroProfileCard } from './HeroProfileCard';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden py-section-sm lg:py-section-lg scroll-mt-20 bg-white dark:bg-[#0A152E] text-heading dark:text-white transition-colors duration-state-change"
    >
      <img
        src="/assets/aistudio/image_639900f6.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hidden dark:block absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="hidden dark:block absolute inset-0 bg-gradient-to-r from-[#09152E]/80 via-[#0B1938]/52 to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg order-1">
            <div className="flex flex-col gap-gutter-sm">
              <p className="hero-reveal hero-delay-1 font-body text-body-lg text-body-text dark:text-slate-200">
                Hi, I’m
              </p>
              <HeroHeadline />
              <p className="hero-reveal hero-delay-3 font-title text-title-lg text-light-primary dark:text-[#60A5FA]">
                Quality Assurance &amp; Web Development
              </p>
            </div>

            <p className="hero-reveal hero-delay-4 font-body text-body-lg text-body-text dark:text-slate-200 max-w-prose text-pretty">
              I’m a Year 2 Web Programming student at Passerelles Numériques Cambodia. During my QA internship at SoftCreative, I tested web applications, checked user workflows, and reported bugs. I also build responsive web applications.
            </p>

            <div className="hero-reveal hero-delay-5 flex flex-wrap items-center gap-gutter-md pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[16px] bg-light-primary dark:bg-[#2563EB] text-white font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-hover dark:hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0A152E] transition-all duration-state-change ease-state-change"
              >
                <span>View Projects</span>
                <ArrowDown
                  className="w-5 h-5 transition-transform duration-state-change group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CV_URL}
                download="Chanthy_Chet_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[16px] bg-page-bg dark:bg-[#112247]/90 text-heading dark:text-white border border-border-subtle dark:border-white/25 font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-pale-blue dark:hover:bg-[#193061] hover:text-light-primary dark:hover:text-white hover:border-light-primary/50 dark:hover:border-white/40 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0A152E] transition-all duration-state-change ease-state-change"
              >
                <Download
                  className="w-5 h-5 transition-transform duration-state-change group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Download CV</span>
              </a>
            </div>

            <div className="hero-reveal hero-delay-6 flex items-center gap-2 text-body-text dark:text-slate-200 pt-1">
              <MapPin
                className="hero-pin-float w-5 h-5 text-light-primary dark:text-[#60A5FA] shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-body-sm text-body-text dark:text-slate-200">
                Phnom Penh, Cambodia
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 order-2">
            <HeroProfileCard />
          </div>
        </div>
      </div>
    </section>
  );
}

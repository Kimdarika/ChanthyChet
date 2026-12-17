import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../App';
import { CV_URL, NAV_ITEMS, type NavSectionId } from '../data/portfolioData';

interface HeaderProps {
  activeSection: NavSectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ activeSection, theme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-light-surface dark:bg-[#0F1B33] border-b border-border-subtle dark:border-[#1E3156] transition-colors duration-state-change">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="font-display text-headline-sm text-heading dark:text-[#F8FAFC] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] rounded-sm px-1 py-1"
        >
          Chanthy Chet
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center min-h-[44px] px-1 font-label text-label-lg border-b-2 whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] rounded-sm ${
                  isActive
                    ? 'text-heading dark:text-[#F8FAFC] border-light-primary dark:border-[#60A5FA]'
                    : 'text-body-text dark:text-[#CBD5E1] border-transparent hover:text-heading dark:hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark blue mode'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark blue mode'}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-[16px] bg-page-bg dark:bg-[#152444] text-heading dark:text-[#F8FAFC] border border-border-subtle dark:border-[#243B6B] font-label text-label-md whitespace-nowrap shrink-0 hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:border-light-primary dark:hover:border-[#60A5FA] hover:text-light-primary dark:hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F1B33] transition-colors duration-state-change"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href={CV_URL}
            download="Chanthy_Chet_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[16px] bg-light-primary dark:bg-[#3B82F6] text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-hover dark:hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F1B33] transition-colors duration-state-change"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface dark:bg-[#152444] text-heading dark:text-[#F8FAFC] border border-border-subtle dark:border-[#243B6B] hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:text-light-primary dark:hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F1B33] transition-colors duration-state-change ease-state-change"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-light-surface dark:bg-[#0F1B33] border-t border-border-subtle dark:border-[#1E3156]"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1200px] mx-auto px-5 sm:px-6 py-gutter-md flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center min-h-[44px] px-3 rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'text-heading dark:text-[#F8FAFC] bg-pale-blue/60 dark:bg-[#1B315E]'
                      : 'text-body-text dark:text-[#CBD5E1] hover:bg-pale-blue dark:hover:bg-[#152444] hover:text-light-primary dark:hover:text-[#93C5FD]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-border-subtle dark:border-[#1E3156]">
              <a
                href={CV_URL}
                download="Chanthy_Chet_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[16px] bg-light-primary dark:bg-[#3B82F6] text-light-on-primary font-label text-label-lg hover:bg-light-primary-hover dark:hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

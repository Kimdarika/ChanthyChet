import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white text-body-text border-t border-border-subtle dark:bg-[#050A16] dark:text-slate-300 dark:border-[#1E3156] transition-colors duration-state-change">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <p className="font-headline text-label-lg text-heading dark:text-white">
            Chanthy Chet
          </p>
          <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-600">
            ·
          </span>
          <p className="font-body text-body-sm text-body-text dark:text-slate-300">
            © 2026 All rights reserved
          </p>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-page-bg border border-border-subtle font-label text-label-md text-heading whitespace-nowrap shrink-0 hover:bg-pale-blue hover:border-light-primary/40 hover:text-light-primary dark:bg-[#0B152C] dark:border-[#243B6B] dark:text-white dark:hover:bg-[#152444] dark:hover:border-[#60A5FA] dark:hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
        >
          <span>Back to top</span>
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

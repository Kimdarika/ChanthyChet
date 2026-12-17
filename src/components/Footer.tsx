import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#050A16] text-slate-300 border-t border-[#1E3156]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <p className="font-headline text-label-lg text-white">
            Chanthy Chet
          </p>
          <span aria-hidden="true" className="hidden sm:inline text-slate-600">
            ·
          </span>
          <p className="font-body text-body-sm text-slate-300">
            © 2026 All rights reserved
          </p>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#0B152C] border border-[#243B6B] font-label text-label-md text-white whitespace-nowrap shrink-0 hover:bg-[#152444] hover:border-[#60A5FA] hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
        >
          <span>Back to top</span>
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-contact-bg dark:bg-[#081020] text-contact-muted border-t border-heading dark:border-[#1E3156] transition-colors duration-state-change">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-body text-body-sm text-contact-muted">
          © 2026 Chanthy Chet
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 font-label text-label-md text-on-contact-bg whitespace-nowrap shrink-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg rounded-sm"
        >
          <span>Back to top</span>
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

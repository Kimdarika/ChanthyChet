import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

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
      id="contact"
      className="py-section-sm lg:py-section-lg bg-contact-bg dark:bg-[#081020] text-on-contact-bg border-t border-transparent dark:border-[#1E3156] scroll-mt-20 transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-contact-bg">
              Let’s get in touch
            </h2>
            <p className="font-body text-body-lg text-contact-muted max-w-prose text-pretty">
              I’m open to junior and internship opportunities in quality assurance and web development. If you’d like to discuss a role or one of my projects, I’d be happy to hear from you.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded bg-light-primary dark:bg-[#3B82F6] text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-hover dark:hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg focus-visible:ring-offset-2 focus-visible:ring-offset-contact-bg transition-colors duration-state-change"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded bg-light-surface dark:bg-[#152444] text-heading dark:text-[#F8FAFC] border border-transparent dark:border-[#243B6B] font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-pale-blue dark:hover:bg-[#1B315E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg focus-visible:ring-offset-2 focus-visible:ring-offset-contact-bg transition-colors duration-state-change"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md pt-2 lg:pt-0">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-contact-muted uppercase tracking-wider">
                Email
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center min-h-[44px] font-body text-body-lg text-on-contact-bg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg rounded-sm"
                >
                  {CONTACT_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded text-contact-muted hover:text-on-contact-bg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg transition-colors duration-state-change"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span className="font-label text-label-sm">Copied</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-contact-muted uppercase tracking-wider">
                Phone
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center min-h-[44px] font-body text-body-lg text-on-contact-bg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg rounded-sm"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded text-contact-muted hover:text-on-contact-bg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg transition-colors duration-state-change"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span className="font-label text-label-sm">Copied</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-contact-muted uppercase tracking-wider">
                LinkedIn
              </span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] font-body text-body-md text-on-contact-bg hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-contact-bg rounded-sm"
              >
                {CONTACT_INFO.linkedinDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

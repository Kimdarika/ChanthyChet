import type { ReactNode } from 'react';

interface ToolShowcaseItem {
  id: string;
  name: string;
  category: string;
  renderIcon: () => ReactNode;
}

const TOOL_SHOWCASE_ITEMS: ToolShowcaseItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'UI & Prototyping',
    renderIcon: () => (
      <svg viewBox="0 0 38 57" className="w-6 h-7" aria-hidden="true">
        <path
          d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z"
          fill="#1ABCFE"
        />
        <path
          d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z"
          fill="#0ACF83"
        />
        <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
        <path
          d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
          fill="#F24E1E"
        />
        <path
          d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
          fill="#A259FF"
        />
      </svg>
    ),
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Visual Design',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="w-7 h-7" aria-hidden="true">
        <defs>
          <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="19" fill="url(#canvaGrad)" />
        <path
          d="M26.6 24.4c-1.3 2.1-3.5 3.4-6.1 3.4-4.1 0-7.1-3.1-7.1-7.6 0-4.8 3.2-8.2 7.6-8.2 2.4 0 4.5 1 5.6 2.7.4.6.2 1.4-.4 1.8-.6.4-1.4.2-1.8-.4-.7-1-1.9-1.6-3.4-1.6-2.8 0-4.9 2.3-4.9 5.7 0 3.1 1.9 5.1 4.5 5.1 1.6 0 3-.8 3.8-2.1.4-.6 1.2-.8 1.8-.4.6.4.8 1.1.4 1.6Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'Code Editor',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
        <path
          d="M23.1 2.2 29 5v22l-5.9 2.8L9.6 17.5l-5.4 4.1-2.1-1 4.6-4.6L2.1 11.4l2.1-1 5.4 4.1L23.1 2.2Z"
          fill="#007ACC"
        />
        <path d="M23.1 2.2v27.6L29 27V5l-5.9-2.8Z" fill="#1F9CF0" />
        <path d="m14.8 16 8.3-6.4v12.8L14.8 16Z" fill="#0B5394" />
      </svg>
    ),
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Version Control',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
        <path
          d="M30.1 14.6 17.4 1.9a2 2 0 0 0-2.8 0l-2.6 2.6 3.3 3.3a2.4 2.4 0 0 1 3 3l3.2 3.2a2.4 2.4 0 1 1-1.4 1.4l-3-3v7.9a2.4 2.4 0 1 1-2-.1v-8a2.4 2.4 0 0 1-1.3-3.1l-3.3-3.3L1.9 14.6a2 2 0 0 0 0 2.8l12.7 12.7a2 2 0 0 0 2.8 0l12.7-12.7a2 2 0 0 0 0-2.8Z"
          fill="#F05032"
        />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Code Hosting',
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-7 h-7 text-heading dark:text-[#F8FAFC]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.287-.6-1.175-1.025-1.412-.35-.188-.85-.65-.013-.663.788-.012 1.35.725 1.538 1.025.9 1.512 2.337 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.687-.1-.25-.45-1.275.1-2.65 0 0 .837-.263 2.75 1.025A9.28 9.28 0 0 1 12 6.838c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.025 2.75-1.025.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10Z"
        />
      </svg>
    ),
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    category: 'Markup & Styling',
    renderIcon: () => (
      <svg viewBox="0 0 40 36" className="w-8 h-7" aria-hidden="true">
        <path d="M2 2h18l-1.6 18.6L11 22.8l-7.4-2.2L2 2Z" fill="#E34F26" />
        <path d="M11 4.2v16.5l5.6-1.6L17.8 4.2H11Z" fill="#EF652A" />
        <path
          d="M5.7 7.8h10.6l-.3 2.6H8.3l.2 2.4h7.3l-.6 6.4L11 20.4l-4.2-1.2-.3-3.2h2.5l.1 1.4 1.9.5 1.9-.5.2-2.2H6.3L5.7 7.8Z"
          fill="#FFFFFF"
        />
        <path d="M19 11h19l-1.7 19.4L28.5 33l-7.8-2.6L19 11Z" fill="#1572B6" />
        <path d="M28.5 13.4v17.2l6-1.8 1.3-15.4h-7.3Z" fill="#33A9DC" />
        <path
          d="M23 17h11l-.3 2.7h-4.7l4.5 1.8-.5 5.8-4.5 1.3-4.5-1.3-.3-3.1h2.6l.2 1.3 2 .5 2-.5.2-2.2h-7l-.2-2.5 5-.2H23V17Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Interactive Logic',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="4" fill="#F7DF1E" />
        <path
          d="M17.8 23.6c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.7.5 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.3-1.8 3.5-4.2 3.5-2.3 0-3.9-1.1-4.6-2.6l2.1-1.2Zm-8.4.2c.4.7.8 1.3 1.7 1.3.9 0 1.4-.3 1.4-1.7v-9h2.6v9.1c0 2.7-1.6 4-4 4-2.1 0-3.4-1.1-4-2.4l2.3-1.3Z"
          fill="#101828"
        />
      </svg>
    ),
  },
];

function ToolCard({ item }: { item: ToolShowcaseItem }) {
  return (
    <div className="group flex items-center gap-3.5 px-4 py-3 rounded-lg bg-light-surface dark:bg-[#101C35] border border-border-subtle dark:border-[#1E3156] shadow-sm shrink-0 transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:shadow-md hover:border-light-primary/50 dark:hover:border-[#60A5FA]/60">
      <div className="w-11 h-11 rounded-md bg-page-bg dark:bg-[#152444] border border-border-subtle dark:border-[#243B6B] flex items-center justify-center shrink-0 transition-transform duration-card-hover ease-card-hover group-hover:scale-110">
        {item.renderIcon()}
      </div>
      <div className="flex flex-col pr-1">
        <span className="font-headline text-label-lg text-heading dark:text-[#F8FAFC] whitespace-nowrap">
          {item.name}
        </span>
        <span className="font-body text-label-sm text-body-text dark:text-[#94A3B8] whitespace-nowrap">
          {item.category}
        </span>
      </div>
    </div>
  );
}

export function ToolsMarquee() {
  return (
    <section
      aria-label="Tools and frontend technologies"
      className="bg-page-bg dark:bg-[#0B1324] py-6 transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="tools-marquee-viewport overflow-hidden py-2">
          <div className="tools-marquee-track">
            <div className="flex gap-4 pr-4 shrink-0">
              {TOOL_SHOWCASE_ITEMS.map((item) => (
                <ToolCard key={`primary-${item.id}`} item={item} />
              ))}
            </div>
            <div aria-hidden="true" className="flex gap-4 pr-4 shrink-0">
              {TOOL_SHOWCASE_ITEMS.map((item) => (
                <ToolCard key={`duplicate-${item.id}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

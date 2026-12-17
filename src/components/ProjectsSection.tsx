import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ClipboardCheck,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  Maximize2,
  ServerCog,
} from 'lucide-react';
import {
  COMPACT_PROJECTS,
  FEATURED_PROJECT,
  SECONDARY_PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectLightbox } from './ProjectLightbox';
import { QaSheetPreview } from './QaSheetPreview';
import { ResilientImage } from './ResilientImage';

type ProjectFilterId = 'all' | 'fullstack' | 'qa' | 'frontend';

interface ProjectMeta {
  index: string;
  discipline: string;
  filters: ProjectFilterId[];
}

const PROJECT_META: Record<string, ProjectMeta> = {
  'prey-lang-coffee-pos': {
    index: '01',
    discipline: 'Full-Stack & QA',
    filters: ['all', 'fullstack', 'qa'],
  },
  slms: {
    index: '02',
    discipline: 'Team Full-Stack',
    filters: ['all', 'fullstack'],
  },
  'qa-testing-practice': {
    index: '03',
    discipline: 'Quality Assurance',
    filters: ['all', 'qa'],
  },
  'product-management': {
    index: '04',
    discipline: 'CRUD Architecture',
    filters: ['all', 'fullstack'],
  },
  'restaurant-management': {
    index: '05',
    discipline: 'Backend & Database',
    filters: ['all', 'fullstack'],
  },
  'task-management': {
    index: '06',
    discipline: 'Interactive UI',
    filters: ['all', 'frontend'],
  },
};

const FILTER_TABS: { id: ProjectFilterId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'qa', label: 'QA & Testing' },
  { id: 'frontend', label: 'Frontend' },
];

const ALL_PROJECTS: ProjectItem[] = [
  FEATURED_PROJECT,
  ...SECONDARY_PROJECTS,
  ...COMPACT_PROJECTS,
];

const PROJECTS_WITH_IMAGES = ALL_PROJECTS.filter((p) =>
  Boolean(p.image || p.sheetAssetUrl)
);

function ProjectMetaRow({
  index,
  discipline,
  accent = false,
}: {
  index: string;
  discipline: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 font-label text-label-sm tabular-nums">
      <span
        className={
          accent
            ? 'text-light-primary dark:text-[#60A5FA] font-semibold'
            : 'text-body-text dark:text-[#94A3B8] font-semibold'
        }
      >
        {index}
      </span>
      <span aria-hidden="true" className="text-border-subtle dark:text-[#334E85]">
        /
      </span>
      <span className="text-body-text dark:text-[#94A3B8]">{discipline}</span>
    </div>
  );
}

function UnboxedTechStack({
  tags,
  highlight = false,
  alignRightOnDesktop = false,
  withDivider = true,
}: {
  tags: string[];
  highlight?: boolean;
  alignRightOnDesktop?: boolean;
  withDivider?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-label text-label-md ${
        withDivider
          ? 'pt-3 border-t border-border-subtle/80 dark:border-[#1E3156]'
          : ''
      } ${alignRightOnDesktop ? 'lg:justify-end' : ''}`}
    >
      {tags.map((tag, idx) => (
        <span key={tag} className="inline-flex items-center gap-2.5">
          <span
            className={
              highlight
                ? 'text-on-pale-blue dark:text-[#93C5FD]'
                : 'text-heading dark:text-[#E2E8F0]'
            }
          >
            {tag}
          </span>
          {idx < tags.length - 1 && (
            <span
              aria-hidden="true"
              className="text-body-text/45 dark:text-[#64748B]"
            >
              ·
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

function CompactProjectIcon({ id }: { id: string }) {
  switch (id) {
    case 'product-management':
      return <Database className="w-5 h-5" aria-hidden="true" />;
    case 'restaurant-management':
      return <ServerCog className="w-5 h-5" aria-hidden="true" />;
    case 'task-management':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    default:
      return <ClipboardCheck className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');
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

  const filteredProjects = ALL_PROJECTS.filter((project) => {
    const meta = PROJECT_META[project.id];
    return meta ? meta.filters.includes(activeFilter) : activeFilter === 'all';
  });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-section-sm lg:py-section-lg bg-light-surface dark:bg-[#101C35] border-y border-border-subtle dark:border-[#1E3156] scroll-mt-20 transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-gutter-xl">
        {/* Editorial Header + Interactive Discipline Filter Tabs */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg ${
            hasEntered ? 'hero-reveal' : 'opacity-0'
          }`}
        >
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-heading dark:text-[#F8FAFC] text-balance">
              Selected Projects
            </h2>
            <p className="font-body text-body-md text-body-text dark:text-[#CBD5E1]">
              Full-stack web applications, collaborative dashboards, and manual quality assurance documentation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1.5 rounded-lg bg-page-bg dark:bg-[#0B1324] border border-border-subtle dark:border-[#243B6B] self-start lg:self-auto"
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
                      ? 'bg-light-primary dark:bg-[#3B82F6] text-white shadow-xs'
                      : 'text-body-text dark:text-[#CBD5E1] hover:text-heading dark:hover:text-white hover:bg-light-surface dark:hover:bg-[#152444]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* One Project Per Row Stack */}
        <div className="flex flex-col gap-gutter-lg">
          {filteredProjects.map((project, idx) => {
            const meta = PROJECT_META[project.id];
            const isPrimary = project.id === FEATURED_PROJECT.id;

            if (project.image || project.sheetAssetUrl) {
              return (
                <article
                  key={project.id}
                  className={`group bg-page-bg dark:bg-[#152444] border border-border-subtle dark:border-[#243B6B] rounded-xl p-5 sm:p-6 lg:p-7 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-stretch transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-light-primary/50 dark:hover:border-[#3B82F6]/60 hover:shadow-md ${
                    hasEntered
                      ? `project-card-enter project-card-delay-${Math.min(idx, 5)}`
                      : 'opacity-0'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title} preview`}
                    className="relative lg:col-span-6 rounded-lg overflow-hidden border border-border-subtle dark:border-[#243B6B] bg-light-surface dark:bg-[#0F1B33] text-left group/media focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#152444]"
                  >
                    {project.image ? (
                      <ResilientImage
                        src={project.image.src}
                        alt={project.image.alt}
                        fallbackTitle={project.title}
                        aspectClassName="aspect-video lg:h-full"
                        className="w-full h-full aspect-video object-cover block transition-transform duration-500 ease-card-hover group-hover/media:scale-[1.03]"
                      />
                    ) : project.sheetAssetUrl ? (
                      <div className="w-full h-full transition-transform duration-500 ease-card-hover group-hover/media:scale-[1.02]">
                        <QaSheetPreview assetUrl={project.sheetAssetUrl} compact />
                      </div>
                    ) : null}
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/20 to-transparent opacity-0 group-hover/media:opacity-100 group-focus-visible/media:opacity-100 transition-opacity duration-200 flex items-end justify-end p-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/95 dark:bg-[#0F1B33]/95 text-heading dark:text-white font-label text-label-sm shadow-sm">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect Preview</span>
                      </span>
                    </span>
                  </button>

                  <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1">
                    <div className="flex flex-col gap-3">
                      <ProjectMetaRow
                        index={meta.index}
                        discipline={meta.discipline}
                        accent={isPrimary}
                      />
                      <h3 className="font-headline text-headline-md md:text-[28px] md:leading-[34px] text-heading dark:text-[#F8FAFC] text-balance">
                        {project.title}
                      </h3>
                      <p className="font-body text-body-md text-body-text dark:text-[#CBD5E1] text-pretty">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-5">
                      <UnboxedTechStack
                        tags={project.tags}
                        highlight={project.tagStyle === 'pale-blue'}
                      />

                      <footer className="flex flex-wrap items-center gap-2.5">
                        {project.links && project.links.length > 0 ? (
                          <>
                            {project.links.map((link) =>
                              link.variant === 'primary' ? (
                                <a
                                  key={link.url}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-light-primary dark:bg-[#3B82F6] text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-hover dark:hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#152444] transition-colors duration-state-change"
                                >
                                  <span>{link.label}</span>
                                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                                </a>
                              ) : (
                                <a
                                  key={link.url}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg bg-light-surface dark:bg-[#0F1B33] text-light-primary dark:text-[#93C5FD] border border-border-subtle dark:border-[#2B467C] font-label text-label-md whitespace-nowrap shrink-0 hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:border-light-primary dark:hover:border-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
                                >
                                  <GitBranch className="w-4 h-4" aria-hidden="true" />
                                  <span>{link.label}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              )
                            )}

                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg bg-light-surface dark:bg-[#0F1B33] text-heading dark:text-[#E2E8F0] border border-border-subtle dark:border-[#2B467C] font-label text-label-md whitespace-nowrap shrink-0 hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:text-light-primary dark:hover:text-[#93C5FD] hover:border-light-primary/50 dark:hover:border-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
                            >
                              <Maximize2 className="w-4 h-4" aria-hidden="true" />
                              <span>Inspect UI</span>
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg bg-light-surface dark:bg-[#0F1B33] text-light-primary dark:text-[#93C5FD] border border-border-subtle dark:border-[#2B467C] font-label text-label-md whitespace-nowrap shrink-0 hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:border-light-primary dark:hover:border-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
                          >
                            <Maximize2 className="w-4 h-4" aria-hidden="true" />
                            <span>Inspect Documentation</span>
                          </button>
                        )}
                      </footer>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                className={`group bg-page-bg dark:bg-[#152444] border border-border-subtle dark:border-[#243B6B] rounded-xl p-5 sm:p-6 lg:px-7 lg:py-6 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-light-primary/50 dark:hover:border-[#3B82F6]/60 hover:shadow-md ${
                  hasEntered
                    ? `project-card-enter project-card-delay-${Math.min(idx, 5)}`
                    : 'opacity-0'
                }`}
              >
                <div className="flex items-start gap-4 max-w-2xl">
                  <div className="w-11 h-11 rounded-lg bg-light-surface dark:bg-[#0F1B33] border border-border-subtle dark:border-[#2B467C] text-light-primary dark:text-[#93C5FD] flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-card-hover ease-card-hover group-hover:scale-105 group-hover:-rotate-3">
                    <CompactProjectIcon id={project.id} />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <ProjectMetaRow
                      index={meta.index}
                      discipline={meta.discipline}
                    />
                    <h3 className="font-headline text-headline-sm md:text-[22px] md:leading-[28px] text-heading dark:text-[#F8FAFC] text-balance">
                      {project.title}
                    </h3>
                    <p className="font-body text-body-md text-body-text dark:text-[#CBD5E1] text-pretty">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col lg:items-end gap-3.5 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-border-subtle/80 dark:border-[#1E3156]">
                  <UnboxedTechStack
                    tags={project.tags}
                    alignRightOnDesktop
                    withDivider={false}
                  />

                  {project.links && project.links.length > 0 && (
                    <footer className="flex flex-wrap items-center lg:justify-end gap-2">
                      {project.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-light-surface dark:bg-[#0F1B33] text-light-primary dark:text-[#93C5FD] border border-border-subtle dark:border-[#2B467C] font-label text-label-md whitespace-nowrap shrink-0 hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:border-light-primary dark:hover:border-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
                        >
                          <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </footer>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectLightbox
        project={selectedProject}
        projectsWithImages={PROJECTS_WITH_IMAGES}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

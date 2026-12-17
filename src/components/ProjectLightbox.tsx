import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { QaSheetPreview } from './QaSheetPreview';
import { ResilientImage } from './ResilientImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  projectsWithImages?: ProjectItem[];
  onSelectProject?: (project: ProjectItem) => void;
  onClose: () => void;
}

export function ProjectLightbox({
  project,
  projectsWithImages = [],
  onSelectProject,
  onClose,
}: ProjectLightboxProps) {
  const currentIndex = project
    ? projectsWithImages.findIndex((item) => item.id === project.id)
    : -1;
  const canNavigate =
    projectsWithImages.length > 1 && currentIndex !== -1 && Boolean(onSelectProject);

  const handlePrev = () => {
    if (!canNavigate || !onSelectProject) return;
    const prevIdx =
      (currentIndex - 1 + projectsWithImages.length) % projectsWithImages.length;
    onSelectProject(projectsWithImages[prevIdx]);
  };

  const handleNext = () => {
    if (!canNavigate || !onSelectProject) return;
    const nextIdx = (currentIndex + 1) % projectsWithImages.length;
    onSelectProject(projectsWithImages[nextIdx]);
  };

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && canNavigate && onSelectProject) {
        const prevIdx =
          (currentIndex - 1 + projectsWithImages.length) % projectsWithImages.length;
        onSelectProject(projectsWithImages[prevIdx]);
      } else if (event.key === 'ArrowRight' && canNavigate && onSelectProject) {
        const nextIdx = (currentIndex + 1) % projectsWithImages.length;
        onSelectProject(projectsWithImages[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, canNavigate, currentIndex, projectsWithImages, onSelectProject, onClose]);

  if (!project || (!project.image && !project.sheetAssetUrl)) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-heading/80 dark:bg-[#050A14]/88 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-light-surface dark:bg-[#101C35] border border-border-subtle dark:border-[#243B6B] rounded-xl shadow-xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-border-subtle dark:border-[#1E3156]">
          <div className="flex flex-col gap-0.5 min-w-0">
            <h3
              id="lightbox-title"
              className="font-headline text-headline-sm text-heading dark:text-[#F8FAFC] truncate"
            >
              {project.title}
            </h3>
            <p className="font-label text-label-sm text-body-text dark:text-[#94A3B8] truncate">
              {project.tags.join(' · ')}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {canNavigate && (
              <div className="flex items-center gap-1 mr-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-page-bg dark:bg-[#152444] text-heading dark:text-[#F8FAFC] border border-border-subtle dark:border-[#243B6B] hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:text-light-primary dark:hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-label text-label-sm tabular-nums text-body-text dark:text-[#94A3B8] px-1.5">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(projectsWithImages.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-page-bg dark:bg-[#152444] text-heading dark:text-[#F8FAFC] border border-border-subtle dark:border-[#243B6B] hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:text-light-primary dark:hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-page-bg dark:bg-[#152444] text-heading dark:text-[#F8FAFC] border border-border-subtle dark:border-[#243B6B] hover:bg-pale-blue dark:hover:bg-[#1B315E] hover:text-light-primary dark:hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-page-bg dark:bg-[#0B1324] p-4 sm:p-6">
          <div className="rounded-lg overflow-hidden border border-border-subtle dark:border-[#243B6B] bg-light-surface dark:bg-[#0F1B33]">
            {project.image ? (
              <ResilientImage
                src={project.image.src}
                alt={project.image.alt}
                fallbackTitle={project.title}
                aspectClassName="aspect-video"
                className="w-full aspect-video object-cover block"
              />
            ) : project.sheetAssetUrl ? (
              <QaSheetPreview assetUrl={project.sheetAssetUrl} />
            ) : null}
          </div>
        </div>

        <div className="px-5 py-4 border-t border-border-subtle dark:border-[#1E3156] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-body text-body-sm text-body-text dark:text-[#CBD5E1] max-w-2xl">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {project.sheetAssetUrl && (
              <a
                href={project.sheetAssetUrl}
                download="QA_Testing_Verification_Sheet.csv"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-light-primary dark:bg-[#3B82F6] text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0 hover:bg-light-primary-hover dark:hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CSV</span>
              </a>
            )}

            {project.links &&
              project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-light-primary dark:bg-[#3B82F6] text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0 hover:bg-light-primary-hover dark:hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-[#60A5FA] transition-colors duration-state-change"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

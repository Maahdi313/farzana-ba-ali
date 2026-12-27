import { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Check,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { Language, ProjectItem } from '../data/projects';
import { SiteContent } from '../data/content';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  labels: SiteContent['projectsSection']['modal'];
  comingSoonBadge: string;
  onClose: () => void;
}

export function ProjectModal({
  project,
  lang,
  labels,
  comingSoonBadge,
  onClose,
}: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasImages = project.images.length > 0;
  const hasDocuments = project.documents.length > 0;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative bg-white rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-2 pr-10">
            <span className="text-sm font-semibold text-teal-600">
              {project.period[lang]}
            </span>
            {project.comingSoon && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                <Clock className="w-3.5 h-3.5" />
                {comingSoonBadge}
              </span>
            )}
          </div>

          <h3
            id="project-modal-title"
            className="text-2xl md:text-3xl font-bold text-neutral-900 mb-4 pr-10"
          >
            {project.title[lang]}
          </h3>

          <p className="text-neutral-600 leading-relaxed mb-6">
            {project.fullDescription[lang]}
          </p>

          {/* Image Carousel OR Pending Material Box */}
          {hasImages ? (
            <div className="mb-8">
              <div className="relative bg-neutral-100 rounded-lg overflow-hidden">
                <img
                  src={project.images[activeIndex]}
                  alt={`${project.title[lang]} - ${activeIndex + 1}`}
                  className="w-full h-[40vh] md:h-[50vh] object-contain"
                />
                {project.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={labels.prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-900/80 text-white hover:bg-neutral-900 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={labels.nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-900/80 text-white hover:bg-neutral-900 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {project.images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {project.images.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-24 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                        idx === activeIndex
                          ? 'border-teal-500 ring-2 ring-teal-500/30'
                          : 'border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mb-8 rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-6 text-center">
              <FileText className="w-10 h-10 text-teal-600 mx-auto mb-3" />
              <h4 className="text-lg font-semibold text-neutral-900 mb-1">
                {labels.noMediaTitle}
              </h4>
              <p className="text-sm text-neutral-600 max-w-xl mx-auto">
                {labels.noMediaText}
              </p>
            </div>
          )}

          {/* Key Highlights */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-neutral-900 mb-3">
              {labels.highlightsTitle}
            </h4>
            <ul className="space-y-2">
              {project.highlights[lang].map((item) => (
                <li key={item} className="flex items-start text-neutral-700">
                  <Check className="w-5 h-5 text-teal-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Documents Grid */}
          {hasDocuments && (
            <div className="pt-6 border-t border-neutral-200">
              <h4 className="text-lg font-bold text-neutral-900 mb-4">
                {labels.documentsTitle}
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {project.documents.map((group, idx) => (
                  <div
                    key={group.category ?? idx}
                    className="rounded-lg border border-neutral-200 p-4"
                  >
                    {group.category && (
                      <h5 className="font-semibold text-neutral-900 mb-2">
                        {group.category}
                      </h5>
                    )}
                    <ul className="space-y-2">
                      {group.items.map((doc) => (
                        <li key={doc.href}>
                          <a
                            href={doc.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-teal-600 hover:text-teal-700 underline text-sm font-medium"
                          >
                            <span>{doc.label}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

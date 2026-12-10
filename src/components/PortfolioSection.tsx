import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Layers, X } from 'lucide-react';
import {
  CONCEPT_PROJECTS,
  type ConceptCategory,
  type ConceptProject,
} from '../data/agencyData';
import { filterConceptProjects } from '../utils/inquiry';

interface PortfolioSectionProps {
  onRequestConcept: (serviceTitle: string) => void;
}

const FILTER_TABS: { id: ConceptCategory; label: string }[] = [
  { id: 'all', label: 'All Concepts' },
  { id: 'saas', label: 'SaaS' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'business', label: 'Creative Business' },
  { id: 'startup', label: 'Startup' },
];

export function PortfolioSection({ onRequestConcept }: PortfolioSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ConceptCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ConceptProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterConceptProjects(CONCEPT_PROJECTS, activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="portfolio" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#A78BFA]">
              Concept Showcase
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected Work
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Original concept projects crafted to illustrate NAVAYORA&apos;s interface architecture, visual direction, and product thinking.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter concept projects"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#11111C] p-1.5 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    isActive
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11111C] transition-all duration-200 hover:-translate-y-1 hover:border-[#3B82F6]/50"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.06] bg-[#0B0B14]">
                {!failedImages[project.id] ? (
                  <>
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#11111C]/75 to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),#0B0B14_75%)] p-6 text-center">
                    <Layers className="h-8 w-8 text-[#3B82F6]" aria-hidden="true" />
                    <span className="font-display text-base font-medium text-white">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs font-medium text-[#A1A1AA]">
                    Concept Project <span aria-hidden="true" className="mx-1.5 text-white/25">·</span> {project.categoryLabel}
                  </p>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#A78BFA] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                  >
                    <span>View Concept Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <span className="text-xs text-[#A1A1AA] whitespace-nowrap">
                    {project.recommendedService}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Concept Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#11111C] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#8B5CF6]">
                  Concept Project <span aria-hidden="true" className="mx-1.5 text-white/25">·</span> {selectedProject.categoryLabel}
                </p>
                <h3
                  id="concept-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close concept details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#080810] text-[#A1A1AA] transition-colors hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#080810]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.imagePath}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center text-[#A1A1AA]">
                  {selectedProject.title}
                </div>
              )}
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              {selectedProject.summary}
            </p>

            <div className="mt-5 border-t border-white/[0.08] pt-5">
              <p className="text-xs font-semibold tracking-wide text-white">
                Key Architectural Highlights
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#A1A1AA]/80">
                {selectedProject.scopeNote}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="min-h-[42px] rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const service = selectedProject.recommendedService;
                  setSelectedProject(null);
                  onRequestConcept(service);
                }}
                className="min-h-[42px] rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2 text-sm font-semibold text-white transition-all hover:brightness-110 cursor-pointer"
              >
                Request Similar Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

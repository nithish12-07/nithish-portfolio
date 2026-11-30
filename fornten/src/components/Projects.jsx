import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, Eye, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ProjectIllustration } from './ProjectIllustration';
import { SectionHeading } from './SectionHeading';

/**
 * Featured Projects showcase with technical illustrations and detail modal.
 */
export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Featured Projects"
          subtitle="Applied engineering projects across computer vision, conversational video intelligence, and 12-DOF humanoid robotics."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group flex flex-col rounded-3xl border bg-white/85 dark:bg-navy-900/75 backdrop-blur-md overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                project.achievementBadge
                  ? 'border-blue-500/50 dark:border-blue-500/50 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20'
                  : 'border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:border-blue-500/40 hover:shadow-blue-500/10'
              }`}
            >
              {/* Illustration Header */}
              <div className="relative aspect-[16/9] overflow-hidden bg-navy-950 border-b border-slate-200/60 dark:border-slate-800">
                <div className="h-full w-full group-hover:scale-[1.03] transition-transform duration-500">
                  <ProjectIllustration type={project.illustrationType} />
                </div>

                {project.achievementBadge && (
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                    <Award className="h-3.5 w-3.5" />
                    <span>{project.achievementBadge}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {project.summary}
                </p>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-navy-800 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Row — View Details (GitHub/Demo intentionally hidden until real URLs are provided) */}
                <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-navy-900 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 text-white hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full bg-navy-950 overflow-hidden">
                <ProjectIllustration type={selectedProject.illustrationType} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {selectedProject.category}
                  </span>
                  {selectedProject.achievementBadge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 px-2.5 py-0.5 text-xs font-semibold">
                      <Award className="h-3.5 w-3.5" />
                      {selectedProject.achievementBadge}
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold text-slate-900 dark:text-white leading-snug"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="mt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    Key Details
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-1 text-blue-600 dark:text-blue-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-800 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

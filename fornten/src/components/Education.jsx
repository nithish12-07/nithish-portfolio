import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

/**
 * Education timeline section.
 */
export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Academic journey in Artificial Intelligence, Data Science, and foundational schooling."
        />

        <div className="relative pl-7 sm:pl-10 space-y-8 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-indigo-500 before:to-purple-600">
          {PORTFOLIO_DATA.education.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[35px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-navy-950 ring-4 ring-blue-500/30"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" />
              </span>

              <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-navy-900/75 backdrop-blur-md p-6 sm:p-8 shadow-sm hover:border-blue-500/40 hover:shadow-lg transition-all">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 dark:bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                  <span className="rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300">
                    {item.status}
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-purple-600/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

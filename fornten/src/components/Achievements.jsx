import { motion } from 'framer-motion';
import { Briefcase, Medal, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

/**
 * Achievements and Experience section.
 */
export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Achievements & Experience"
          subtitle="Recognition in technical competitions, symposium participation, and industry marketing experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Achievements Column */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2.5 mb-2">
              <Trophy className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span>Achievements &amp; Competitions</span>
            </h3>

            {PORTFOLIO_DATA.achievements.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-2xl border p-6 backdrop-blur-md transition-all ${
                  item.highlight
                    ? 'border-blue-500/45 bg-gradient-to-br from-blue-600/10 via-white/90 to-purple-600/10 dark:from-blue-600/15 dark:via-navy-900/85 dark:to-purple-600/15 shadow-md shadow-blue-500/10'
                    : 'border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-navy-900/75 shadow-sm hover:border-blue-500/35'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      item.highlight
                        ? 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md'
                        : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                    }`}
                  >
                    {item.highlight ? (
                      <Trophy className="h-5 w-5" />
                    ) : (
                      <Medal className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      {item.highlight && (
                        <span className="rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 px-2.5 py-0.5 text-xs font-semibold">
                          First Prize
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-blue-700 dark:text-blue-300">
                      {item.organization}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Experience Column */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2.5 mb-2">
              <Briefcase className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <span>Experience</span>
            </h3>

            {PORTFOLIO_DATA.experience.map((exp, idx) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-navy-900/75 backdrop-blur-md p-6 sm:p-7 shadow-sm hover:border-purple-500/40 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20 px-2.5 py-0.5 text-xs font-semibold mb-2">
                      {exp.type}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-300">
                      {exp.organization}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const CARD_ICONS = [GraduationCap, Award, MapPin, Sparkles];

/**
 * About Me section showcasing biography and verified academic/focus highlights.
 */
export function About() {
  const { personal, aboutHighlights } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title="About Me"
          subtitle="Combining software engineering fundamentals with applied AI, machine learning, and embedded robotics."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-navy-900/70 backdrop-blur-md p-7 sm:p-9 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300 mb-5">
                Profile Summary
              </div>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                {personal.aboutParagraph}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap gap-2.5">
              {['Software Development', 'Artificial Intelligence', 'Robotics', 'Data Science'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-navy-800/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Info Cards Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {aboutHighlights.map((item, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-navy-900/70 backdrop-blur-md p-5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-purple-600/15 text-blue-600 dark:text-blue-400 border border-blue-500/20 group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                        {item.subtext}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

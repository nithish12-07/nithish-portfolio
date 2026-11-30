import { motion } from 'framer-motion';
import { Award, FileImage } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

/**
 * Certifications showcase with clean replaceable certificate image placeholders.
 */
export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Verified certification areas from my resume, structured with dedicated slots for certificate previews."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-navy-900/75 backdrop-blur-md overflow-hidden hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
            >
              {/* Certificate Image or Clean Placeholder */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-100 via-blue-50/70 to-purple-50/70 dark:from-navy-800 dark:via-navy-900 dark:to-indigo-950/60 border-b border-slate-200/70 dark:border-slate-800 flex flex-col items-center justify-center p-5 text-center">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={`${cert.area} Certificate`}
                    className="h-full w-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2.5 border-2 border-dashed border-slate-300/90 dark:border-slate-700/80 rounded-2xl w-full h-full p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <FileImage className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Certificate Preview Slot
                    </p>
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                      Add image in portfolioData.js
                    </span>
                  </div>
                )}
              </div>

              {/* Card Title */}
              <div className="p-5 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-sm">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {cert.subtitle}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {cert.area}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

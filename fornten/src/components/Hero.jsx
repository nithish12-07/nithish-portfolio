import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

/**
 * First-screen Hero section with profile photograph, rotating role badge, and primary CTAs.
 */
export function Hero() {
  const { personal } = PORTFOLIO_DATA;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [personal.rotatingRoles.length]);

  return (
    <section
      id="home"
      className="relative pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 dark:bg-blue-500/15 px-4 py-1.5 text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-300 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
              <span>B.Tech Artificial Intelligence &amp; Data Science</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                {personal.name}
              </span>
            </h1>

            <p className="mt-4 text-xl sm:text-2xl font-semibold text-slate-800 dark:text-slate-200 leading-snug">
              {personal.headline}
            </p>

            {/* Animated Role Ticker */}
            <div className="mt-5 flex items-center justify-center lg:justify-start gap-2.5 h-8">
              <span className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Focus:
              </span>
              <div className="relative h-7 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personal.rotatingRoles[roleIndex]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center rounded-lg bg-gradient-to-r from-blue-600/12 to-purple-600/12 dark:from-blue-500/20 dark:to-purple-500/20 border border-blue-500/25 px-3 py-0.5 text-sm font-semibold text-blue-700 dark:text-blue-300"
                  >
                    {personal.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-5 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {personal.heroIntro}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-navy-800/80 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm hover:shadow-md active:scale-[0.98] transition-all"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social & Location Row */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-5">
              <SocialLinks />
              <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-800" />
              <div className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>{personal.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative">
              {/* Glowing backdrop aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-600/35 via-indigo-500/25 to-purple-600/35 blur-2xl animate-pulse"
              />

              {/* Subtle floating ring */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative rounded-full p-1.5 bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 shadow-2xl shadow-blue-900/30"
              >
                <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden bg-navy-900 ring-4 ring-white dark:ring-navy-950">
                  <img
                    src={personal.profilePhoto}
                    alt={`${personal.name} — Portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

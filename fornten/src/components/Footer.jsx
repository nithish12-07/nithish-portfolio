import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Site footer with quick links, social icons, and dynamic copyright year.
 */
export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-navy-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {PORTFOLIO_DATA.personal.name}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Designed &amp; Developed with passion.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            {PORTFOLIO_DATA.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <SocialLinks size="sm" />
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-500">
          <p>
            &copy; {CURRENT_YEAR} {PORTFOLIO_DATA.personal.name}. All rights reserved.
          </p>
          <p>{PORTFOLIO_DATA.personal.location}</p>
        </div>
      </div>
    </footer>
  );
}

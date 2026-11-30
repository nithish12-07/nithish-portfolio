import { PORTFOLIO_DATA } from '../data/portfolioData';

function LinkedinIcon({ className = 'h-4 w-4 shrink-0' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function GithubIcon({ className = 'h-4 w-4 shrink-0' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

/**
 * Reusable LinkedIn & GitHub icon links shared across Hero, Contact, and Footer.
 */
export function SocialLinks({ size = 'md', showLabels = false }) {
  const { githubUrl, githubLabel, linkedinUrl, linkedinLabel } = PORTFOLIO_DATA.personal;

  const sizeClass = size === 'sm' ? 'h-9 w-9 text-sm' : 'h-11 w-11 text-sm';

  const baseClass =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-navy-800/80 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 hover:shadow-md hover:shadow-blue-500/10 transition-all duration-200';

  return (
    <div className="flex flex-wrap items-center gap-3">
      {linkedinUrl ? (
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`LinkedIn — ${linkedinLabel}`}
          className={`${baseClass} ${showLabels ? 'px-4 py-2.5' : sizeClass}`}
        >
          <LinkedinIcon />
          {showLabels && <span className="font-medium">{linkedinLabel}</span>}
        </a>
      ) : (
        <a
          href="#contact"
          title={`LinkedIn: ${linkedinLabel} (Update linkedinUrl in portfolioData.js)`}
          aria-label={`LinkedIn placeholder for ${linkedinLabel}`}
          className={`${baseClass} ${showLabels ? 'px-4 py-2.5' : sizeClass}`}
        >
          <LinkedinIcon />
          {showLabels && (
            <span className="font-medium">
              {linkedinLabel} <span className="text-xs opacity-70">(Add URL)</span>
            </span>
          )}
        </a>
      )}

      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`GitHub — ${githubLabel}`}
        className={`${baseClass} ${showLabels ? 'px-4 py-2.5' : sizeClass}`}
      >
        <GithubIcon />
        {showLabels && <span className="font-medium">{githubLabel}</span>}
      </a>
    </div>
  );
}

/**
 * Subtle ambient navy/blue/purple gradient glow background.
 */
export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-50" />
      <div className="absolute -top-36 -left-32 h-[420px] w-[420px] rounded-full bg-blue-500/15 dark:bg-blue-600/20 blur-[110px]" />
      <div className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-purple-500/15 dark:bg-purple-600/20 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-indigo-500/10 dark:bg-indigo-600/15 blur-[110px]" />
    </div>
  );
}

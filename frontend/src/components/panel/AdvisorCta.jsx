import { Sparkle, CaretRight } from '@phosphor-icons/react';

// Flagship entry into the AI water planner. Richer than a plain button: a
// gradient icon tile (the brand's cobalt->cyan, same as the logo), a title +
// value line, and a chevron that nudges on hover. Flat and on-brand — no glow.
export default function AdvisorCta({ unitNoun = 'area', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex w-full items-center gap-3.5 overflow-hidden rounded-lg border border-water/30 bg-water/[0.06] p-3 text-left transition-colors duration-150 hover:border-water/60 hover:bg-water/[0.1] focus-visible:outline-water"
    >
      {/* Decorative brand-tinted wash, revealed on hover. pointer-events-none. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full bg-cyan/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-water to-cyan text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
        <Sparkle size={20} weight="fill" aria-hidden="true" />
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block font-display text-sm font-semibold leading-tight text-ink">
          Plan your water use with AI
        </span>
        <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
          Tailored to your site and this {unitNoun}'s data
        </span>
      </span>
      <CaretRight
        size={17}
        weight="bold"
        aria-hidden="true"
        className="relative shrink-0 text-water transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </button>
  );
}

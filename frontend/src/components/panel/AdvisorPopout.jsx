// The advisor as a floating popout beside the overview. On desktop it docks
// just to the LEFT of the right-docked overview panel (side-by-side); on mobile
// it covers the screen. Escape/close are handled by DistrictPanel so a single
// Escape closes the popout before the overview.
import { X } from '@phosphor-icons/react';
import AdvisorPlanner from './AdvisorPlanner.jsx';

export default function AdvisorPopout({ district, onClose }) {
  return (
    <aside
      role="dialog"
      aria-label="Plan your water use with AI"
      className="fixed inset-0 z-40 flex flex-col bg-surface shadow-sheet animate-fade-up md:absolute md:inset-auto md:bottom-20 md:left-[14rem] md:right-[26.5rem] md:top-[5.5rem] md:rounded-xl md:border md:border-ink/12 md:shadow-card md:animate-slide-in-right"
    >
      <header className="flex items-start justify-between gap-3 border-b border-ink/12 px-5 py-4">
        <div className="min-w-0">
          <h2 className="truncate font-display text-lg font-semibold leading-tight">
            Plan your water use with AI
          </h2>
          <p className="microlabel mt-1 font-normal">{district}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close planner"
          className="flex shrink-0 items-center rounded-md border border-ink/15 p-1.5 text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink"
        >
          <X size={18} weight="bold" aria-hidden="true" />
        </button>
      </header>

      <div className="panel-scroll min-h-0 flex-1 overflow-y-auto p-5">
        <AdvisorPlanner key={district} district={district} />
      </div>
    </aside>
  );
}

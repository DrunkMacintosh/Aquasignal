/**
 * Segmented control for the map view switch. Flat: a solid cobalt fill marks
 * the active segment, hairline-separated on a single card surface.
 * options: [{ value, label }]
 */
export default function SegmentedControl({ options, value, onChange, label }) {
  return (
    <div className="card flex w-max gap-1 p-1" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`shrink-0 whitespace-nowrap rounded px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
            value === option.value
              ? 'bg-[#1f46e5] text-white'
              : 'text-ink-soft hover:bg-ink/[0.06] hover:text-water-deep'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

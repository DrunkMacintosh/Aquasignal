import { X } from '@phosphor-icons/react';

// Floating status banner over the map. `tone`: critical (solid red bar,
// role=alert), warn (amber tint), info (quiet surface). Optional icon node,
// dismiss button, and trailing actions. Presentational only.
const TONES = {
  critical: 'bg-risk-critical text-white border-transparent',
  warn: 'bg-risk-medium/15 text-ink border-risk-medium/50',
  info: 'bg-surface text-ink border-ink/12',
};

export default function Banner({ tone = 'info', icon, children, onDismiss, dismissLabel = 'Dismiss', actions, className = '', ...rest }) {
  return (
    <div
      role={tone === 'critical' ? 'alert' : 'status'}
      className={`pointer-events-auto flex items-center gap-3 rounded-lg border px-4 py-2.5 text-sm shadow-card animate-fade-up ${TONES[tone] ?? TONES.info} ${className}`}
      {...rest}
    >
      {icon && <span aria-hidden="true" className="flex shrink-0 items-center">{icon}</span>}
      <div className="min-w-0 flex-1">{children}</div>
      {actions}
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="-mr-1 flex shrink-0 items-center rounded p-0.5 opacity-80 hover:opacity-100"
        >
          <X size={16} weight="bold" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

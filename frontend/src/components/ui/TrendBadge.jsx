import { TrendUp, TrendDown, ArrowRight } from '@phosphor-icons/react';
import { trendInfo } from '../../lib/risk.js';

// Trend pill: worsening / stable / improving. Neutral surface + ink text (reads
// in both themes); direction is carried by a tone-colored icon, not by the text
// color, so contrast never drops below AA.
const ICONS = { bad: TrendUp, good: TrendDown, neutral: ArrowRight };
const ICON_COLOR = {
  bad: 'text-risk-high',
  good: 'text-risk-low',
  neutral: 'text-ink-faint',
};

export default function TrendBadge({ trend, className = '' }) {
  const t = trendInfo(trend);
  const Icon = ICONS[t.tone] ?? ArrowRight;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-ink/[0.04] px-2.5 py-0.5 text-xs font-semibold text-ink-soft ${className}`}
    >
      <Icon size={13} weight="bold" aria-hidden="true" className={ICON_COLOR[t.tone]} />
      {t.label}
    </span>
  );
}

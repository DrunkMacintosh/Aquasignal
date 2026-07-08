import { TrendUp, TrendDown, ArrowRight } from '@phosphor-icons/react';
import { NO_DATA_COLOR, RISK_BANDS, riskRampGradient } from '../../lib/risk.js';

/** Map key: a continuous risk ramp plus the named bands and trend glyphs. */
export default function RiskLegend() {
  return (
    <section className="card w-48 p-3" aria-label="Map legend: well-failure risk bands">
      <h2 className="microlabel">Well-failure risk</h2>
      {/* The map shades continuously, so lead with the ramp; the named bands
          below give the exact thresholds the tooltip and chips report. */}
      <div className="mt-2">
        <div
          className="h-2.5 w-full rounded-full border border-ink/15"
          style={{ backgroundImage: riskRampGradient() }}
          aria-hidden="true"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-faint">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>
      <dl className="mt-2.5 space-y-1.5">
        {RISK_BANDS.map((band) => (
          <div key={band.level} className="flex items-center gap-2.5">
            <dt className="flex items-center gap-2.5">
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-sm border border-ink/20"
                style={{ backgroundColor: band.color }}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold">{band.label}</span>
            </dt>
            <dd className="ml-auto font-mono text-[11px] text-ink-faint">
              {band.min}-{band.max}
            </dd>
          </div>
        ))}
        <div className="flex items-center gap-2.5">
          <dt className="flex items-center gap-2.5">
            <span
              className="h-3.5 w-3.5 shrink-0 rounded-sm border border-ink/20"
              style={{ backgroundColor: NO_DATA_COLOR }}
              aria-hidden="true"
            />
            <span className="text-xs font-semibold">No data</span>
          </dt>
          <dd className="ml-auto font-mono text-[11px] text-ink-faint">-</dd>
        </div>
      </dl>
      <div className="mt-2.5 border-t border-ink/10 pt-2 text-[11px] leading-snug text-ink-soft">
        <p className="mb-1">Trend vs. 3 months ago</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1">
            <TrendUp size={12} weight="bold" className="text-risk-high" aria-hidden="true" /> worsening
          </span>
          <span className="inline-flex items-center gap-1">
            <ArrowRight size={12} weight="bold" className="text-ink-faint" aria-hidden="true" /> stable
          </span>
          <span className="inline-flex items-center gap-1">
            <TrendDown size={12} weight="bold" className="text-risk-low" aria-hidden="true" /> improving
          </span>
        </div>
      </div>
    </section>
  );
}

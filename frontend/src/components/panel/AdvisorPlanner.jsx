// Deep-analysis water planner for one district: pick a goal -> fill a structured
// site-profile form -> get a report grounded in BOTH the district snapshot and
// figures calculated from the user's own inputs. No open chat. State is
// component-local and resets when the panel switches district (parent keys this
// by district name).
import { useMemo, useState } from 'react';
import { ArrowLeft, Sparkle, Plant, Recycle, Buildings, Factory, CaretRight } from '@phosphor-icons/react';
import { useMutation } from '@tanstack/react-query';
import { fetchAdvisorReport } from '../../api/client.js';
import {
  useDistrictForecast,
  useDistrictHistory,
  useDistrictPermeability,
  useDistrictSatellite,
} from '../../api/hooks.js';
import { ADVISOR_NEEDS, buildSnapshot } from '../../lib/advisor.js';
import { computeSiteMetrics } from '../../lib/siteProfile.js';
import ReportView from './ReportView.jsx';
import SiteProfileForm from './SiteProfileForm.jsx';
import { Button } from '../ui';

export default function AdvisorPlanner({ district }) {
  // Build the data snapshot from the (already-cached) district queries, so the
  // popout only needs the district name.
  const history = useDistrictHistory(district);
  const forecast = useDistrictForecast(district);
  const satellite = useDistrictSatellite(district);
  const permeability = useDistrictPermeability(district);
  const snapshot = useMemo(
    () =>
      buildSnapshot({
        monthly: history.data?.monthly,
        forecast: forecast.data?.forecast,
        satellite: satellite.data?.observations,
        permeability: permeability.data,
      }),
    [history.data, forecast.data, satellite.data, permeability.data],
  );

  const [need, setNeed] = useState(null);
  const [site, setSite] = useState(null); // computed site metrics (grounded)
  const [report, setReport] = useState(null);

  const reportM = useMutation({
    mutationFn: ({ siteSummary, notes }) =>
      fetchAdvisorReport({ districtName: district, need, snapshot, siteSummary, notes }),
    onSuccess: (data) => setReport(data.report),
  });

  function handleSubmit(inputs, notes) {
    const computed = computeSiteMetrics(need, inputs, snapshot);
    setSite(computed);
    reportM.mutate({ siteSummary: computed?.summaryForAi ?? '', notes });
  }

  function reset() {
    setNeed(null);
    setSite(null);
    setReport(null);
    reportM.reset();
  }

  // Step: goal picker
  if (!need) return <NeedPicker district={district} onPick={setNeed} />;

  // Step: finished report
  if (report) {
    return (
      <div className="space-y-2">
        <ReportView report={report} need={need} district={district} snapshot={snapshot} site={site} />
        <Button
          variant="ghost"
          size="sm"
          onClick={reset}
          className="underline-offset-2 hover:underline"
        >
          <ArrowLeft size={14} weight="bold" aria-hidden="true" /> Start a new plan
        </Button>
      </div>
    );
  }

  // Step: site-profile form (loading report on submit)
  return (
    <SiteProfileForm
      need={need}
      district={district}
      isSubmitting={reportM.isPending}
      error={reportM.isError ? reportM.error : null}
      onSubmit={handleSubmit}
      onCancel={reset}
    />
  );
}

// Phosphor glyph per goal (keeps lib/advisor.js data-only).
const NEED_ICON = {
  water_sustainability: Recycle,
  agriculture: Plant,
  urban_supply: Buildings,
  industrial: Factory,
};

function NeedPicker({ district, onPick }) {
  return (
    <div>
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-water to-cyan text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
          <Sparkle size={19} weight="fill" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-base font-semibold leading-tight tracking-tight">
            What are you planning for?
          </h3>
          <p className="mt-0.5 text-xs leading-snug text-ink-soft">
            I read {district}'s data, ask a couple of questions, then write a tailored plan.
          </p>
        </div>
      </header>

      <div className="mt-4 grid grid-cols-1 gap-2.5">
        {ADVISOR_NEEDS.map((option) => {
          const Icon = NEED_ICON[option.id] ?? Sparkle;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onPick(option.id)}
              className="group flex items-center gap-3 rounded-lg border border-ink/15 bg-surface p-3 text-left transition-colors duration-150 hover:border-water/60 hover:bg-water/[0.05] focus-visible:outline-water"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-water/10 text-water transition-colors duration-150 group-hover:bg-water group-hover:text-white">
                <Icon size={19} weight="bold" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold leading-tight text-ink">{option.label}</span>
                <span className="mt-0.5 block text-xs leading-snug text-ink-soft">{option.blurb}</span>
              </span>
              <CaretRight
                size={16}
                weight="bold"
                aria-hidden="true"
                className="shrink-0 text-ink-faint transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-water"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

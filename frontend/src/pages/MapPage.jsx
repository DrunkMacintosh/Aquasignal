// Primary view: full-viewport risk map with overlay chrome. Two map views
// share the instance — "Districts" (area-weighted province choropleth,
// default) and "Grid detail" (the model's native 0.25° cells). The header
// row, banners, legend, and toggle float above the map; the detail panel
// docks right (desktop) or rises as a bottom sheet (mobile).
import { lazy, Suspense, useState } from 'react';
import { ArrowClockwise, SignOut, Sun, Moon, Hourglass, CaretDown } from '@phosphor-icons/react';
import { useDistrictRiskMap, useRiskMap } from '../api/hooks.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../lib/useTheme.js';
import AlertBanner from '../components/AlertBanner.jsx';
import { Banner, Button, Card, MicroLabel, RiskLegend, SegmentedControl } from '../components/ui';
import RiskMap from '../components/Map.jsx';
import StaleDataBanner from '../components/StaleDataBanner.jsx';
import { formatMonth } from '../lib/risk.js';
import { ADMIN_UNIT_LABEL } from '../lib/adminUnits.js';

// The detail panel pulls in Recharts (~150 kB gzipped); loading it on first
// open keeps the chart library out of the map's critical path.
const DistrictPanel = lazy(() => import('../components/DistrictPanel.jsx'));

const VIEW_STORAGE_KEY = 'aquasignal.map-view';
const BASEMAP_STORAGE_KEY = 'aquasignal.map-basemap';

const VIEW_OPTIONS = [
  { value: 'districts', label: `${ADMIN_UNIT_LABEL} view` },
  { value: 'roads', label: 'Road view' },
  { value: 'grid', label: 'Grid view' },
];

// Imagery basemap behind the risk choropleth: photographic satellite or the
// pale "Atlas" cartographic canvas (crisper for reading risk in daylight).
const BASEMAP_OPTIONS = [
  { value: 'satellite', label: 'Satellite' },
  { value: 'atlas', label: 'Atlas' },
];

export default function MapPage() {
  const [view, setView] = useState(() => {
    const stored = localStorage.getItem(VIEW_STORAGE_KEY);
    return VIEW_OPTIONS.some((option) => option.value === stored) ? stored : 'districts';
  });
  const [basemap, setBasemap] = useState(() => {
    const stored = localStorage.getItem(BASEMAP_STORAGE_KEY);
    return BASEMAP_OPTIONS.some((option) => option.value === stored) ? stored : 'satellite';
  });
  const districtMap = useDistrictRiskMap();
  const gridMap = useRiskMap(view === 'grid'); // heavy cell payload loads on demand
  const { isAuthenticated, isExpiring, promptSignIn, signOut } = useAuth();
  const [selection, setSelection] = useState(null);

  const active = view === 'grid' ? gridMap : districtMap;
  const month = active.data?.month ?? districtMap.data?.month;
  const showStaleBanner = active.isError && active.data;
  const showHardError = active.isError && !active.data;

  function changeView(next) {
    setView(next);
    localStorage.setItem(VIEW_STORAGE_KEY, next);
  }

  function changeBasemap(next) {
    setBasemap(next);
    localStorage.setItem(BASEMAP_STORAGE_KEY, next);
  }

  function refresh() {
    districtMap.refetch();
    if (view === 'grid') gridMap.refetch();
  }

  return (
    <div className="relative h-full overflow-hidden">
      <RiskMap
        gridData={gridMap.data}
        districtData={districtMap.data}
        view={view}
        basemap={basemap}
        month={month}
        selectedCellId={selection?.type === 'cell' ? selection.cell.cell_id : null}
        selectedDistrict={selection?.type === 'district' ? selection.name : null}
        onSelectCell={(cell) => setSelection({ type: 'cell', cell })}
        onSelectDistrict={(props) =>
          setSelection({ type: 'district', name: props.district_name })
        }
        isLoading={active.isPending}
      />

      {/* Floating chrome above the map */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col gap-2 p-3 md:p-4">
        <div className="flex items-start justify-between gap-2">
          <Brand />
          <StatusCard
            month={month}
            updatedAt={active.dataUpdatedAt}
            isFetching={districtMap.isFetching || gridMap.isFetching}
            isAuthenticated={isAuthenticated}
            onRefresh={refresh}
            onSignIn={promptSignIn}
            onSignOut={signOut}
          />
        </div>
        {isExpiring && <SessionExpiryNotice onSignIn={promptSignIn} />}
        {showStaleBanner && (
          <StaleDataBanner updatedAt={active.dataUpdatedAt} onRetry={refresh} />
        )}
        <AlertBanner onOpenDistrict={(name) => setSelection({ type: 'district', name })} />
      </div>

      <div className="pointer-events-none absolute left-3 top-[4.75rem] z-10 flex animate-fade-up flex-col gap-2 [animation-delay:160ms] md:left-4 md:top-20 [&>*]:pointer-events-auto">
        {/* Every view now shows a risk choropleth (roads = districts over the
            street basemap), so the key is always relevant. */}
        <LegendPanel />
        <BasemapToggle value={basemap} onChange={changeBasemap} />
      </div>

      {/* View switcher floats centred at the bottom, dynamic-island style,
          clear of the bottom-right zoom and attribution controls. On mobile it
          hugs the safe width and scrolls horizontally instead of wrapping. */}
      <div className="pointer-events-none absolute inset-x-3 bottom-4 z-10 flex animate-fade-up justify-center [animation-delay:240ms] md:bottom-6 [&>*]:pointer-events-auto">
        <div className="max-w-full overflow-x-auto">
          <SegmentedControl options={VIEW_OPTIONS} value={view} onChange={changeView} label="Map view" />
        </div>
      </div>

      {showHardError && <HardError error={active.error} onRetry={refresh} />}

      <Suspense fallback={null}>
        <DistrictPanel selection={selection} month={month} onClose={() => setSelection(null)} />
      </Suspense>
    </div>
  );
}

function Brand() {
  return (
    <Card padding="9px 14px" className="pointer-events-auto flex items-center gap-3 animate-fade-up">
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <defs>
          <linearGradient id="brand-drop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1F46E5" />
            <stop offset="1" stopColor="#0AA2C7" />
          </linearGradient>
        </defs>
        <path d="M16 3c5 7 9 11.5 9 17a9 9 0 1 1-18 0c0-5.5 4-10 9-17z" fill="url(#brand-drop)" />
      </svg>
      <div>
        <p className="font-display text-base font-bold leading-none tracking-tight">
          Aqua<span className="text-water">Signal</span>
        </p>
        <MicroLabel className="mt-1 hidden font-normal sm:block">Groundwater survey · Mekong Delta</MicroLabel>
      </div>
    </Card>
  );
}

// Compact flat switch for the imagery basemap, docked under the legend.
function BasemapToggle({ value, onChange }) {
  return (
    <Card padding={4} className="flex w-48 gap-1" role="group" aria-label="Base map">
      {BASEMAP_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`flex-1 rounded px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
            value === option.value
              ? 'bg-[#1f46e5] text-white'
              : 'text-ink-soft hover:bg-ink/[0.06] hover:text-water-deep'
          }`}
        >
          {option.label}
        </button>
      ))}
    </Card>
  );
}

// Legend is always open on desktop; on mobile it collapses to a compact ramp
// with a toggle so it stops covering place labels.
function LegendPanel() {
  const [open, setOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(max-width: 767px)').matches;
  });
  return (
    <div className="pointer-events-auto">
      <div className={open ? 'block' : 'hidden md:block'}>
        <RiskLegend />
      </div>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="card flex items-center gap-2 px-3 py-2 text-xs font-semibold text-ink-soft md:hidden"
          aria-expanded="false"
        >
          <span className="h-2.5 w-16 rounded-full" style={{ backgroundImage: 'linear-gradient(90deg,#4CAF50,#FFC107,#FF5722,#B71C1C)' }} aria-hidden="true" />
          Risk key
          <CaretDown size={13} weight="bold" aria-hidden="true" />
        </button>
      )}
      {open && (
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-1 flex w-full items-center justify-center gap-1 text-[11px] font-semibold text-ink-faint hover:text-ink-soft md:hidden"
          aria-expanded="true"
        >
          Hide key
        </button>
      )}
    </div>
  );
}

function StatusCard({ month, updatedAt, isFetching, isAuthenticated, onRefresh, onSignIn, onSignOut }) {
  const fetchedTime = updatedAt
    ? new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '-';

  return (
    <Card padding="7px 10px" className="pointer-events-auto flex items-center gap-2 animate-fade-up [animation-delay:90ms]">
      <div className="hidden text-right sm:block">
        <p className="font-mono text-xs font-semibold tracking-tight">{month ? formatMonth(month) : 'No data'}</p>
        <MicroLabel className="flex items-center justify-end gap-1.5 font-normal">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-water animate-live-pulse"
            aria-hidden="true"
          />
          Synced {fetchedTime}
        </MicroLabel>
      </div>
      <ThemeToggle />
      <Button variant="secondary" size="sm" onClick={onRefresh} disabled={isFetching} aria-label="Refresh risk data" className="!px-2.5">
        <ArrowClockwise size={15} weight="bold" className={isFetching ? 'animate-spin' : ''} aria-hidden="true" />
        <span className="hidden sm:inline">{isFetching ? 'Updating…' : 'Refresh'}</span>
      </Button>
      {isAuthenticated ? (
        <Button variant="ghost" size="sm" onClick={onSignOut} aria-label="Sign out" className="!px-2">
          <SignOut size={15} weight="bold" aria-hidden="true" />
          <span className="hidden sm:inline">Sign out</span>
        </Button>
      ) : (
        <Button variant="secondary" size="sm" onClick={onSignIn} aria-label="Sign in">
          Sign in
        </Button>
      )}
    </Card>
  );
}

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="flex items-center rounded-md border border-ink/20 p-1.5 text-ink-soft transition-colors hover:border-water/50 hover:text-water-deep"
    >
      {isDark ? <Sun size={15} weight="bold" aria-hidden="true" /> : <Moon size={15} weight="bold" aria-hidden="true" />}
    </button>
  );
}

function SessionExpiryNotice({ onSignIn }) {
  return (
    <Banner tone="warn" icon={<Hourglass size={16} weight="bold" />} actions={
      <button
        type="button"
        onClick={onSignIn}
        className="rounded-md border border-ink/20 bg-surface px-3 py-1 text-xs font-semibold hover:bg-ink/[0.05]"
      >
        Sign in again
      </button>
    }>
      <p className="text-sm font-medium">Your session expires soon.</p>
    </Banner>
  );
}

function HardError({ error, onRetry }) {
  const detail = error?.response?.data?.detail;
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-paper/85 p-6">
      <Card className="max-w-md text-center animate-fade-up" padding={24} role="alert">
        <p className="font-display text-lg font-semibold tracking-tight">Couldn't load risk data</p>
        <p className="mt-2 text-sm text-ink-soft">
          {typeof detail === 'string'
            ? detail
            : 'The AquaSignal server is unreachable. Your network or the service may be down.'}
        </p>
        <Button className="mx-auto mt-5" onClick={onRetry}>Try again</Button>
      </Card>
    </div>
  );
}

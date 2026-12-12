import { useMemo, useState } from 'react';
import { CheckCircle2, X, Zap } from 'lucide-react';
import { MarketInsightModule } from '../types/finlit';
import { calculateSipSeries, formatCompactINR, formatINR } from '../utils/finance';

interface InsightDrawerProps {
  module: MarketInsightModule | null;
  isCompleted: boolean;
  onClose: () => void;
  onCompleteModule: (moduleId: string, xpReward: number, title: string) => void;
}

function CompoundingInteractiveWidget() {
  const [monthly, setMonthly] = useState(500);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);

  const series = useMemo(() => calculateSipSeries(monthly, rate, years), [monthly, rate, years]);
  const finalPoint = series[series.length - 1];
  const gain = finalPoint.totalValue - finalPoint.invested;

  // Build responsive SVG path
  const width = 460;
  const height = 180;
  const padX = 12;
  const padY = 16;
  const maxVal = Math.max(1000, finalPoint.totalValue);

  const toX = (i: number) =>
    padX + (i / Math.max(1, series.length - 1)) * (width - padX * 2);
  const toY = (val: number) =>
    height - padY - (val / maxVal) * (height - padY * 2);

  const totalLine = series
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.totalValue).toFixed(1)}`)
    .join(' ');
  const investedLine = series
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.invested).toFixed(1)}`)
    .join(' ');
  const totalArea = `${totalLine} L ${toX(series.length - 1).toFixed(1)} ${height - padY} L ${toX(0).toFixed(1)} ${height - padY} Z`;

  return (
    <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-base font-bold text-[#0B1B3B]">
          Interactive SIP Compounding Simulator
        </h4>
        <span className="text-xs text-slate-500">
          Drag sliders to see time do the work
        </span>
      </div>

      {/* Live summary numbers */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <p className="text-xs text-slate-500">You Invested</p>
          <p className="font-mono text-base sm:text-lg font-semibold text-[#0B1B3B] tabular-nums mt-0.5">
            {formatCompactINR(finalPoint.invested)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Compounding Gain</p>
          <p className="font-mono text-base sm:text-lg font-semibold text-emerald-700 tabular-nums mt-0.5">
            +{formatCompactINR(gain)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Total Value</p>
          <p className="font-mono text-base sm:text-lg font-bold text-[#0B1B3B] tabular-nums mt-0.5">
            {formatCompactINR(finalPoint.totalValue)}
          </p>
        </div>
      </div>

      {/* SVG Curve */}
      <div className="bg-white rounded-lg border border-slate-200 p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40 overflow-visible" role="img" aria-label="Compounding growth curve">
          <defs>
            <linearGradient id="sipEmeraldFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="#E2E8F0" strokeWidth="1" />
          <line x1={padX} y1={height / 2} x2={width - padX} y2={height / 2} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="4 4" />
          <path d={totalArea} fill="url(#sipEmeraldFill)" />
          <path d={investedLine} fill="none" stroke="#0B1B3B" strokeWidth="2" strokeDasharray="5 4" />
          <path d={totalLine} fill="none" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
          <circle
            cx={toX(series.length - 1)}
            cy={toY(finalPoint.totalValue)}
            r="5"
            fill="#059669"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>
        <div className="flex items-center justify-between text-xs text-slate-500 mt-1 px-1">
          <span>Year 0</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-emerald-600 inline-block" /> Total Value
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#0B1B3B] inline-block" /> Deposited
            </span>
          </div>
          <span>Year {years}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <label htmlFor="sip-monthly" className="text-slate-700">Monthly Investment</label>
            <span className="font-mono font-semibold text-[#0B1B3B] tabular-nums">{formatINR(monthly, false)} / month</span>
          </div>
          <input
            id="sip-monthly"
            type="range"
            min={200}
            max={2500}
            step={100}
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
            className="w-full finlit-range"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex justify-between text-xs font-medium mb-1.5">
              <label htmlFor="sip-years" className="text-slate-700">Time Horizon</label>
              <span className="font-mono font-semibold text-[#0B1B3B] tabular-nums">{years} years</span>
            </div>
            <input
              id="sip-years"
              type="range"
              min={5}
              max={25}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full finlit-range"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium mb-1.5">
              <label htmlFor="sip-rate" className="text-slate-700">Expected Return</label>
              <span className="font-mono font-semibold text-[#0B1B3B] tabular-nums">{rate}% p.a.</span>
            </div>
            <input
              id="sip-rate"
              type="range"
              min={6}
              max={15}
              step={1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full finlit-range"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PocketMoneyBudgetWidget() {
  const [allowance, setAllowance] = useState(1500);
  const essentials = Math.round(allowance * 0.4);
  const fun = Math.round(allowance * 0.3);
  const savings = allowance - essentials - fun;

  return (
    <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
      <div className="flex justify-between items-baseline gap-2">
        <label htmlFor="pocket-slider" className="font-display text-sm font-bold text-[#0B1B3B]">
          Monthly Pocket Money Splitter
        </label>
        <span className="font-mono text-base font-bold text-[#0B1B3B] tabular-nums">
          {formatINR(allowance, false)}
        </span>
      </div>
      <input
        id="pocket-slider"
        type="range"
        min={500}
        max={5000}
        step={100}
        value={allowance}
        onChange={(e) => setAllowance(Number(e.target.value))}
        className="w-full finlit-range"
      />
      <div className="h-3 rounded-full overflow-hidden flex bg-slate-200">
        <div className="bg-[#0B1B3B] h-full" style={{ width: '40%' }} />
        <div className="bg-amber-400 h-full" style={{ width: '30%' }} />
        <div className="bg-emerald-600 h-full" style={{ width: '30%' }} />
      </div>
      <div className="grid grid-cols-3 gap-3 pt-1">
        <div>
          <p className="text-xs text-slate-600">40% Essentials</p>
          <p className="font-mono font-semibold text-[#0B1B3B] tabular-nums">{formatINR(essentials, false)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-600">30% Fun & Wants</p>
          <p className="font-mono font-semibold text-amber-700 tabular-nums">{formatINR(fun, false)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-600">30% Future Goals</p>
          <p className="font-mono font-semibold text-emerald-700 tabular-nums">{formatINR(savings, false)}</p>
        </div>
      </div>
    </div>
  );
}

function NiftySectorWidget() {
  const sectors = [
    { name: 'Financial Services (HDFC, ICICI, SBI)', share: 34 },
    { name: 'Information Technology (TCS, Infosys)', share: 14 },
    { name: 'Energy & Telecom (Reliance, Airtel)', share: 15 },
    { name: 'Consumer & Auto (Tata Motors, ITC, Titan)', share: 16 },
    { name: 'Healthcare, Metals & Others', share: 21 },
  ];

  return (
    <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3.5">
      <h4 className="font-display text-sm font-bold text-[#0B1B3B]">
        Inside the Nifty 50 Basket (Approximate Sector Mix)
      </h4>
      <div className="space-y-2.5">
        {sectors.map((sec) => (
          <div key={sec.name} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-700 font-medium">{sec.name}</span>
              <span className="font-mono font-semibold text-[#0B1B3B] tabular-nums">{sec.share}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${sec.share * 2.4}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InflationComparisonWidget() {
  const items = [
    { name: 'Multiplex Movie Ticket', past: '₹120', now: '₹320' },
    { name: 'Plate of 2 Samosas', past: '₹10', now: '₹30' },
    { name: 'Reference Textbook Set', past: '₹450', now: '₹1,150' },
    { name: 'Auto Rickshaw Base Fare', past: '₹11', now: '₹26' },
  ];

  return (
    <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
      <h4 className="font-display text-sm font-bold text-[#0B1B3B]">
        Real-Life India Inflation Snapshot (2010 vs. Today)
      </h4>
      <div className="divide-y divide-slate-200 text-sm">
        <div className="grid grid-cols-3 pb-2 text-xs font-semibold text-slate-500">
          <span>Everyday Item</span>
          <span className="text-right">2010 Price</span>
          <span className="text-right">Today</span>
        </div>
        {items.map((item) => (
          <div key={item.name} className="grid grid-cols-3 py-2.5 items-center">
            <span className="text-[#0B1B3B] font-medium text-xs sm:text-sm">{item.name}</span>
            <span className="text-right font-mono text-slate-500 tabular-nums text-xs sm:text-sm">{item.past}</span>
            <span className="text-right font-mono font-semibold text-amber-700 tabular-nums text-xs sm:text-sm">{item.now}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InsightDrawer({
  module,
  isCompleted,
  onClose,
  onCompleteModule,
}: InsightDrawerProps) {
  if (!module) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-[#0B1B3B]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
    >
      <div className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 font-medium">
              Module {module.number} · {module.category} · {module.readMinutes} min read
            </p>
            <h2
              id="insight-modal-title"
              className="font-display text-xl font-bold text-[#0B1B3B] truncate mt-0.5"
            >
              {module.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0B1B3B] hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {module.illustrationUrl && (
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[16/9] max-h-56">
              <img
                src={module.illustrationUrl}
                alt={module.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
            <p className="text-xs font-semibold text-emerald-800 mb-1">Key Takeaway</p>
            <p className="text-sm text-[#0B1B3B] leading-relaxed font-medium">
              {module.keyTakeaway}
            </p>
          </div>

          <div className="space-y-5">
            {module.sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0B1B3B]">
                  {section.heading}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {section.body}
                </p>
                {section.highlight && (
                  <p className="text-sm text-[#0B1B3B] bg-amber-50/80 border border-amber-200 rounded-lg px-4 py-3 font-medium">
                    {section.highlight}
                  </p>
                )}
              </div>
            ))}
          </div>

          {module.interactiveType === 'compounding' && <CompoundingInteractiveWidget />}
          {module.interactiveType === 'budget' && <PocketMoneyBudgetWidget />}
          {module.interactiveType === 'nifty' && <NiftySectorWidget />}
          {module.interactiveType === 'inflation' && <InflationComparisonWidget />}
        </div>

        {/* Sticky footer action */}
        <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 font-medium">
            {isCompleted ? 'Completed and added to your profile' : `Earn +${module.xpReward} XP upon completion`}
          </span>

          {isCompleted ? (
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B1B3B] text-sm font-semibold inline-flex items-center gap-2 min-h-[44px] whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              Completed · Done
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onCompleteModule(module.id, module.xpReward, module.title);
                onClose();
              }}
              className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center gap-2 min-h-[44px] whitespace-nowrap transition-colors"
            >
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300" aria-hidden="true" />
              Complete Lesson (+{module.xpReward} XP)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  UserCheck,
  UserPlus,
  Zap,
} from 'lucide-react';
import { MARKET_INSIGHTS } from '../data/curriculum';
import { BADGE_DEFINITIONS } from '../data/market';
import { ActiveTab, AppProgressState, StockCompany } from '../types/finlit';
import { formatINR, getPortfolioTotals, LevelInfo } from '../utils/finance';
import { getBadgeProgress, renderBadgeIcon } from './LeaderboardBadges';

interface ProfileViewProps {
  state: AppProgressState;
  stocks: StockCompany[];
  levelInfo: LevelInfo;
  onOpenOnboarding: () => void;
  onLoadDemoStudent: () => void;
  onSelectTab: (tab: ActiveTab) => void;
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function ProfileView({
  state,
  stocks,
  levelInfo,
  onOpenOnboarding,
  onLoadDemoStudent,
  onSelectTab,
}: ProfileViewProps) {
  const portfolio = getPortfolioTotals(state, stocks);
  const earnedBadges = BADGE_DEFINITIONS.filter(
    (b) => getBadgeProgress(b, state).unlocked
  );

  const initials = state.profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-8">
      {/* Student Profile Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {state.profile.avatarUrl ? (
              <img
                src={state.profile.avatarUrl}
                alt={`${state.profile.name} student avatar`}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-[#0B1B3B] text-white font-display text-2xl font-extrabold flex items-center justify-center shrink-0">
                {initials || 'FT'}
              </div>
            )}

            <div className="space-y-1">
              <p className="text-xs text-slate-500 font-medium">
                {state.profile.isDemo ? 'Demo Student Account' : 'Registered Student'} · Age {state.profile.age} · Joined {state.profile.joinedDate}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1B3B]">
                {state.profile.name}
              </h1>
              <p className="text-sm text-slate-600">
                Learning Goal: <strong className="text-[#0B1B3B]">{state.profile.goal}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="px-4 py-2.5 rounded-xl bg-[#0B1B3B] hover:bg-[#162B54] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors min-h-[44px] whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              {state.profile.isDemo ? 'Register Your Profile' : 'Edit / Switch Student'}
            </button>

            {!state.profile.isDemo && (
              <button
                type="button"
                onClick={onLoadDemoStudent}
                className="px-4 py-2.5 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-sm font-semibold inline-flex items-center gap-2 transition-colors min-h-[44px] whitespace-nowrap"
              >
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                Load Demo Student
              </button>
            )}
          </div>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500">Current Level</p>
            <p className="font-display text-lg font-bold text-[#0B1B3B] mt-0.5">
              Lvl {levelInfo.level} · {levelInfo.title}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Total XP Earned</p>
            <p className="font-mono text-lg font-bold text-amber-700 tabular-nums mt-0.5">
              {state.xp.toLocaleString('en-IN')} XP
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Completed Modules</p>
            <p className="font-mono text-lg font-bold text-emerald-700 tabular-nums mt-0.5">
              {state.completedModuleIds.length} / {MARKET_INSIGHTS.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Virtual Portfolio</p>
            <p className="font-mono text-lg font-bold text-[#0B1B3B] tabular-nums mt-0.5">
              {formatINR(portfolio.totalPortfolioValue)}
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Streak Tracker & Earned Badges */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Weekly Streak Tracker */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1B3B]">
                Weekly Streak Tracker
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Complete a lesson, quiz, or virtual trade each day to keep your flame alive.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-base font-bold text-amber-700 tabular-nums shrink-0">
              <Flame className="w-5 h-5 text-amber-500 fill-amber-400" aria-hidden="true" />
              {state.streak} days
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {WEEK_DAYS.map((day, idx) => {
              const active = state.weeklyActivity[idx];
              const isToday = idx === 6;
              return (
                <div
                  key={day}
                  className={`rounded-xl py-3 px-1 flex flex-col items-center justify-center gap-1.5 border ${
                    active
                      ? 'bg-amber-50 border-amber-200 text-amber-800'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <span className="text-[11px] font-semibold">{day}</span>
                  <Flame
                    className={`w-5 h-5 ${
                      active ? 'text-amber-500 fill-amber-400' : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[10px] font-medium">
                    {isToday ? 'Today' : active ? 'Done' : '—'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-slate-700">
              <strong className="text-[#0B1B3B]">Next Level Milestone:</strong>{' '}
              {levelInfo.xpNeededForNext} XP needed for Level {levelInfo.level + 1}
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-700 shrink-0 tabular-nums">
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" aria-hidden="true" />
              {levelInfo.progressPercent}%
            </span>
          </div>
        </div>

        {/* Earned Badges Summary */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1B3B]">
                Earned Badges ({earnedBadges.length})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Milestones unlocked through your FinLit Teen journey
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('leaderboard')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {earnedBadges.length === 0 ? (
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
              No badges unlocked yet. Complete your first lesson or make a virtual trade in the Paper-Trading Sandbox!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {earnedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="p-3.5 rounded-xl bg-amber-50/40 border border-amber-200 flex items-center gap-3"
                >
                  <span className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    {renderBadgeIcon(badge.iconName, 'w-5 h-5')}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#0B1B3B] truncate">
                      {badge.title}
                    </p>
                    <p className="text-xs text-slate-600 truncate">
                      {state.unlockedBadgeDates[badge.id] ?? 'Unlocked'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Completed Modules Tracker */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#0B1B3B]">
              Curriculum Checklist
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
          >
            Go to Market Basics
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {MARKET_INSIGHTS.map((mod) => {
            const done = state.completedModuleIds.includes(mod.id);
            return (
              <div
                key={mod.id}
                className="px-6 py-3.5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0B1B3B]">
                    {mod.number}. {mod.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {mod.category} · {mod.readMinutes} min · +{mod.xpReward} XP
                  </p>
                </div>
                {done ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Completed
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-400 shrink-0">
                    Not started
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

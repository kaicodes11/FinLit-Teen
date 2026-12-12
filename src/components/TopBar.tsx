import {
  Award,
  Flame,
  Home,
  LineChart,
  Swords,
  Trophy,
  User,
  Zap,
} from 'lucide-react';
import { ActiveTab, UserProfile } from '../types/finlit';
import { LevelInfo } from '../utils/finance';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  levelInfo: LevelInfo;
  xp: number;
  streak: number;
  profile: UserProfile;
  onOpenOnboarding: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; shortLabel: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'arena', label: 'Quiz Arena', shortLabel: 'Arena', icon: Swords },
  { id: 'trade', label: 'Paper Trade', shortLabel: 'Trade', icon: LineChart },
  { id: 'leaderboard', label: 'Leaderboard', shortLabel: 'Ranks', icon: Trophy },
  { id: 'profile', label: 'Profile', shortLabel: 'Profile', icon: User },
];

export function TopBar({
  activeTab,
  onSelectTab,
  levelInfo,
  xp,
  streak,
  profile,
  onOpenOnboarding,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 rounded-md"
        >
          <span className="w-7 h-7 rounded-lg bg-[#0B1B3B] flex items-center justify-center shrink-0" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2.5 12.5V9.5M6.5 12.5V7M10.5 12.5V4.5M14 12.5V2.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
              <circle cx="14" cy="2.5" r="1.5" fill="#F59E0B" />
            </svg>
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#0B1B3B]">
            FinLit Teen
          </span>
        </button>

        {/* Zone 2: Concise single-line desktop nav links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                  isActive
                    ? 'text-[#0B1B3B] font-semibold'
                    : 'text-slate-600 hover:text-[#0B1B3B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Persistent Level, XP, Daily Streak readout + Student switcher */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div
            className="flex items-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-medium text-[#0B1B3B] tabular-nums"
            aria-label={`Level ${levelInfo.level}, ${xp} XP, ${streak} day streak`}
          >
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Award className="w-4 h-4 text-[#0B1B3B] shrink-0" aria-hidden="true" />
              <span className="font-semibold">Lvl {levelInfo.level}</span>
            </span>

            <span className="text-slate-300 select-none" aria-hidden="true">·</span>

            <span className="inline-flex items-center gap-1 text-amber-700 font-semibold whitespace-nowrap">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" aria-hidden="true" />
              <span className="font-mono">{xp} XP</span>
            </span>

            <span className="text-slate-300 select-none" aria-hidden="true">·</span>

            <span className="inline-flex items-center gap-1 text-amber-700 font-semibold whitespace-nowrap">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" aria-hidden="true" />
              <span className="font-mono">{streak}d</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenOnboarding}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-[#0B1B3B] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-2 focus-visible:outline-emerald-600"
            title="Switch or register student profile"
          >
            <span className="max-w-[96px] truncate">{profile.name.split(' ')[0]}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export function MobileBottomNav({ activeTab, onSelectTab }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200"
    >
      <div className="grid grid-cols-5 h-full max-w-lg mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                isActive ? 'text-emerald-700' : 'text-slate-500 hover:text-[#0B1B3B]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} aria-hidden="true" />
              <span className={`text-[11px] leading-none whitespace-nowrap ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

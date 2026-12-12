import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Layers,
  Lock,
  Sprout,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import { BADGE_DEFINITIONS, PEER_STUDENTS } from '../data/market';
import { AppProgressState, BadgeDefinition } from '../types/finlit';

interface LeaderboardBadgesProps {
  state: AppProgressState;
}

export function getBadgeProgress(
  badge: BadgeDefinition,
  state: AppProgressState
): { current: number; target: number; unlocked: boolean } {
  let current = 0;
  switch (badge.metricKey) {
    case 'trades':
      current = state.trades.length;
      break;
    case 'streak':
      current = state.streak;
      break;
    case 'compoundingModule':
      current = state.completedModuleIds.includes('mod-compounding') ? 1 : 0;
      break;
    case 'dailyChallenge':
      current = state.dailyChallengeCompleted ? 1 : 0;
      break;
    case 'scenarios':
      current = state.completedScenarioIds.length;
      break;
    case 'diversified':
      current = state.holdings.length;
      break;
    case 'modules':
      current = state.completedModuleIds.length;
      break;
    case 'xp':
      current = state.xp;
      break;
  }

  const unlocked =
    Boolean(state.unlockedBadgeDates[badge.id]) || current >= badge.targetValue;
  return {
    current: Math.min(current, badge.targetValue),
    target: badge.targetValue,
    unlocked,
  };
}

export function renderBadgeIcon(iconName: BadgeDefinition['iconName'], className: string) {
  switch (iconName) {
    case 'trending-up':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'sprout':
      return <Sprout className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
  }
}

export function LeaderboardBadges({ state }: LeaderboardBadgesProps) {
  const [timeframe, setTimeframe] = useState<'weekly' | 'alltime'>('alltime');
  const [badgeFilter, setBadgeFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const unlockedBadgesCount = BADGE_DEFINITIONS.filter(
    (b) => getBadgeProgress(b, state).unlocked
  ).length;

  const rankedStudents = useMemo(() => {
    const userInitials = state.profile.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const userRow = {
      id: state.profile.id,
      name: state.profile.name,
      city: state.profile.city,
      age: state.profile.age,
      xp: state.xp,
      weeklyXp: state.weeklyXp,
      streak: state.streak,
      badgesCount: unlockedBadgesCount,
      initials: userInitials || 'ST',
      isCurrentUser: true,
    };

    const all = [
      ...PEER_STUDENTS.map((p) => ({ ...p, isCurrentUser: false })),
      userRow,
    ];

    all.sort((a, b) =>
      timeframe === 'weekly' ? b.weeklyXp - a.weeklyXp : b.xp - a.xp
    );

    return all;
  }, [state, timeframe, unlockedBadgesCount]);

  const userRank = rankedStudents.findIndex((s) => s.isCurrentUser) + 1;

  const filteredBadges = BADGE_DEFINITIONS.filter((b) => {
    const { unlocked } = getBadgeProgress(b, state);
    if (badgeFilter === 'unlocked') return unlocked;
    if (badgeFilter === 'locked') return !unlocked;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1B3B]">
            Leaderboard & Milestone Badges
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Learn alongside fellow Indian teens, climb the rankings with every lesson, and unlock permanent badges.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm font-medium text-[#0B1B3B] tabular-nums">
          <span>
            Your Rank:{' '}
            <strong className="font-mono text-emerald-700">#{userRank}</strong> of {rankedStudents.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span>
            Badges:{' '}
            <strong className="font-mono text-amber-700">
              {unlockedBadgesCount}/{BADGE_DEFINITIONS.length}
            </strong>
          </span>
        </div>
      </div>

      {/* Peer Leaderboard Section */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-amber-500" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0B1B3B]">
              Student Peer Rankings
            </h2>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setTimeframe('alltime')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[34px] ${
                timeframe === 'alltime'
                  ? 'bg-white text-[#0B1B3B] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1B3B]'
              }`}
            >
              All-Time XP
            </button>
            <button
              type="button"
              onClick={() => setTimeframe('weekly')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[34px] ${
                timeframe === 'weekly'
                  ? 'bg-white text-[#0B1B3B] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1B3B]'
              }`}
            >
              This Week
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500 font-semibold">
                <th className="py-3 px-6 w-16">Rank</th>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4 text-right">Streak</th>
                <th className="py-3 px-4 text-right hidden sm:table-cell">Badges</th>
                <th className="py-3 px-6 text-right">
                  {timeframe === 'weekly' ? 'Weekly XP' : 'Total XP'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {rankedStudents.map((student, idx) => {
                const rank = idx + 1;
                const displayXp = timeframe === 'weekly' ? student.weeklyXp : student.xp;
                return (
                  <tr
                    key={student.id}
                    className={
                      student.isCurrentUser
                        ? 'bg-emerald-50/70'
                        : 'hover:bg-slate-50/70 transition-colors'
                    }
                  >
                    <td className="py-3.5 px-6 font-mono font-bold tabular-nums">
                      <span
                        className={
                          rank === 1
                            ? 'text-amber-600'
                            : rank === 2
                              ? 'text-slate-600'
                              : rank === 3
                                ? 'text-amber-700'
                                : 'text-slate-400'
                        }
                      >
                        #{rank}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            student.isCurrentUser
                              ? 'bg-[#0B1B3B] text-white'
                              : 'bg-slate-100 text-[#0B1B3B]'
                          }`}
                        >
                          {student.initials}
                        </span>
                        <div>
                          <p className="font-semibold text-[#0B1B3B]">
                            {student.name}
                            {student.isCurrentUser && (
                              <span className="ml-2 text-xs font-semibold text-emerald-700">
                                (You)
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-slate-500">
                            {student.city} · Age {student.age}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-amber-700 font-semibold tabular-nums">
                      {student.streak}d
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-600 tabular-nums hidden sm:table-cell">
                      {student.badgesCount}
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono font-bold text-[#0B1B3B] tabular-nums">
                      {displayXp.toLocaleString('en-IN')} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Milestone Badges Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1B3B]">
              Unlockable Milestone Badges
            </h2>
            <p className="text-sm text-slate-600">
              Complete lessons, trade in the sandbox, and protect your streak to collect every badge.
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
            {(['all', 'unlocked', 'locked'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setBadgeFilter(f)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md capitalize transition-colors min-h-[34px] ${
                  badgeFilter === f
                    ? 'bg-white text-[#0B1B3B] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1B3B]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredBadges.map((badge) => {
            const { current, target, unlocked } = getBadgeProgress(badge, state);
            const pct = Math.min(100, Math.round((current / target) * 100));
            const earnedDate = state.unlockedBadgeDates[badge.id];

            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                  unlocked
                    ? 'border-amber-200 bg-amber-50/35'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        unlocked
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {renderBadgeIcon(badge.iconName, 'w-5 h-5')}
                    </span>

                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        Locked
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 font-medium">{badge.category}</p>
                    <h3 className="font-display text-base font-bold text-[#0B1B3B] mt-0.5">
                      {badge.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  {unlocked ? (
                    <p className="text-xs font-medium text-emerald-700">
                      Earned {earnedDate ?? 'Recently'}
                    </p>
                  ) : (
                    <>
                      <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums">
                        <span>Progress</span>
                        <span>
                          {current}/{target}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

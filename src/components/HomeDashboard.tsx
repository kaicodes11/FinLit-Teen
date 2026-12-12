import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Flame,
  RotateCcw,
  TrendingDown,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { DAILY_CHALLENGE_QUESTIONS, MARKET_INSIGHTS } from '../data/curriculum';
import {
  ActiveTab,
  AppProgressState,
  MarketInsightModule,
  StockCompany,
} from '../types/finlit';
import { formatINR, getPortfolioTotals, LevelInfo } from '../utils/finance';
import { InsightDrawer } from './InsightDrawer';

interface HomeDashboardProps {
  state: AppProgressState;
  stocks: StockCompany[];
  levelInfo: LevelInfo;
  onSelectTab: (tab: ActiveTab) => void;
  onCompleteModule: (moduleId: string, xpReward: number, title: string) => void;
  onCompleteDailyChallenge: (correctCount: number) => void;
  onOpenOnboarding: () => void;
}

export function HomeDashboard({
  state,
  stocks,
  levelInfo,
  onSelectTab,
  onCompleteModule,
  onCompleteDailyChallenge,
  onOpenOnboarding,
}: HomeDashboardProps) {
  const [activeModule, setActiveModule] = useState<MarketInsightModule | null>(null);

  // Daily 3-question rapid-fire quiz local state
  const [challengeOpen, setChallengeOpen] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [challengeFinished, setChallengeFinished] = useState(false);

  const totalModules = MARKET_INSIGHTS.length;
  const completedModulesCount = state.completedModuleIds.length;
  const curriculumPercent = Math.round((completedModulesCount / totalModules) * 100);
  const portfolio = getPortfolioTotals(state, stocks);

  const currentQuestion = DAILY_CHALLENGE_QUESTIONS[qIndex];

  const handleAnswerSelect = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextDailyQuestion = () => {
    if (qIndex < DAILY_CHALLENGE_QUESTIONS.length - 1) {
      setQIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setChallengeFinished(true);
      onCompleteDailyChallenge(correctCount);
    }
  };

  const handleStartOrResetDaily = () => {
    setChallengeOpen(true);
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setChallengeFinished(false);
  };

  const nextUnfinishedModule =
    MARKET_INSIGHTS.find((m) => !state.completedModuleIds.includes(m.id)) ??
    MARKET_INSIGHTS[0];

  return (
    <div className="space-y-8">
      {/* Section 1: Focal Anchor — Curriculum Progress & Level Milestone Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Welcome back, {state.profile.name} · Goal: {state.profile.goal}
                {state.profile.isDemo && (
                  <>
                    {' · '}
                    <button
                      type="button"
                      onClick={onOpenOnboarding}
                      className="text-emerald-700 hover:underline font-semibold"
                    >
                      Create your own profile
                    </button>
                  </>
                )}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1B3B]">
                Build real money instincts before your first paycheck
              </h1>
            </div>

            {/* Dual Progress Readout: Curriculum Completion + Next Level Milestone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
              <div className="space-y-2">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-semibold text-[#0B1B3B]">Curriculum Progress</span>
                  <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                    {curriculumPercent}% ({completedModulesCount}/{totalModules})
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                    style={{ width: `${curriculumPercent}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {completedModulesCount === totalModules
                    ? 'All 6 India Market Basics modules mastered!'
                    : `Up next: ${nextUnfinishedModule.title}`}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-semibold text-[#0B1B3B]">
                    Level {levelInfo.level} · {levelInfo.title}
                  </span>
                  <span className="font-mono font-semibold text-amber-700 tabular-nums">
                    {levelInfo.xpNeededForNext} XP to Lvl {levelInfo.level + 1}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-300"
                    style={{ width: `${levelInfo.progressPercent}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {state.streak}-day active streak · {state.xp} total XP earned
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setActiveModule(nextUnfinishedModule)}
                className="px-5 py-2.5 rounded-xl bg-[#0B1B3B] hover:bg-[#162B54] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors min-h-[44px] whitespace-nowrap"
              >
                Continue Learning
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('trade')}
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-[#0B1B3B] text-sm font-semibold inline-flex items-center gap-2 transition-colors min-h-[44px] whitespace-nowrap"
              >
                Open ₹10,000 Sandbox
                <ArrowUpRight className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-4 bg-slate-50/70 border-l border-slate-100 items-center justify-center p-6">
            <img
              src="/src/assets/images/hero_finlit_growth_1797081740387.jpg"
              alt="Ascending emerald and navy growth bars with Indian rupee motifs"
              referrerPolicy="no-referrer"
              className="w-full h-full max-h-60 object-contain rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Two-Column Action Row — Daily Challenge (3-Q Rapid-Fire) + Paper Portfolio Snapshot */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Daily Challenge Card */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-amber-700 inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-400" aria-hidden="true" />
                Daily Challenge · 3 Rapid-Fire Questions · +50 XP
              </p>
              <h2 className="font-display text-xl font-bold text-[#0B1B3B]">
                Today’s 60-Second Money Sprint
              </h2>
            </div>

            {state.dailyChallengeCompleted && !challengeOpen && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Done today
              </span>
            )}
          </div>

          {!challengeOpen ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Test your instincts on Nifty 50, monthly compounding, and smart spending in under a minute.
                Finish all 3 questions to lock in your daily streak and claim +50 XP.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
                <span className="text-xs text-slate-500 font-medium">
                  3 questions · Instant explanations · Beginner friendly
                </span>
                <button
                  type="button"
                  onClick={handleStartOrResetDaily}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors min-h-[44px] whitespace-nowrap"
                >
                  <Zap className="w-4 h-4 text-amber-300 fill-amber-300" aria-hidden="true" />
                  {state.dailyChallengeCompleted ? 'Replay Practice Sprint' : 'Start Daily Challenge (+50 XP)'}
                </button>
              </div>
            </div>
          ) : challengeFinished ? (
            <div className="p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-lg font-bold text-[#0B1B3B]">
                    Sprint Complete — {correctCount} / {DAILY_CHALLENGE_QUESTIONS.length} Correct
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5">
                    {correctCount === 3
                      ? 'Flawless run! Your financial instincts are sharp today.'
                      : 'Nice work! Reviewing explanations builds strong market memory.'}
                  </p>
                </div>
                <span className="font-mono text-base font-bold text-amber-700 tabular-nums shrink-0">
                  +50 XP
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStartOrResetDaily}
                  className="px-4 py-2 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-50 text-[#0B1B3B] text-xs font-semibold inline-flex items-center gap-1.5 min-h-[40px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab('arena')}
                  className="px-4 py-2 rounded-lg bg-[#0B1B3B] hover:bg-[#162B54] text-white text-xs font-semibold inline-flex items-center gap-1.5 min-h-[40px]"
                >
                  More in Quiz Arena
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>
                  Question {qIndex + 1} of {DAILY_CHALLENGE_QUESTIONS.length}
                </span>
                <div className="flex items-center gap-1.5">
                  {DAILY_CHALLENGE_QUESTIONS.map((q, idx) => (
                    <span
                      key={q.id}
                      className={`h-1.5 w-8 rounded-full ${
                        idx < qIndex
                          ? 'bg-emerald-600'
                          : idx === qIndex
                            ? 'bg-amber-400'
                            : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-base font-semibold text-[#0B1B3B] leading-snug">
                {currentQuestion.question}
              </p>

              <div className="space-y-2">
                {currentQuestion.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  let style =
                    'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-[#0B1B3B]';
                  if (selectedOption !== null) {
                    if (isCorrect) {
                      style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isPicked && !isCorrect) {
                      style = 'border-rose-500 bg-rose-50 text-rose-950';
                    } else {
                      style = 'border-slate-200 bg-white text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() => handleAnswerSelect(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 min-h-[44px] ${style}`}
                    >
                      <span>{opt}</span>
                      {selectedOption !== null && isCorrect && (
                        <span className="text-xs font-semibold text-emerald-700 shrink-0">Correct</span>
                      )}
                      {selectedOption !== null && isPicked && !isCorrect && (
                        <span className="text-xs font-semibold text-rose-700 shrink-0">Not quite</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextDailyQuestion}
                    className="px-4 py-2.5 rounded-lg bg-[#0B1B3B] hover:bg-[#162B54] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 min-h-[40px] whitespace-nowrap"
                  >
                    {qIndex < DAILY_CHALLENGE_QUESTIONS.length - 1 ? 'Next Question' : 'Finish & Claim +50 XP'}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Virtual Paper-Trading Portfolio Snapshot Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500 font-medium">Virtual ₹10,000 Sandbox</p>
              <h2 className="font-display text-lg font-bold text-[#0B1B3B]">
                Your Paper Portfolio
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('trade')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 whitespace-nowrap"
            >
              Trade now
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-1">
            <p className="font-mono text-3xl font-bold text-[#0B1B3B] tabular-nums">
              {formatINR(portfolio.totalPortfolioValue)}
            </p>
            <div className="flex items-center gap-2 text-sm font-medium tabular-nums">
              {portfolio.totalPnL >= 0 ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  +{formatINR(portfolio.totalPnL)} (+{portfolio.totalPnLPercent.toFixed(2)}%)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-rose-600 font-semibold">
                  <TrendingDown className="w-4 h-4" aria-hidden="true" />
                  {formatINR(portfolio.totalPnL)} ({portfolio.totalPnLPercent.toFixed(2)}%)
                </span>
              )}
              <span className="text-xs text-slate-500">overall</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-sm">
            <div>
              <p className="text-xs text-slate-500">Invested Holdings</p>
              <p className="font-mono font-semibold text-[#0B1B3B] tabular-nums mt-0.5">
                {formatINR(portfolio.holdingsValue)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Available Cash</p>
              <p className="font-mono font-semibold text-[#0B1B3B] tabular-nums mt-0.5">
                {formatINR(state.cashBalance)}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500 mb-2">
              {state.holdings.length > 0
                ? `Active Indian NSE holdings (${state.holdings.length})`
                : 'No holdings yet — buy your first virtual share risk-free'}
            </p>
            {state.holdings.length > 0 ? (
              <div className="space-y-2">
                {state.holdings.slice(0, 3).map((h) => {
                  const st = stocks.find((s) => s.symbol === h.symbol);
                  if (!st) return null;
                  const diff = (st.price - h.avgBuyPrice) * h.quantity;
                  return (
                    <div key={h.symbol} className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-[#0B1B3B]">
                        {st.symbol} <span className="text-slate-400 font-normal">× {h.quantity}</span>
                      </span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          diff >= 0 ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {diff >= 0 ? '+' : ''}
                        {formatINR(diff)}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onSelectTab('trade')}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B1B3B] text-xs font-semibold transition-colors min-h-[40px]"
              >
                Explore Tata Motors, Infosys, Zomato & more
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Market Basics & Insights (India-Tailored Jargon-Free Explainers) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1B3B]">
              Market Basics & Insights
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Bite-sized, jargon-free explainers built for Indian teenagers — click any topic to read and try its interactive tool.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
            {completedModulesCount} of {totalModules} modules completed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MARKET_INSIGHTS.map((mod) => {
            const isDone = state.completedModuleIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModule(mod)}
                className="group text-left rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {mod.number} · {mod.category} · {mod.readMinutes} min
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Done
                      </span>
                    ) : (
                      <span className="font-mono text-amber-700 font-semibold shrink-0">
                        +{mod.xpReward} XP
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0B1B3B] group-hover:text-emerald-700 transition-colors">
                    {mod.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B1B3B]">
                  <span className="inline-flex items-center gap-1.5 text-slate-600 group-hover:text-emerald-700 transition-colors">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    {mod.interactiveType === 'compounding'
                      ? 'Includes ₹500/mo Calculator'
                      : mod.interactiveType === 'budget'
                        ? 'Includes Pocket-Money Tool'
                        : 'Read Explainer'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Focused Lesson Modal / Drawer */}
      <InsightDrawer
        module={activeModule}
        isCompleted={activeModule ? state.completedModuleIds.includes(activeModule.id) : false}
        onClose={() => setActiveModule(null)}
        onCompleteModule={onCompleteModule}
      />
    </div>
  );
}

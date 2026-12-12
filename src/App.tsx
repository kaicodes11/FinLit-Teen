import { useCallback, useEffect, useState } from 'react';
import { HomeDashboard } from './components/HomeDashboard';
import { getBadgeProgress, LeaderboardBadges } from './components/LeaderboardBadges';
import { OnboardingModal } from './components/OnboardingModal';
import { PaperTradingSandbox } from './components/PaperTradingSandbox';
import { ProfileView } from './components/ProfileView';
import { QuizArena } from './components/QuizArena';
import { MobileBottomNav, TopBar } from './components/TopBar';
import { XPPopupLayer } from './components/XPPopupLayer';
import {
  BADGE_DEFINITIONS,
  createDemoStudentState,
  createNewStudentState,
  INITIAL_STOCKS,
} from './data/market';
import {
  ActiveTab,
  AppProgressState,
  LearningGoal,
  StockCompany,
  XPPopupEvent,
} from './types/finlit';
import { formatINR, getLevelInfo, stepStockPrices } from './utils/finance';

const STORAGE_KEY = 'finlit_teen_state_v1';

function loadInitialState(): AppProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppProgressState;
      if (parsed?.profile?.name && Array.isArray(parsed.holdings)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to pre-populated demo student state
  }
  return createDemoStudentState();
}

function syncUnlockedBadges(nextState: AppProgressState): {
  updated: AppProgressState;
  newlyUnlocked: string[];
} {
  const unlockedBadgeDates = { ...nextState.unlockedBadgeDates };
  const newlyUnlocked: string[] = [];

  for (const badge of BADGE_DEFINITIONS) {
    if (unlockedBadgeDates[badge.id]) continue;
    const { unlocked } = getBadgeProgress(badge, nextState);
    if (unlocked) {
      unlockedBadgeDates[badge.id] = 'Today';
      newlyUnlocked.push(badge.title);
    }
  }

  return {
    updated: { ...nextState, unlockedBadgeDates },
    newlyUnlocked,
  };
}

export default function App() {
  const [state, setState] = useState<AppProgressState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [stocks, setStocks] = useState<StockCompany[]>(INITIAL_STOCKS);
  const [isAutoSimulating, setIsAutoSimulating] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [popups, setPopups] = useState<XPPopupEvent[]>([]);

  // Persist student state locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Optional auto-tick simulated market movement
  useEffect(() => {
    if (!isAutoSimulating) return;
    const interval = window.setInterval(() => {
      setStocks((prev) => stepStockPrices(prev));
    }, 3000);
    return () => window.clearInterval(interval);
  }, [isAutoSimulating]);

  const triggerXPPopup = useCallback((amount: number, reason: string) => {
    const id = `xp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setPopups((prev) => [...prev.slice(-3), { id, amount, reason }]);
    window.setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }, 2800);
  }, []);

  const commitStateWithBadges = useCallback(
    (updater: (prev: AppProgressState) => AppProgressState) => {
      setState((prev) => {
        const draft = updater(prev);
        const { updated, newlyUnlocked } = syncUnlockedBadges(draft);
        if (newlyUnlocked.length > 0) {
          newlyUnlocked.forEach((badgeTitle) => {
            window.setTimeout(() => {
              triggerXPPopup(25, `Badge Unlocked: ${badgeTitle}`);
            }, 350);
          });
          return {
            ...updated,
            xp: updated.xp + newlyUnlocked.length * 25,
            weeklyXp: updated.weeklyXp + newlyUnlocked.length * 25,
          };
        }
        return updated;
      });
    },
    [triggerXPPopup]
  );

  const handleCompleteModule = useCallback(
    (moduleId: string, xpReward: number, title: string) => {
      if (state.completedModuleIds.includes(moduleId)) return;
      triggerXPPopup(xpReward, `Completed: ${title}`);
      commitStateWithBadges((prev) => {
        if (prev.completedModuleIds.includes(moduleId)) return prev;
        const nextActivity = [...prev.weeklyActivity];
        nextActivity[6] = true;
        return {
          ...prev,
          xp: prev.xp + xpReward,
          weeklyXp: prev.weeklyXp + xpReward,
          weeklyActivity: nextActivity,
          completedModuleIds: [...prev.completedModuleIds, moduleId],
        };
      });
    },
    [state.completedModuleIds, commitStateWithBadges, triggerXPPopup]
  );

  const handleCompleteDailyChallenge = useCallback(
    (correctCount: number) => {
      const reward = 50;
      triggerXPPopup(reward, `Daily Sprint (${correctCount}/3 correct)`);
      commitStateWithBadges((prev) => {
        const nextActivity = [...prev.weeklyActivity];
        nextActivity[6] = true;
        const shouldIncrementStreak = !prev.dailyChallengeCompleted && prev.streak < 14;
        return {
          ...prev,
          xp: prev.xp + reward,
          weeklyXp: prev.weeklyXp + reward,
          streak: shouldIncrementStreak ? prev.streak + 1 : prev.streak,
          weeklyActivity: nextActivity,
          dailyChallengeCompleted: true,
        };
      });
    },
    [commitStateWithBadges, triggerXPPopup]
  );

  const handleAwardQuizAnswer = useCallback(
    (xp: number, reason: string) => {
      triggerXPPopup(xp, reason);
      commitStateWithBadges((prev) => ({
        ...prev,
        xp: prev.xp + xp,
        weeklyXp: prev.weeklyXp + xp,
      }));
    },
    [commitStateWithBadges, triggerXPPopup]
  );

  const handleCompleteQuizPack = useCallback(
    (packId: string, packTitle: string) => {
      commitStateWithBadges((prev) => {
        if (prev.completedQuizPackIds.includes(packId)) return prev;
        triggerXPPopup(30, `Quiz Pack Finished: ${packTitle}`);
        return {
          ...prev,
          xp: prev.xp + 30,
          weeklyXp: prev.weeklyXp + 30,
          completedQuizPackIds: [...prev.completedQuizPackIds, packId],
        };
      });
    },
    [commitStateWithBadges, triggerXPPopup]
  );

  const handleCompleteScenario = useCallback(
    (scenarioId: string, xp: number, title: string) => {
      triggerXPPopup(xp, `Scenario: ${title}`);
      commitStateWithBadges((prev) => {
        const alreadySolved = prev.completedScenarioIds.includes(scenarioId);
        return {
          ...prev,
          xp: prev.xp + xp,
          weeklyXp: prev.weeklyXp + xp,
          completedScenarioIds: alreadySolved
            ? prev.completedScenarioIds
            : [...prev.completedScenarioIds, scenarioId],
        };
      });
    },
    [commitStateWithBadges, triggerXPPopup]
  );

  const handleExecuteTrade = useCallback(
    (
      symbol: string,
      type: 'BUY' | 'SELL',
      quantity: number
    ): { ok: boolean; message: string } => {
      const stock = stocks.find((s) => s.symbol === symbol);
      if (!stock || quantity <= 0) {
        return { ok: false, message: 'Invalid stock or share quantity.' };
      }

      const totalCost = Number((stock.price * quantity).toFixed(2));

      if (type === 'BUY') {
        if (totalCost > state.cashBalance) {
          return {
            ok: false,
            message: `Not enough virtual cash. You need ${formatINR(totalCost)} but have ${formatINR(state.cashBalance)}.`,
          };
        }

        const isFirstEverTrade = state.trades.length === 0;
        const tradeXp = isFirstEverTrade ? 40 : 15;
        triggerXPPopup(
          tradeXp,
          isFirstEverTrade ? 'First Virtual Trade!' : `Bought ${quantity} ${stock.symbol}`
        );

        commitStateWithBadges((prev) => {
          const existing = prev.holdings.find((h) => h.symbol === symbol);
          const nextHoldings = existing
            ? prev.holdings.map((h) => {
                if (h.symbol !== symbol) return h;
                const newQty = h.quantity + quantity;
                const newAvg =
                  (h.avgBuyPrice * h.quantity + stock.price * quantity) / newQty;
                return {
                  ...h,
                  quantity: newQty,
                  avgBuyPrice: Number(newAvg.toFixed(2)),
                };
              })
            : [
                ...prev.holdings,
                { symbol, quantity, avgBuyPrice: stock.price },
              ];

          return {
            ...prev,
            xp: prev.xp + tradeXp,
            weeklyXp: prev.weeklyXp + tradeXp,
            cashBalance: Number((prev.cashBalance - totalCost).toFixed(2)),
            holdings: nextHoldings,
            trades: [
              {
                id: `tr-${Date.now()}`,
                symbol: stock.symbol,
                companyName: stock.name,
                type: 'BUY',
                quantity,
                price: stock.price,
                total: totalCost,
                timestamp: 'Just now',
              },
              ...prev.trades,
            ],
          };
        });

        return {
          ok: true,
          message: `Bought ${quantity} ${quantity === 1 ? 'share' : 'shares'} of ${stock.symbol} at ${formatINR(stock.price)} each.`,
        };
      } else {
        const existing = state.holdings.find((h) => h.symbol === symbol);
        if (!existing || existing.quantity < quantity) {
          return {
            ok: false,
            message: `You only hold ${existing?.quantity ?? 0} shares of ${stock.symbol}.`,
          };
        }

        triggerXPPopup(15, `Sold ${quantity} ${stock.symbol}`);

        commitStateWithBadges((prev) => {
          const nextHoldings = prev.holdings
            .map((h) =>
              h.symbol === symbol ? { ...h, quantity: h.quantity - quantity } : h
            )
            .filter((h) => h.quantity > 0);

          return {
            ...prev,
            xp: prev.xp + 15,
            weeklyXp: prev.weeklyXp + 15,
            cashBalance: Number((prev.cashBalance + totalCost).toFixed(2)),
            holdings: nextHoldings,
            trades: [
              {
                id: `tr-${Date.now()}`,
                symbol: stock.symbol,
                companyName: stock.name,
                type: 'SELL',
                quantity,
                price: stock.price,
                total: totalCost,
                timestamp: 'Just now',
              },
              ...prev.trades,
            ],
          };
        });

        return {
          ok: true,
          message: `Sold ${quantity} ${quantity === 1 ? 'share' : 'shares'} of ${stock.symbol} for ${formatINR(totalCost)}.`,
        };
      }
    },
    [stocks, state.cashBalance, state.holdings, state.trades.length, commitStateWithBadges, triggerXPPopup]
  );

  const handleResetSandbox = useCallback(() => {
    setStocks(INITIAL_STOCKS);
    setState((prev) => ({
      ...prev,
      cashBalance: 10000,
      holdings: [],
      trades: [],
    }));
  }, []);

  const handleRegisterStudent = useCallback(
    (name: string, age: number, goal: LearningGoal) => {
      const fresh = createNewStudentState(name, age, goal);
      setState(fresh);
      setStocks(INITIAL_STOCKS);
      triggerXPPopup(50, `Welcome to FinLit Teen, ${name.split(' ')[0]}!`);
    },
    [triggerXPPopup]
  );

  const handleLoadDemoStudent = useCallback(() => {
    const demo = createDemoStudentState();
    setState(demo);
    setStocks(INITIAL_STOCKS);
    triggerXPPopup(20, 'Loaded Demo Student (Aarav)');
  }, [triggerXPPopup]);

  const levelInfo = getLevelInfo(state.xp);

  return (
    <div className="min-h-screen bg-white text-[#0B1B3B] flex flex-col">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        levelInfo={levelInfo}
        xp={state.xp}
        streak={state.streak}
        profile={state.profile}
        onOpenOnboarding={() => setOnboardingOpen(true)}
      />

      <XPPopupLayer popups={popups} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12">
        {activeTab === 'home' && (
          <HomeDashboard
            state={state}
            stocks={stocks}
            levelInfo={levelInfo}
            onSelectTab={setActiveTab}
            onCompleteModule={handleCompleteModule}
            onCompleteDailyChallenge={handleCompleteDailyChallenge}
            onOpenOnboarding={() => setOnboardingOpen(true)}
          />
        )}

        {activeTab === 'arena' && (
          <QuizArena
            state={state}
            onAwardQuizAnswer={handleAwardQuizAnswer}
            onCompleteQuizPack={handleCompleteQuizPack}
            onCompleteScenario={handleCompleteScenario}
          />
        )}

        {activeTab === 'trade' && (
          <PaperTradingSandbox
            state={state}
            stocks={stocks}
            isAutoSimulating={isAutoSimulating}
            onToggleAutoSimulate={() => setIsAutoSimulating((v) => !v)}
            onSimulateNextDay={() => setStocks((prev) => stepStockPrices(prev))}
            onExecuteTrade={handleExecuteTrade}
            onResetSandbox={handleResetSandbox}
          />
        )}

        {activeTab === 'leaderboard' && <LeaderboardBadges state={state} />}

        {activeTab === 'profile' && (
          <ProfileView
            state={state}
            stocks={stocks}
            levelInfo={levelInfo}
            onOpenOnboarding={() => setOnboardingOpen(true)}
            onLoadDemoStudent={handleLoadDemoStudent}
            onSelectTab={setActiveTab}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-slate-100 py-5 px-6 text-center text-xs text-slate-500">
        FinLit Teen · Personal finance & Indian stock-market basics for ages 13–18 · Paper-trading prices are simulated for educational practice only.
      </footer>

      <MobileBottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <OnboardingModal
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        currentProfile={state.profile}
        onRegisterStudent={handleRegisterStudent}
        onLoadDemoStudent={handleLoadDemoStudent}
      />
    </div>
  );
}

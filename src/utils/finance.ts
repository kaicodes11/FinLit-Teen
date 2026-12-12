import { AppProgressState, StockCompany } from '../types/finlit';

export function formatINR(amount: number, showDecimals = true): string {
  const abs = Math.abs(amount);
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(abs);
  return `${amount < 0 ? '-' : ''}₹${formatted}`;
}

export function formatCompactINR(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return formatINR(amount, false);
}

export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpNeededForNext: number;
  progressPercent: number;
}

const LEVEL_THRESHOLDS = [
  { level: 1, minXp: 0, title: 'Money Rookie' },
  { level: 2, minXp: 150, title: 'Smart Saver' },
  { level: 3, minXp: 350, title: 'Index Watcher' },
  { level: 4, minXp: 600, title: 'Market Explorer' },
  { level: 5, minXp: 900, title: 'Compounding Builder' },
  { level: 6, minXp: 1300, title: 'Portfolio Strategist' },
  { level: 7, minXp: 1800, title: 'Nifty Scholar' },
  { level: 8, minXp: 2400, title: 'Teen Finance Pro' },
];

export function getLevelInfo(xp: number): LevelInfo {
  let current = LEVEL_THRESHOLDS[0];
  let next = LEVEL_THRESHOLDS[1];

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i].minXp) {
      current = LEVEL_THRESHOLDS[i];
      next = LEVEL_THRESHOLDS[i + 1] ?? {
        level: current.level + 1,
        minXp: current.minXp + 700,
        title: 'Wealth Architect',
      };
    }
  }

  const span = Math.max(1, next.minXp - current.minXp);
  const xpIntoLevel = Math.max(0, xp - current.minXp);
  const xpNeededForNext = Math.max(0, next.minXp - xp);
  const progressPercent = Math.min(100, Math.round((xpIntoLevel / span) * 100));

  return {
    level: current.level,
    title: current.title,
    currentLevelXp: current.minXp,
    nextLevelXp: next.minXp,
    xpIntoLevel,
    xpNeededForNext,
    progressPercent,
  };
}

export interface SipYearPoint {
  year: number;
  invested: number;
  totalValue: number;
}

export function calculateSipSeries(
  monthlyAmount: number,
  annualRatePercent: number,
  years: number
): SipYearPoint[] {
  const monthlyRate = annualRatePercent / 100 / 12;
  const points: SipYearPoint[] = [];

  for (let y = 0; y <= years; y++) {
    const months = y * 12;
    const invested = monthlyAmount * months;
    let totalValue = invested;
    if (months > 0 && monthlyRate > 0) {
      totalValue =
        monthlyAmount *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate);
    }
    points.push({
      year: y,
      invested: Math.round(invested),
      totalValue: Math.round(totalValue),
    });
  }

  return points;
}

export function stepStockPrices(stocks: StockCompany[]): StockCompany[] {
  return stocks.map((stock) => {
    // Realistic mean-reverting random walk around openPrice with small upward drift
    const randomShock = (Math.random() - 0.485) * 2 * stock.volatility;
    const meanReversion = ((stock.openPrice - stock.price) / stock.openPrice) * 0.06;
    const pctChange = Math.max(-0.045, Math.min(0.045, randomShock + meanReversion));
    const nextPrice = Math.max(25, Number((stock.price * (1 + pctChange)).toFixed(2)));
    const nextHistory = [...stock.history.slice(-17), nextPrice];

    return {
      ...stock,
      price: nextPrice,
      history: nextHistory,
    };
  });
}

export function getPortfolioTotals(
  state: AppProgressState,
  stocks: StockCompany[]
): {
  holdingsValue: number;
  investedCost: number;
  totalPortfolioValue: number;
  totalPnL: number;
  totalPnLPercent: number;
  unrealizedPnL: number;
} {
  let holdingsValue = 0;
  let investedCost = 0;

  for (const holding of state.holdings) {
    const stock = stocks.find((s) => s.symbol === holding.symbol);
    if (!stock) continue;
    holdingsValue += stock.price * holding.quantity;
    investedCost += holding.avgBuyPrice * holding.quantity;
  }

  const totalPortfolioValue = state.cashBalance + holdingsValue;
  const totalPnL = totalPortfolioValue - 10000;
  const totalPnLPercent = (totalPnL / 10000) * 100;
  const unrealizedPnL = holdingsValue - investedCost;

  return {
    holdingsValue,
    investedCost,
    totalPortfolioValue,
    totalPnL,
    totalPnLPercent,
    unrealizedPnL,
  };
}

export type ActiveTab = 'home' | 'arena' | 'trade' | 'leaderboard' | 'profile';

export type LearningGoal =
  | 'Understand the Stock Market'
  | 'Learn Smart Saving'
  | 'Build Money Habits';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  goal: LearningGoal;
  isDemo: boolean;
  avatarUrl?: string;
  joinedDate: string;
}

export interface ModuleSection {
  heading: string;
  body: string;
  highlight?: string;
}

export interface MarketInsightModule {
  id: string;
  number: string;
  title: string;
  category: string;
  readMinutes: number;
  xpReward: number;
  summary: string;
  keyTakeaway: string;
  sections: ModuleSection[];
  interactiveType?: 'compounding' | 'budget' | 'nifty' | 'inflation';
  illustrationUrl?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
}

export interface QuizPack {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate';
  estimatedMinutes: number;
  questions: QuizQuestion[];
}

export interface ScenarioOption {
  id: string;
  label: string;
  outcome: 'best' | 'okay' | 'risky';
  xpReward: number;
  feedbackTitle: string;
  feedbackBody: string;
}

export interface MoneyScenario {
  id: string;
  title: string;
  contextTag: string;
  amountInvolved: string;
  situation: string;
  prompt: string;
  options: ScenarioOption[];
}

export interface StockCompany {
  symbol: string;
  name: string;
  sector: string;
  exchange: 'NSE';
  price: number;
  openPrice: number;
  previousClose: number;
  history: number[];
  volatility: number;
  whatTheyDo: string;
  teenFact: string;
}

export interface PortfolioHolding {
  symbol: string;
  quantity: number;
  avgBuyPrice: number;
}

export interface TradeRecord {
  id: string;
  symbol: string;
  companyName: string;
  type: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  total: number;
  timestamp: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  category: 'Learning' | 'Trading' | 'Consistency';
  iconName: 'trending-up' | 'flame' | 'sprout' | 'zap' | 'compass' | 'layers' | 'book-open' | 'award';
  targetValue: number;
  metricKey: 'trades' | 'streak' | 'compoundingModule' | 'dailyChallenge' | 'scenarios' | 'diversified' | 'modules' | 'xp';
}

export interface PeerStudent {
  id: string;
  name: string;
  city: string;
  age: number;
  xp: number;
  weeklyXp: number;
  streak: number;
  badgesCount: number;
  initials: string;
}

export interface XPPopupEvent {
  id: string;
  amount: number;
  reason: string;
}

export interface AppProgressState {
  profile: UserProfile;
  xp: number;
  weeklyXp: number;
  streak: number;
  weeklyActivity: boolean[]; // Mon..Sun (7 booleans)
  completedModuleIds: string[];
  completedQuizPackIds: string[];
  completedScenarioIds: string[];
  dailyChallengeCompleted: boolean;
  cashBalance: number;
  holdings: PortfolioHolding[];
  trades: TradeRecord[];
  unlockedBadgeDates: Record<string, string>;
}

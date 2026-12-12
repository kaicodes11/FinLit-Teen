import { MarketInsightModule, MoneyScenario, QuizPack, QuizQuestion } from '../types/finlit';

export const DAILY_CHALLENGE_QUESTIONS: QuizQuestion[] = [
  {
    id: 'dc-1',
    question: 'What does the Nifty 50 index track in India?',
    options: [
      'The 50 newest startup companies in Bengaluru',
      '50 of the largest, most actively traded Indian companies on the NSE',
      '50 government savings schemes run by the RBI',
      'Only 50 technology companies listed in Mumbai',
    ],
    correctIndex: 1,
    explanation:
      'Nifty 50 is the benchmark index of the National Stock Exchange (NSE), representing 50 major Indian companies across sectors like banking, IT, energy, and consumer goods.',
    xpReward: 15,
  },
  {
    id: 'dc-2',
    question: 'If you invest ₹500 every month via SIP and earn returns on both your savings and past returns, what is this called?',
    options: [
      'Inflation',
      'Compounding',
      'Brokerage',
      'Depreciation',
    ],
    correctIndex: 1,
    explanation:
      'Compounding happens when your money earns returns, and those returns start earning their own returns over time — making starting young a huge advantage.',
    xpReward: 15,
  },
  {
    id: 'dc-3',
    question: 'Which of these is a "Need" rather than a "Want" for a high-school student?',
    options: [
      'Limited-edition gaming skin',
      'School textbooks and exam registration fees',
      'Ordering cold coffee twice a day',
      'Upgrading to a new phone when the current one works fine',
    ],
    correctIndex: 1,
    explanation:
      'Needs cover essentials for education, health, and daily life. Wants are nice-to-have upgrades you can plan and save for after covering needs.',
    xpReward: 20,
  },
];

export const MARKET_INSIGHTS: MarketInsightModule[] = [
  {
    id: 'mod-nifty50',
    number: '01',
    title: 'What is Nifty 50?',
    category: 'Indian Markets',
    readMinutes: 3,
    xpReward: 30,
    summary: 'How India measures the overall health of its stock market using 50 heavyweight companies.',
    keyTakeaway:
      'Think of Nifty 50 like a Class Report Card for India’s top 50 listed companies — one number tells you how big Indian businesses are doing overall.',
    interactiveType: 'nifty',
    sections: [
      {
        heading: 'One Scorecard for 50 Giants',
        body: 'Imagine checking the scores of 50 different students every day just to know if the class did well. Instead, teachers look at the class average. Nifty 50 does the exact same thing for the National Stock Exchange (NSE) by tracking 50 major Indian companies like HDFC Bank, Reliance, TCS, Infosys, and Tata Motors.',
      },
      {
        heading: 'Why Teens Hear About It on the News',
        body: 'When headlines say "Nifty crossed 24,500 today", it means the combined weighted value of those 50 companies rose. It does not mean every single stock went up, just that the heavyweight basket moved higher overall.',
        highlight: 'NSE reviews the Nifty 50 list twice a year so weaker companies can be replaced by stronger growing ones.',
      },
    ],
  },
  {
    id: 'mod-compounding',
    number: '02',
    title: 'Compounding with ₹500/month',
    category: 'Wealth Building',
    readMinutes: 4,
    xpReward: 35,
    summary: 'See how a small monthly pocket-money habit snowballs when you give it time to grow.',
    keyTakeaway:
      'Starting small at age 16 often beats starting big at age 28 because time does the heaviest lifting in compounding.',
    interactiveType: 'compounding',
    illustrationUrl: '/src/assets/images/module_compounding_tree_1797081745481.jpg',
    sections: [
      {
        heading: 'The Snowball Effect in Rupees',
        body: 'Simple interest only pays you on the original amount you put in. Compounding pays you returns on your original rupees PLUS every rupee of growth you earned earlier. In the first few years it feels slow, then the curve bends sharply upward.',
      },
      {
        heading: 'Try the Live ₹500/Month Calculator Below',
        body: 'Adjust the monthly saving amount, years invested, and annual return rate to watch how much of your future corpus comes from your own deposits versus pure compounding growth.',
      },
    ],
  },
  {
    id: 'mod-needs-wants',
    number: '03',
    title: 'Needs vs. Wants: Teen 50-30-20',
    category: 'Smart Saving',
    readMinutes: 3,
    xpReward: 30,
    summary: 'A zero-guilt system to split pocket money, birthday cash, and festival shagun without feeling broke.',
    keyTakeaway:
      'Good budgeting does not mean never buying snacks or games — it means paying your future self first so you enjoy your spending guilt-free.',
    interactiveType: 'budget',
    sections: [
      {
        heading: 'Adapt the 50-30-20 Rule for School & College',
        body: 'Adults spend 50% on rent and bills, which teens usually do not pay yet. For Indian teens managing pocket money or allowance, a practical split is 40% Essentials (travel, stationery, canteen), 30% Fun & Wants (movies, outings, hobbies), and 30% Savings & Future Goals.',
      },
      {
        heading: 'The 48-Hour Pause Trick',
        body: 'Before buying a trendy hoodie or in-game bundle during an online sale, wait 48 hours. If you still genuinely want it two days later and it fits your Fun bucket, buy it happily.',
      },
    ],
  },
  {
    id: 'mod-how-stocks-work',
    number: '04',
    title: 'How Stocks Actually Work',
    category: 'Stock Basics',
    readMinutes: 4,
    xpReward: 30,
    summary: 'When you buy 1 share of a company, what do you really own — and why does its price move every second?',
    keyTakeaway:
      'A stock is not a lottery ticket or a line on a screen; it is a tiny ownership slice of a real business making real products.',
    sections: [
      {
        heading: 'Owning a Slice of the Pizza',
        body: 'Suppose your friend starts a popular dosa cart worth ₹1,00,000 and divides ownership into 1,000 equal shares of ₹100 each. If you buy 10 shares for ₹1,000, you own 1% of the business. If the dosa cart opens 5 new branches and profits triple, other people will happily pay much more than ₹100 for your shares.',
      },
      {
        heading: 'Why Prices Move Every Minute on NSE & BSE',
        body: 'Stock exchanges work like giant digital auctions. When more people want to buy a company because its sales are growing, the price climbs. When more people want to sell due to weak results or fear, the price drops.',
        highlight: 'In India, SEBI (Securities and Exchange Board of India) acts as the strict referee protecting investors.',
      },
    ],
  },
  {
    id: 'mod-inflation',
    number: '05',
    title: 'Inflation: Why ₹100 Buys Less',
    category: 'Money Habits',
    readMinutes: 3,
    xpReward: 30,
    summary: 'Why keeping all your cash inside a piggy bank quietly shrinks what you can buy in the future.',
    keyTakeaway:
      'If prices rise 6% a year and your piggy bank earns 0%, your money loses purchasing power every single year.',
    interactiveType: 'inflation',
    sections: [
      {
        heading: 'The Samosa & Movie Ticket Test',
        body: 'Ask your parents what a plate of samosas or a multiplex movie ticket cost 15 years ago. A ₹100 note still says ₹100 on it, yet it buys fewer snacks today because everyday prices climb gradually — that steady price rise is inflation.',
      },
      {
        heading: 'Beating Inflation Over Time',
        body: 'Savings accounts keep emergency cash safe and accessible, usually earning 2.5% to 4%. For long-term goals 5+ years away, people learn about diversified investments that aim to grow faster than inflation.',
      },
    ],
  },
  {
    id: 'mod-hype-fundamentals',
    number: '06',
    title: 'Spotting Hype vs. Fundamentals',
    category: 'Smart Investing',
    readMinutes: 4,
    xpReward: 35,
    summary: 'How to filter out viral social-media stock tips and look at actual business strength instead.',
    keyTakeaway:
      'Before believing a "guaranteed 2x" reel or forward, ask three basic questions: Does the company make real profit, is debt under control, and do customers actually love its product?',
    sections: [
      {
        heading: 'Red Flags of Stock Hype',
        body: 'Beware of anonymous Telegram groups, flashy reels promising "double your money in 15 days", or penny stocks that suddenly spike with zero business news. Real businesses take quarters and years to grow profits.',
      },
      {
        heading: 'The 3-Point Teen Fundamental Check',
        body: '1. Revenue Growth: Are more customers buying their products every year? 2. Profitability: After paying salaries and costs, does the company actually keep profit? 3. Track Record: Has leadership stayed transparent and reliable over time?',
        highlight: 'Use the Paper-Trading Sandbox in FinLit Teen to test your ideas safely with virtual ₹10,000 before ever risking real money as an adult.',
      },
    ],
  },
];

export const QUIZ_PACKS: QuizPack[] = [
  {
    id: 'pack-stock-101',
    title: 'Indian Stock Market 101',
    topic: 'Exchanges, Shares & SEBI',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    questions: [
      {
        id: 'q-s1',
        question: 'Which regulator oversees and protects investors in the Indian stock market?',
        options: ['ISRO', 'SEBI', 'TRAI', 'BCCI'],
        correctIndex: 1,
        explanation:
          'SEBI (Securities and Exchange Board of India) regulates stock exchanges, brokers, and mutual funds to keep markets fair and transparent.',
        xpReward: 25,
      },
      {
        id: 'q-s2',
        question: 'What are India’s two primary stock exchanges?',
        options: [
          'NSE and BSE',
          'UPI and NEFT',
          'SBI and HDFC',
          'NYSE and NASDAQ',
        ],
        correctIndex: 0,
        explanation:
          'The National Stock Exchange (NSE, home of Nifty 50) and the Bombay Stock Exchange (BSE, home of Sensex) are India’s two major stock exchanges.',
        xpReward: 25,
      },
      {
        id: 'q-s3',
        question: 'If you own shares of Infosys and the company shares part of its profit with shareholders, that payout is called a:',
        options: ['Brokerage fee', 'Dividend', 'EMI', 'Tax deduction'],
        correctIndex: 1,
        explanation:
          'A dividend is a portion of a company’s profits distributed back to its shareholders — usually per share owned.',
        xpReward: 25,
      },
      {
        id: 'q-s4',
        question: 'Why do experienced investors spread money across different sectors like Banking, IT, and Auto?',
        options: [
          'To pay more brokerage fees',
          'Because diversification reduces the risk of one sector hurting your entire portfolio',
          'Because NSE forces everyone to buy 5 stocks',
          'To guarantee no stock ever drops',
        ],
        correctIndex: 1,
        explanation:
          'Diversification means not putting all your eggs in one basket. If one sector slows down, stronger sectors can cushion your portfolio.',
        xpReward: 25,
      },
    ],
  },
  {
    id: 'pack-saving-upi',
    title: 'Smart Saving & UPI Safety',
    topic: 'Pocket Money & Digital Hygiene',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    questions: [
      {
        id: 'q-u1',
        question: 'Someone sends you a UPI "Collect Request" saying you must enter your UPI PIN to RECEIVE ₹1,500 prize money. What is true?',
        options: [
          'Entering your PIN helps receive the money faster',
          'You NEVER need to enter your UPI PIN to receive money — it is a scam',
          'It is safe if the message has a bank logo',
          'Only enter your PIN if the amount is under ₹2,000',
        ],
        correctIndex: 1,
        explanation:
          'Your UPI PIN is strictly for SENDING money out of your account. Anyone asking for your PIN or QR scan to "receive" cash is running a fraud.',
        xpReward: 25,
      },
      {
        id: 'q-u2',
        question: 'What is the smartest first step right after receiving ₹2,000 birthday money?',
        options: [
          'Spend everything quickly before prices go up',
          'Set aside your savings goal portion first, then budget the rest for fun',
          'Lend all of it to a stranger online for 50% weekly return',
          'Keep buying tiny impulse items until it runs out',
        ],
        correctIndex: 1,
        explanation:
          '"Pay yourself first" means saving a set slice immediately before spending — making goals like a new bike or laptop effortless to reach.',
        xpReward: 25,
      },
      {
        id: 'q-u3',
        question: 'What is an emergency fund designed for?',
        options: [
          'Flash sales on sneakers',
          'Unexpected essential expenses like urgent repairs or medical needs',
          'Day-trading risky rumours',
          'Paying for concert VIP passes',
        ],
        correctIndex: 1,
        explanation:
          'An emergency fund is safe, easily accessible money reserved purely for genuine surprises so you never fall into debt.',
        xpReward: 25,
      },
    ],
  },
  {
    id: 'pack-compounding',
    title: 'Compounding & Inflation Lab',
    topic: 'Time Value of Money',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    questions: [
      {
        id: 'q-c1',
        question: 'Using the Rule of 72, roughly how many years does money take to double at a 12% annual return?',
        options: ['12 years', '6 years', '9 years', '3 years'],
        correctIndex: 1,
        explanation:
          'Rule of 72: Divide 72 by the annual return rate. 72 ÷ 12 = 6 years! It is a handy mental shortcut to estimate doubling time.',
        xpReward: 30,
      },
      {
        id: 'q-c2',
        question: 'If inflation is 6% a year and cash sitting in a drawer earns 0%, what happens to your purchasing power over 5 years?',
        options: [
          'It stays identical',
          'It quietly shrinks because everyday items cost more',
          'It doubles automatically',
          'It turns into compound interest',
        ],
        correctIndex: 1,
        explanation:
          'Even though the rupee note still shows the same number, rising prices mean the same cash buys noticeably fewer goods over time.',
        xpReward: 30,
      },
      {
        id: 'q-c3',
        question: 'Aarav invests ₹500/month from age 16 to 26 (10 years). Kabir starts later and invests ₹500/month from age 26 to 36 (10 years). Assuming the same return, whose money grows larger by age 45?',
        options: [
          'Both end up with the exact same rupee amount',
          'Aarav’s corpus grows much larger because his rupees compounded for 10 extra years',
          'Kabir’s grows larger because he started later',
          'Neither earns compounding after age 30',
        ],
        correctIndex: 1,
        explanation:
          'Time in the market is compounding’s superpower. Even with identical total deposits, starting 10 years earlier can more than double the final wealth.',
        xpReward: 30,
      },
    ],
  },
];

export const MONEY_SCENARIOS: MoneyScenario[] = [
  {
    id: 'sc-whatsapp-tip',
    title: 'The Viral "Double by Friday" Stock Tip',
    contextTag: 'Hype vs. Fundamentals',
    amountInvolved: '₹2,500 saved',
    situation:
      'A friend forwards a slick Instagram reel claiming an unknown ₹18 penny stock will jump 200% by Friday because of a "secret announcement". You have ₹2,500 saved from tutoring.',
    prompt: 'What would you do?',
    options: [
      {
        id: 'opt-1',
        label: 'Ignore the tip, check whether the business has real profits, and keep studying fundamentals.',
        outcome: 'best',
        xpReward: 40,
        feedbackTitle: 'Sharp Critical Thinking!',
        feedbackBody:
          'Viral "guaranteed double" tips are classic pump-and-dump traps where promoters exit right as new buyers rush in. Checking real financials always protects your capital.',
      },
      {
        id: 'opt-2',
        label: 'Put half your savings (₹1,250) in just in case the reel turns out to be right.',
        outcome: 'okay',
        xpReward: 15,
        feedbackTitle: 'Still High Unnecessary Risk',
        feedbackBody:
          'Sizing down is better than going all-in, but risking ₹1,250 on an unverified rumour is still gambling rather than investing. Never invest in a company you cannot explain.',
      },
      {
        id: 'opt-3',
        label: 'Invest all ₹2,500 immediately before the price goes up tomorrow morning.',
        outcome: 'risky',
        xpReward: 10,
        feedbackTitle: 'Watch Out for FOMO!',
        feedbackBody:
          'Fear Of Missing Out (FOMO) is the fastest way to lose hard-earned savings. Urgency ("buy before Friday!") is one of the biggest red flags of financial scams.',
      },
    ],
  },
  {
    id: 'sc-sneaker-sale',
    title: 'Midnight Festive Sale vs. Laptop Goal',
    contextTag: 'Needs vs. Wants',
    amountInvolved: '₹3,600 goal fund',
    situation:
      'You have saved ₹3,600 toward a ₹8,000 mechanical keyboard & coding course bundle. Suddenly, a 2-hour festive flash sale drops trendy sneakers from ₹4,800 to ₹3,299 ("31% OFF!"). Your current shoes are still comfortable.',
    prompt: 'What would you do?',
    options: [
      {
        id: 'opt-1',
        label: 'Remember you are not "saving ₹1,500" — you would be spending ₹3,299. Stick to your goal fund.',
        outcome: 'best',
        xpReward: 40,
        feedbackTitle: 'Master of Impulse Control!',
        feedbackBody:
          'A discount on something you did not plan to buy is still an expense, not a saving. Protecting your bigger goal puts you miles ahead.',
      },
      {
        id: 'opt-2',
        label: 'Close the app, apply the 48-hour rule, and review your monthly Fun budget first.',
        outcome: 'best',
        xpReward: 35,
        feedbackTitle: 'Smart Habit in Action!',
        feedbackBody:
          'Pausing breaks the urgency timer designed by shopping apps. Even if the flash sale ends, festive discounts return every few weeks.',
      },
      {
        id: 'opt-3',
        label: 'Buy the sneakers right now because 31% off is too good to miss.',
        outcome: 'risky',
        xpReward: 10,
        feedbackTitle: 'Flash-Sale Trap!',
        feedbackBody:
          'Countdown timers trigger impulse buying. Spending 91% of your goal fund resets months of patient saving for shoes you did not urgently need.',
      },
    ],
  },
  {
    id: 'sc-market-dip',
    title: 'Your Paper-Trade Stock Drops 5% Today',
    contextTag: 'Emotional Discipline',
    amountInvolved: '₹4,500 virtual holding',
    situation:
      'In your FinLit Teen simulator, you bought 3 shares of a strong blue-chip company after reading its steady business profile. Today the broader market dips and your stock is down 5% (-₹225). No major negative news hit the company itself.',
    prompt: 'What would you do?',
    options: [
      {
        id: 'opt-1',
        label: 'Check if the company’s core business actually changed — if not, stay calm and avoid panic selling.',
        outcome: 'best',
        xpReward: 40,
        feedbackTitle: 'Calm Investor Mindset!',
        feedbackBody:
          'Daily 2%–5% swings are completely normal in equities. Long-term investors focus on whether the business fundamentals changed, not daily red candles.',
      },
      {
        id: 'opt-2',
        label: 'Panic-sell immediately at a loss so you do not have to look at red numbers.',
        outcome: 'risky',
        xpReward: 10,
        feedbackTitle: 'Selling Low Locks In Losses',
        feedbackBody:
          'Reacting emotionally to a routine market dip turns a temporary paper fluctuation into a permanent loss. Always separate market noise from real company trouble.',
      },
      {
        id: 'opt-3',
        label: 'Stop tracking the portfolio forever and delete the watchlist.',
        outcome: 'okay',
        xpReward: 15,
        feedbackTitle: 'Review Periodically, Not Emotionally',
        feedbackBody:
          'Avoid obsessing over minute-by-minute prices, yet still review your holdings calmly once a month to learn why companies move.',
      },
    ],
  },
  {
    id: 'sc-diwali-shagun',
    title: 'Splitting ₹5,000 Festival Shagun',
    contextTag: 'Smart Allocation',
    amountInvolved: '₹5,000 received',
    situation:
      'Relatives gifted you ₹5,000 during the festive season. You want to enjoy a movie night with friends (₹800), save for a guitar (₹6,000 total), and start building a long-term habit with your parents’ help.',
    prompt: 'What would you do?',
    options: [
      {
        id: 'opt-1',
        label: 'Allocate ₹1,000 for friends/fun, ₹2,500 into your Guitar Goal jar, and ₹1,500 into long-term savings.',
        outcome: 'best',
        xpReward: 40,
        feedbackTitle: 'Balanced Bucket Strategy!',
        feedbackBody:
          'You enjoy today with your friends, make a massive leap toward your guitar, AND strengthen your long-term savings habit all at once.',
      },
      {
        id: 'opt-2',
        label: 'Save all ₹5,000 and skip the movie night so you feel super strict.',
        outcome: 'okay',
        xpReward: 25,
        feedbackTitle: 'Disciplined, Yet Keep It Sustainable',
        feedbackBody:
          'Saving 100% sounds heroic, though overly strict rules often lead to burnout later. Leaving a planned slice for fun makes healthy money habits stick for life.',
      },
      {
        id: 'opt-3',
        label: 'Treat the entire group to expensive snacks and shopping until the ₹5,000 finishes.',
        outcome: 'risky',
        xpReward: 10,
        feedbackTitle: 'Lifestyle Creep Alert!',
        feedbackBody:
          'Treating friends occasionally is great, but spending windfalls completely leaves nothing toward your own dreams like that guitar.',
      },
    ],
  },
];

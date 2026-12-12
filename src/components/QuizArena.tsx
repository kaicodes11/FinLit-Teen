import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { MONEY_SCENARIOS, QUIZ_PACKS } from '../data/curriculum';
import { AppProgressState, QuizPack } from '../types/finlit';

interface QuizArenaProps {
  state: AppProgressState;
  onAwardQuizAnswer: (xp: number, reason: string) => void;
  onCompleteQuizPack: (packId: string, packTitle: string) => void;
  onCompleteScenario: (scenarioId: string, xp: number, title: string) => void;
}

export function QuizArena({
  state,
  onAwardQuizAnswer,
  onCompleteQuizPack,
  onCompleteScenario,
}: QuizArenaProps) {
  const [arenaMode, setArenaMode] = useState<'quizzes' | 'scenarios'>('quizzes');

  // Quiz Pack active state
  const [activePack, setActivePack] = useState<QuizPack>(QUIZ_PACKS[0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [packScore, setPackScore] = useState(0);
  const [packCompleted, setPackCompleted] = useState(false);

  // Scenario active state
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [selectedScenarioOptId, setSelectedScenarioOptId] = useState<string | null>(null);

  const currentQ = activePack.questions[questionIndex];
  const currentScenario = MONEY_SCENARIOS[activeScenarioIdx];
  const pickedScenarioOption = currentScenario.options.find(
    (o) => o.id === selectedScenarioOptId
  );

  const handleSelectPack = (pack: QuizPack) => {
    setActivePack(pack);
    setQuestionIndex(0);
    setSelectedOption(null);
    setPackScore(0);
    setPackCompleted(false);
  };

  const handleAnswerQuestion = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQ.correctIndex) {
      setPackScore((prev) => prev + 1);
      onAwardQuizAnswer(currentQ.xpReward, 'Correct quiz answer');
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex < activePack.questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setPackCompleted(true);
      onCompleteQuizPack(activePack.id, activePack.title);
    }
  };

  const handleSelectScenario = (index: number) => {
    setActiveScenarioIdx(index);
    setSelectedScenarioOptId(null);
  };

  const handlePickScenarioOption = (optionId: string) => {
    if (selectedScenarioOptId !== null) return;
    setSelectedScenarioOptId(optionId);
    const chosen = currentScenario.options.find((o) => o.id === optionId);
    if (chosen) {
      onCompleteScenario(currentScenario.id, chosen.xpReward, currentScenario.title);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Segmented Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1B3B]">
            Quiz & Scenario Arena
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Practice Indian stock-market fundamentals and test your real-world teen money decisions to earn XP.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Arena activity type"
          className="inline-flex items-center p-1 bg-slate-100 rounded-xl self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={arenaMode === 'quizzes'}
            onClick={() => setArenaMode('quizzes')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[40px] ${
              arenaMode === 'quizzes'
                ? 'bg-white text-[#0B1B3B] shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3B]'
            }`}
          >
            Concept Quizzes ({QUIZ_PACKS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={arenaMode === 'scenarios'}
            onClick={() => setArenaMode('scenarios')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[40px] ${
              arenaMode === 'scenarios'
                ? 'bg-white text-[#0B1B3B] shadow-xs'
                : 'text-slate-600 hover:text-[#0B1B3B]'
            }`}
          >
            What Would You Do? ({MONEY_SCENARIOS.length})
          </button>
        </div>
      </div>

      {arenaMode === 'quizzes' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Topic Pack Picker */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-bold text-slate-500">
              Choose a Quiz Pack
            </h2>
            {QUIZ_PACKS.map((pack) => {
              const isSelected = activePack.id === pack.id;
              const isDone = state.completedQuizPackIds.includes(pack.id);
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => handleSelectPack(pack)}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors ${
                    isSelected
                      ? 'border-[#0B1B3B] bg-[#0B1B3B] text-white'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-[#0B1B3B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                      {pack.difficulty} · {pack.questions.length} Qs · {pack.estimatedMinutes} min
                    </span>
                    {isDone && (
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isSelected ? 'text-emerald-300' : 'text-emerald-700'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Done
                      </span>
                    )}
                  </div>
                  <p className="font-display text-base font-bold mt-1.5">{pack.title}</p>
                  <p className={`text-xs mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                    {pack.topic}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Question Stage */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            {packCompleted ? (
              <div className="py-6 text-center space-y-5 max-w-md mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-emerald-700">
                    Quiz Pack Complete
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-[#0B1B3B]">
                    You scored {packScore} out of {activePack.questions.length}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {packScore === activePack.questions.length
                      ? 'Perfect score! You nailed every concept in this module.'
                      : 'Great progress! Every explanation reviewed strengthens your financial intuition.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectPack(activePack)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#0B1B3B] text-sm font-semibold inline-flex items-center gap-2 min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Retry Pack
                  </button>
                  <button
                    type="button"
                    onClick={() => setArenaMode('scenarios')}
                    className="px-5 py-2.5 rounded-xl bg-[#0B1B3B] hover:bg-[#162B54] text-white text-sm font-semibold inline-flex items-center gap-2 min-h-[44px]"
                  >
                    Try Real-World Scenarios
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      {activePack.title} · Question {questionIndex + 1} of {activePack.questions.length}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-700 tabular-nums">
                    <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" aria-hidden="true" />
                    +{currentQ.xpReward} XP per correct answer
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                    style={{
                      width: `${((questionIndex + (selectedOption !== null ? 1 : 0)) / activePack.questions.length) * 100}%`,
                    }}
                  />
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1B3B] leading-snug">
                  {currentQ.question}
                </h3>

                <div className="space-y-3">
                  {currentQ.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;
                    const letter = String.fromCharCode(65 + idx);

                    let btnClasses =
                      'border-slate-200 bg-white hover:border-emerald-500 hover:bg-slate-50 text-[#0B1B3B]';
                    if (selectedOption !== null) {
                      if (isCorrect) {
                        btnClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (isPicked && !isCorrect) {
                        btnClasses = 'border-rose-500 bg-rose-50 text-rose-950';
                      } else {
                        btnClasses = 'border-slate-200 bg-white text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={selectedOption !== null}
                        onClick={() => handleAnswerQuestion(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 min-h-[52px] ${btnClasses}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="font-mono text-xs font-semibold opacity-70 mt-0.5 shrink-0">
                            {letter}.
                          </span>
                          <span className="text-sm sm:text-[15px] leading-snug">{opt}</span>
                        </div>
                        {selectedOption !== null && isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            Correct
                          </span>
                        )}
                        {selectedOption !== null && isPicked && !isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            Incorrect
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div
                    className={`p-5 rounded-xl border space-y-4 ${
                      selectedOption === currentQ.correctIndex
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-rose-50/60 border-rose-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p
                          className={`text-sm font-bold ${
                            selectedOption === currentQ.correctIndex
                              ? 'text-emerald-900'
                              : 'text-rose-900'
                          }`}
                        >
                          {selectedOption === currentQ.correctIndex
                            ? `Spot on! +${currentQ.xpReward} XP earned`
                            : 'Not quite — here is why:'}
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {currentQ.explanation}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="px-5 py-2.5 rounded-xl bg-[#0B1B3B] hover:bg-[#162B54] text-white text-sm font-semibold inline-flex items-center gap-2 min-h-[44px]"
                      >
                        {questionIndex < activePack.questions.length - 1
                          ? 'Next Question'
                          : 'See Final Score'}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        /* Real-World Teen Money Scenarios ("What Would You Do?") */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Scenario selector list */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-bold text-slate-500">
              Real-World Teen Situations
            </h2>
            {MONEY_SCENARIOS.map((sc, idx) => {
              const isSelected = idx === activeScenarioIdx;
              const isDone = state.completedScenarioIds.includes(sc.id);
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors ${
                    isSelected
                      ? 'border-[#0B1B3B] bg-[#0B1B3B] text-white'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-[#0B1B3B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                      {sc.contextTag} · {sc.amountInvolved}
                    </span>
                    {isDone && (
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isSelected ? 'text-emerald-300' : 'text-emerald-700'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Solved
                      </span>
                    )}
                  </div>
                  <p className="font-display text-base font-bold mt-1.5">{sc.title}</p>
                </button>
              );
            })}
          </div>

          {/* Scenario active stage */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-4 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Compass className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                {currentScenario.contextTag} · Stake: {currentScenario.amountInvolved}
              </span>
              <span className="font-mono font-semibold text-amber-700">Up to +40 XP</span>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1B3B]">
                {currentScenario.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
                {currentScenario.situation}
              </p>
              <p className="font-display text-sm font-bold text-[#0B1B3B] pt-1">
                {currentScenario.prompt}
              </p>
            </div>

            <div className="space-y-3">
              {currentScenario.options.map((opt) => {
                const isPicked = selectedScenarioOptId === opt.id;
                let style =
                  'border-slate-200 bg-white hover:border-emerald-500 hover:bg-slate-50 text-[#0B1B3B]';
                if (selectedScenarioOptId !== null) {
                  if (isPicked) {
                    if (opt.outcome === 'best') {
                      style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (opt.outcome === 'okay') {
                      style = 'border-amber-500 bg-amber-50 text-amber-950 font-semibold';
                    } else {
                      style = 'border-rose-500 bg-rose-50 text-rose-950 font-semibold';
                    }
                  } else if (opt.outcome === 'best') {
                    style = 'border-emerald-300 bg-emerald-50/40 text-[#0B1B3B]';
                  } else {
                    style = 'border-slate-200 bg-white text-slate-400';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={selectedScenarioOptId !== null}
                    onClick={() => handlePickScenarioOption(opt.id)}
                    className={`w-full text-left p-4 rounded-xl border text-sm sm:text-[15px] leading-snug transition-colors flex items-center justify-between gap-3 min-h-[52px] ${style}`}
                  >
                    <span>{opt.label}</span>
                    {selectedScenarioOptId !== null && opt.outcome === 'best' && (
                      <span className="text-xs font-semibold text-emerald-700 shrink-0 whitespace-nowrap">
                        Best choice
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {pickedScenarioOption && (
              <div
                className={`p-5 rounded-xl border space-y-4 ${
                  pickedScenarioOption.outcome === 'best'
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : pickedScenarioOption.outcome === 'okay'
                      ? 'bg-amber-50/80 border-amber-200'
                      : 'bg-rose-50/70 border-rose-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  {pickedScenarioOption.outcome === 'best' ? (
                    <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : pickedScenarioOption.outcome === 'okay' ? (
                    <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-base font-bold text-[#0B1B3B]">
                        {pickedScenarioOption.feedbackTitle}
                      </p>
                      <span className="font-mono text-xs font-semibold text-amber-700">
                        +{pickedScenarioOption.xpReward} XP
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {pickedScenarioOption.feedbackBody}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedScenarioOptId(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1B3B] text-xs font-semibold min-h-[40px]"
                  >
                    Try Another Answer
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectScenario((activeScenarioIdx + 1) % MONEY_SCENARIOS.length)
                    }
                    className="px-4 py-2 rounded-lg bg-[#0B1B3B] hover:bg-[#162B54] text-white text-xs font-semibold inline-flex items-center gap-1.5 min-h-[40px]"
                  >
                    Next Scenario
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

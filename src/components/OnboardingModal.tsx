import { FormEvent, useState } from 'react';
import { Check, Sparkles, UserCheck, X } from 'lucide-react';
import { LearningGoal, UserProfile } from '../types/finlit';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: UserProfile;
  onRegisterStudent: (name: string, age: number, goal: LearningGoal) => void;
  onLoadDemoStudent: () => void;
}

const GOALS: { value: LearningGoal; description: string }[] = [
  {
    value: 'Understand the Stock Market',
    description: 'Learn Nifty 50, how shares move, and practice with ₹10,000 virtual cash.',
  },
  {
    value: 'Learn Smart Saving',
    description: 'Master pocket-money splits, UPI hygiene, and beating inflation early.',
  },
  {
    value: 'Build Money Habits',
    description: 'Stay consistent with daily streaks, compounding math, and real teen scenarios.',
  },
];

export function OnboardingModal({
  isOpen,
  onClose,
  currentProfile,
  onRegisterStudent,
  onLoadDemoStudent,
}: OnboardingModalProps) {
  const [name, setName] = useState(currentProfile.isDemo ? '' : currentProfile.name);
  const [age, setAge] = useState<number>(currentProfile.isDemo ? 16 : currentProfile.age);
  const [goal, setGoal] = useState<LearningGoal>(currentProfile.goal);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your first name (at least 2 letters).');
      return;
    }
    setError('');
    onRegisterStudent(name.trim(), age, goal);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1B3B]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="bg-white w-full max-w-lg rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div>
            <h2 id="onboarding-title" className="font-display text-xl font-bold text-[#0B1B3B]">
              Student Registration & Switch
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Personalize your FinLit Teen plan or jump into the Demo Student portfolio.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#0B1B3B] hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Instant Demo Student Quick Load */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/images/avatar_demo_student_1797081741917.jpg"
                alt="Aarav Sharma demo student avatar"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-emerald-200 shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-[#0B1B3B]">
                  Instant Demo Student — Aarav (Age 16)
                </p>
                <p className="text-xs text-slate-600">
                  Pre-filled Level 4 profile · 7-day streak · 3 NSE holdings
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onLoadDemoStudent();
                onClose();
              }}
              className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[40px]"
            >
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              Use Demo Student
            </button>
          </div>

          <div className="relative flex items-center">
            <div className="flex-1 border-t border-slate-200" />
            <span className="px-3 text-xs text-slate-500 font-medium">or create your own profile</span>
            <div className="flex-1 border-t border-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="student-name" className="block text-sm font-medium text-[#0B1B3B] mb-1.5">
                  Your Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Riya Deshmukh"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#0B1B3B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label htmlFor="student-age" className="block text-sm font-medium text-[#0B1B3B] mb-1.5">
                  Age (13–18)
                </label>
                <select
                  id="student-age"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm text-[#0B1B3B] bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  {[13, 14, 15, 16, 17, 18].map((a) => (
                    <option key={a} value={a}>
                      {a} years
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {error}
              </p>
            )}

            <div>
              <span className="block text-sm font-medium text-[#0B1B3B] mb-2">
                Primary Learning Goal
              </span>
              <div className="space-y-2.5">
                {GOALS.map((g) => {
                  const selected = goal === g.value;
                  return (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => setGoal(g.value)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                        selected
                          ? 'border-emerald-600 bg-emerald-50/50'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0B1B3B]">{g.value}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{g.description}</p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          selected
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-300 bg-white'
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0B1B3B] hover:bg-slate-100 transition-colors min-h-[44px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#0B1B3B] hover:bg-[#162B54] text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 min-h-[44px]"
              >
                <Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />
                Start Fresh with ₹10,000
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

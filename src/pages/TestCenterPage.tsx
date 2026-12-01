import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  History,
  Map,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INITIAL_TESTS } from '../data/mockData';
import { SkillLevel, TestItem, TestResult } from '../types';

export const TestCenterPage: React.FC = () => {
  const { testHistory, recordTestResult, setActiveSection, t } = useApp();
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | SkillLevel>('All');
  const [activeTest, setActiveTest] = useState<TestItem | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [latestResult, setLatestResult] = useState<TestResult | null>(null);

  useEffect(() => {
    if (!activeTest || latestResult) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTest, latestResult]);

  const startTest = (test: TestItem) => {
    setActiveTest(test);
    setCurrentQ(0);
    setAnswers({});
    setSecondsLeft(test.durationMinutes * 60);
    setLatestResult(null);
  };

  const handleSubmitTest = () => {
    if (!activeTest) return;
    const evaluated = activeTest.questions.map((q) => {
      const selected = answers[q.id] ?? -1;
      return {
        questionId: q.id,
        selectedIndex: selected,
        isCorrect: selected === q.correctIndex,
        topic: q.topic,
      };
    });

    const correctCount = evaluated.filter((e) => e.isCorrect).length;
    const score = Math.round((correctCount / activeTest.questions.length) * 100);
    const weakTopics = Array.from(
      new Set(evaluated.filter((e) => !e.isCorrect).map((e) => e.topic))
    );

    const result: TestResult = {
      id: `res-${Date.now()}`,
      testId: activeTest.id,
      testTitle: activeTest.title,
      date: new Date().toLocaleDateString(),
      score,
      correctCount,
      totalCount: activeTest.questions.length,
      timeSpentSeconds: activeTest.durationMinutes * 60 - secondsLeft,
      weakTopics,
      answers: evaluated.map(({ questionId, selectedIndex, isCorrect }) => ({
        questionId,
        selectedIndex,
        isCorrect,
      })),
    };

    const earnedXp = Math.max(40, Math.round((score / 100) * activeTest.xpReward));
    recordTestResult(result, earnedXp);
    setLatestResult(result);
  };

  const filteredTests = INITIAL_TESTS.filter(
    (tst) => difficultyFilter === 'All' || tst.difficulty === difficultyFilter
  );

  // Result Dashboard View
  if (activeTest && latestResult) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto animate-pop-in">
        <div className="glass-card rounded-2xl p-6 border border-cyan-500/30">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div>
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                {t('tests.resultsTitle')}
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                {activeTest.title}
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTest(null);
                setLatestResult(null);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
            >
              {t('common.back')} to Test Center
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
              <p className="text-xs text-slate-400">Final Score</p>
              <p className="font-display text-3xl font-extrabold text-cyan-400 mt-1">
                {latestResult.score}%
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
              <p className="text-xs text-slate-400">Correct Answers</p>
              <p className="font-display text-3xl font-extrabold text-emerald-400 mt-1">
                {latestResult.correctCount}/{latestResult.totalCount}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
              <p className="text-xs text-slate-400">Status</p>
              <p className="font-display text-xl font-bold text-white mt-2">
                {latestResult.score >= 75 ? 'Mastery Passed' : 'Needs Review'}
              </p>
            </div>
          </div>

          {/* Insights: Weak Topics + Next Tasks + Roadmap Adjustments */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
              <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5 mb-2">
                <AlertTriangle className="w-4 h-4" /> {t('tests.topicsImprove')}
              </p>
              {latestResult.weakTopics.length > 0 ? (
                <ul className="text-xs text-slate-200 space-y-1 list-disc list-inside">
                  {latestResult.weakTopics.map((wt) => (
                    <li key={wt}>{wt}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-emerald-300">No weak topics detected — great mastery!</p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/25">
              <p className="text-xs font-semibold text-blue-300 flex items-center gap-1.5 mb-2">
                <Sparkles className="w-4 h-4" /> {t('tests.nextTasks')}
              </p>
              <ul className="text-xs text-slate-200 space-y-1">
                <li>• Ask AI Assistant to explain missed concepts</li>
                <li>• Play Code Debugger for hands-on reinforcement</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/25">
              <p className="text-xs font-semibold text-violet-300 flex items-center gap-1.5 mb-2">
                <Map className="w-4 h-4" /> {t('tests.roadmapAdj')}
              </p>
              <p className="text-xs text-slate-200">
                {latestResult.score >= 75
                  ? 'Ready to advance to the next Roadmap module!'
                  : 'Spend +45 mins on Module 2 core drills before advancing.'}
              </p>
              <button
                onClick={() => setActiveSection('roadmap')}
                className="mt-2 text-xs text-cyan-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                Open Roadmap <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Review Questions & Explanations */}
          <h3 className="font-display font-bold text-base text-white mb-3">
            {t('tests.reviewIncorrect')}
          </h3>
          <div className="space-y-3">
            {activeTest.questions.map((q, idx) => {
              const ansRecord = latestResult.answers.find((a) => a.questionId === q.id);
              const isRight = ansRecord?.isCorrect;
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border ${
                    isRight
                      ? 'bg-emerald-500/5 border-emerald-500/30'
                      : 'bg-rose-500/5 border-rose-500/30'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {isRight ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-white">
                        Q{idx + 1}. {q.question}
                      </p>
                      <p className="text-xs text-slate-300">
                        Correct Answer:{' '}
                        <span className="text-emerald-300 font-semibold">
                          {q.options[q.correctIndex]}
                        </span>
                      </p>
                      <p className="text-xs text-slate-400">{q.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active Test Runner
  if (activeTest) {
    const q = activeTest.questions[currentQ];
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return (
      <div className="max-w-3xl mx-auto glass-card rounded-2xl p-6 border border-slate-700/60 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs text-cyan-400 font-semibold">
              {activeTest.category} • {activeTest.difficulty}
            </span>
            <h2 className="font-display text-lg font-bold text-white">{activeTest.title}</h2>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-semibold flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {mins}:{secs.toString().padStart(2, '0')}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-xs text-slate-400">
            <span>
              Question {currentQ + 1} of {activeTest.questions.length}
            </span>
            <span>Topic: {q.topic}</span>
          </div>
          <p className="text-base font-semibold text-white">{q.question}</p>
          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const picked = answers[q.id] === idx;
              return (
                <button
                  key={opt}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full text-left p-4 rounded-xl border text-sm transition cursor-pointer ${
                    picked
                      ? 'bg-blue-600/20 border-blue-500 text-white font-medium'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            onClick={() => setCurrentQ((i) => Math.max(0, i - 1))}
            disabled={currentQ === 0}
            className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-40 text-xs font-semibold text-white cursor-pointer"
          >
            Previous
          </button>
          {currentQ + 1 < activeTest.questions.length ? (
            <button
              onClick={() => setCurrentQ((i) => i + 1)}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white cursor-pointer"
            >
              Next Question
            </button>
          ) : (
            <button
              onClick={handleSubmitTest}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 text-xs font-bold cursor-pointer"
            >
              {t('common.submit')} Assessment
            </button>
          )}
        </div>
      </div>
    );
  }

  // Test Center Home
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{t('tests.title')}</h2>
          <p className="text-sm text-slate-400 mt-0.5">{t('tests.subtitle')}</p>
        </div>
        <div className="flex gap-1.5 glass-card p-1 rounded-xl">
          {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setDifficultyFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                difficultyFilter === lvl ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filteredTests.map((tst) => (
          <div
            key={tst.id}
            className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between border border-slate-800"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-cyan-300 border border-blue-500/30">
                  {tst.category}
                </span>
                <span className="text-[11px] text-slate-400">{tst.difficulty}</span>
              </div>
              <h3 className="font-display font-bold text-lg text-white">{tst.title}</h3>
              <p className="text-xs text-slate-400 mt-1">
                {tst.questions.length} Questions • {tst.durationMinutes} mins • Topic: {tst.topic}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-cyan-400">+{tst.xpReward} XP</span>
              <button
                onClick={() => startTest(tst)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                {t('tests.startTest')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Test History */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-violet-400" />
          <h3 className="font-display font-bold text-base text-white">{t('tests.history')}</h3>
        </div>
        {testHistory.length === 0 ? (
          <p className="text-xs text-slate-400">
            No assessments completed yet. Start any test above to track your scores and weak areas!
          </p>
        ) : (
          <div className="space-y-2.5">
            {testHistory.map((res) => (
              <div
                key={res.id}
                className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/70 border border-slate-800"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">{res.testTitle}</p>
                    <p className="text-xs text-slate-400">
                      {res.date} • {res.correctCount}/{res.totalCount} correct
                    </p>
                  </div>
                </div>
                <span
                  className={`text-sm font-bold ${
                    res.score >= 75 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {res.score}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

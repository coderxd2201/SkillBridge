import React, { useEffect, useState } from 'react';
import { Bell, CheckCircle2, Pause, Play, RotateCcw, Sparkles, Timer } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FocusRoomPage: React.FC = () => {
  const { roadmap, quests, focusSessions, recordFocusSession, settings, t } = useApp();

  const availableTasks = [
    ...roadmap.flatMap((m) => m.tasks.filter((tk) => !tk.completed).map((tk) => tk.title)),
    ...quests.filter((q) => q.status !== 'completed').map((q) => q.title),
  ];

  const [selectedTask, setSelectedTask] = useState(
    availableTasks[0] ?? 'Deep Study & Problem Solving'
  );
  const [presetMinutes, setPresetMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [ambientOn, setAmbientOn] = useState(settings.ambientMode);
  const [sessionSummary, setSessionSummary] = useState<string | null>(null);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode === 'focus') {
            recordFocusSession(selectedTask, presetMinutes);
            setSessionSummary(
              `Completed ${presetMinutes} minutes on "${selectedTask}"! Take a 5-minute break.`
            );
            setMode('break');
            return 5 * 60;
          } else {
            setMode('focus');
            return presetMinutes * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running, mode, presetMinutes, selectedTask, recordFocusSession]);

  const applyPreset = (mins: number) => {
    setRunning(false);
    setMode('focus');
    setPresetMinutes(mins);
    setSecondsLeft(mins * 60);
    setSessionSummary(null);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const totalSecs = (mode === 'focus' ? presetMinutes : 5) * 60;
  const progressPct = Math.round(((totalSecs - secondsLeft) / totalSecs) * 100);

  return (
    <div className="max-w-5xl mx-auto space-y-6 relative">
      {ambientOn && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-indigo-600/10 blur-[130px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 blur-[120px] animate-pulse" />
        </div>
      )}

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{t('focus.title')}</h2>
          <p className="text-sm text-slate-400 mt-0.5">{t('focus.subtitle')}</p>
        </div>
        <div className="flex items-center gap-3">
          {settings.breakReminders && (
            <span className="text-xs px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5" /> {t('focus.breakReminder')}
            </span>
          )}
          <button
            onClick={() => setAmbientOn(!ambientOn)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              ambientOn
                ? 'bg-violet-600/20 border-violet-500/40 text-violet-200'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            Ambient Glow: {ambientOn ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Pomodoro Timer Card */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-slate-700/60 flex flex-col items-center text-center space-y-6">
          <div className="flex gap-2">
            {[15, 25, 50].map((m) => (
              <button
                key={m}
                onClick={() => applyPreset(m)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  presetMinutes === m && mode === 'focus'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {m} min
              </button>
            ))}
          </div>

          <div className="relative w-52 h-52 rounded-full flex flex-col items-center justify-center border-4 border-slate-800 bg-slate-950/60 shadow-inner">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-1">
              {mode === 'focus' ? 'Deep Focus' : 'Break Time'}
            </span>
            <span className="font-display text-5xl font-extrabold text-white font-mono">
              {mins.toString().padStart(2, '0')}:{secs.toString().padStart(2, '0')}
            </span>
            <span className="text-[11px] text-slate-400 mt-2">{progressPct}% elapsed</span>
          </div>

          <div className="w-full max-w-md text-left">
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              Active Study Task
            </label>
            <select
              value={selectedTask}
              onChange={(e) => setSelectedTask(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500"
            >
              {availableTasks.map((tk) => (
                <option key={tk} value={tk}>
                  {tk}
                </option>
              ))}
              <option value="Deep Study & Problem Solving">Deep Study &amp; Problem Solving</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setRunning(!running)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold flex items-center gap-2 shadow-lg cursor-pointer"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? t('focus.pause') : t('focus.startSession')}
            </button>
            <button
              onClick={() => applyPreset(presetMinutes)}
              className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> {t('common.reset')}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                recordFocusSession(selectedTask, presetMinutes);
                setSessionSummary(
                  `Logged ${presetMinutes}m focus session on "${selectedTask}" (+${presetMinutes * 3} XP)!`
                );
              }}
              className="px-4 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" /> Log Complete
            </button>
          </div>

          {sessionSummary && (
            <div className="w-full p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{sessionSummary}</span>
            </div>
          )}
        </div>

        {/* Session Tracker */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-cyan-400" />
            <h3 className="font-display font-bold text-base text-white">Study Session Tracker</h3>
          </div>
          {focusSessions.length === 0 ? (
            <p className="text-xs text-slate-400">
              No focus sessions logged yet today. Start the timer or click &quot;Log Complete&quot; after finishing a study sprint!
            </p>
          ) : (
            <div className="space-y-2.5 max-h-80 overflow-y-auto">
              {focusSessions.map((fs) => (
                <div
                  key={fs.id}
                  className="p-3 rounded-xl bg-slate-900/75 border border-slate-800 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{fs.taskTitle}</p>
                    <p className="text-[11px] text-slate-400">
                      {fs.durationMinutes} mins • {fs.completedAt}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-cyan-400 shrink-0">
                    +{fs.xpEarned} XP
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

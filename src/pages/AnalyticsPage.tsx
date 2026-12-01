import React from 'react';
import { Award, BarChart2, CheckCircle2, Clock, Flame, TrendingUp, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AnalyticsPage: React.FC = () => {
  const {
    roadmap,
    quests,
    testHistory,
    skillNodes,
    weeklyActivity,
    streak,
    totalStudyMinutes,
    t,
  } = useApp();

  const allRoadmapTasks = roadmap.flatMap((m) => m.tasks);
  const doneRoadmapTasks = allRoadmapTasks.filter((tk) => tk.completed).length;
  const doneQuests = quests.filter((q) => q.status === 'completed').length;
  const roadmapPct =
    allRoadmapTasks.length > 0 ? Math.round((doneRoadmapTasks / allRoadmapTasks.length) * 100) : 0;

  const avgTestScore =
    testHistory.length > 0
      ? Math.round(testHistory.reduce((s, r) => s + r.score, 0) / testHistory.length)
      : 82;

  const strongAreas = [...skillNodes].sort((a, b) => b.progress - a.progress).slice(0, 3);
  const weakAreas = [...skillNodes].sort((a, b) => a.progress - b.progress).slice(0, 3);
  const maxMin = Math.max(...weeklyActivity.map((d) => d.minutes), 60);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">{t('analytics.title')}</h2>
        <p className="text-sm text-slate-400 mt-0.5">{t('analytics.subtitle')}</p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Skills Learned</span>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="font-display text-2xl font-bold text-white">
            {skillNodes.filter((n) => n.unlocked).length}/{skillNodes.length}
          </p>
          <p className="text-xs text-emerald-400 mt-1">
            {skillNodes.filter((n) => n.mastered).length} Mastered
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Tasks Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="font-display text-2xl font-bold text-white">
            {doneRoadmapTasks + doneQuests}
          </p>
          <p className="text-xs text-slate-400 mt-1">Roadmap &amp; Quests combined</p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Weekly Study Time</span>
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <p className="font-display text-2xl font-bold text-white">
            {Math.round(totalStudyMinutes / 60)}h {totalStudyMinutes % 60}m
          </p>
          <p className="text-xs text-cyan-400 mt-1">Consistency: {streak}-day streak</p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Avg Test Score</span>
            <Award className="w-4 h-4 text-violet-400" />
          </div>
          <p className="font-display text-2xl font-bold text-white">{avgTestScore}%</p>
          <p className="text-xs text-slate-400 mt-1">
            {testHistory.length > 0 ? `${testHistory.length} tests taken` : 'Baseline estimate'}
          </p>
        </div>
      </div>

      {/* Charts & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-cyan-400" />
              <h3 className="font-display font-bold text-base text-white">
                Learning Consistency (Minutes / Day)
              </h3>
            </div>
            <span className="text-xs text-amber-300 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> {streak}d streak
            </span>
          </div>
          <div className="h-48 flex items-end justify-between gap-3">
            {weeklyActivity.map((d) => {
              const pct = Math.max(12, Math.round((d.minutes / maxMin) * 100));
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[11px] text-slate-400">{d.minutes}m</span>
                  <div className="w-full max-w-[40px] h-32 bg-slate-900 rounded-xl p-1 flex items-end border border-slate-800">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-blue-600 to-cyan-400"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-300 font-medium">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Roadmap Completion + Strong & Weak Areas */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex justify-between text-xs mb-2">
              <span className="font-semibold text-white">Roadmap Completion</span>
              <span className="text-cyan-400 font-bold">{roadmapPct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                style={{ width: `${roadmapPct}%` }}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2.5">
              Strong Areas
            </h4>
            <div className="space-y-2">
              {strongAreas.map((s) => (
                <div key={s.id} className="flex justify-between text-xs">
                  <span className="text-slate-200">{s.name}</span>
                  <span className="text-emerald-400 font-semibold">{s.progress}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" /> Areas to Strengthen
            </h4>
            <div className="space-y-2">
              {weakAreas.map((s) => (
                <div key={s.id} className="flex justify-between text-xs">
                  <span className="text-slate-200">{s.name}</span>
                  <span className="text-amber-300 font-semibold">{s.progress}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* All Skill Progress Bars */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="font-display font-bold text-base text-white mb-4">Skill Progress Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillNodes.map((n) => (
            <div key={n.id} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-200 font-medium">{n.name}</span>
                <span className="text-slate-400">{n.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${n.progress}%`, backgroundColor: n.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

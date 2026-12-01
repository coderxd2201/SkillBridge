import React, { useState } from 'react';
import { CheckCircle2, Clock, Play, Sparkles, Sword, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Quest } from '../types';

const CATEGORIES: ('All' | Quest['category'])[] = ['All', 'Daily', 'Weekly', 'Skill', 'Project', 'Bonus'];

export const QuestsPage: React.FC = () => {
  const { quests, startQuest, completeQuest, t } = useApp();
  const [filter, setFilter] = useState<'All' | Quest['category']>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');

  const completedCount = quests.filter((q) => q.status === 'completed').length;
  const pct = Math.round((completedCount / Math.max(1, quests.length)) * 100);

  const filtered = quests.filter((q) => {
    const matchCat = filter === 'All' || q.category === filter;
    const matchStatus =
      statusFilter === 'all' ||
      (statusFilter === 'completed' ? q.status === 'completed' : q.status !== 'completed');
    return matchCat && matchStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{t('quests.title')}</h2>
          <p className="text-sm text-slate-400 mt-0.5">{t('quests.subtitle')}</p>
        </div>
        <div className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-3">
          <Sword className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-slate-300">
            {t('quests.overallProgress')}:{' '}
            <strong className="text-white">
              {completedCount}/{quests.length}
            </strong>
          </span>
          <div className="w-24 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600'
              }`}
            >
              {cat === 'All' ? t('quests.all') : cat}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          {(['all', 'active', 'completed'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition cursor-pointer ${
                statusFilter === st ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Quest Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((quest) => {
          const isDone = quest.status === 'completed';
          const progressPct = Math.round((quest.progress / quest.target) * 100);
          return (
            <div
              key={quest.id}
              className={`glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between border ${
                isDone ? 'border-emerald-500/35 bg-emerald-950/10' : 'border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
                    {quest.category}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                      quest.difficulty === 'Easy'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : quest.difficulty === 'Medium'
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-rose-500/15 text-rose-300'
                    }`}
                  >
                    {quest.difficulty}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-white">{quest.title}</h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{quest.description}</p>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {quest.estimatedTime}
                  </span>
                  <span className="inline-flex items-center gap-1 text-cyan-400 font-semibold">
                    <Zap className="w-3.5 h-3.5" /> +{quest.xpReward} XP
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Progress</span>
                    <span>
                      {quest.progress}/{quest.target}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isDone ? 'bg-emerald-400' : 'bg-gradient-to-r from-blue-500 to-cyan-400'
                      }`}
                      style={{ width: `${isDone ? 100 : progressPct}%` }}
                    />
                  </div>
                </div>

                {isDone ? (
                  <div className="w-full py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {t('common.completed')}
                  </div>
                ) : quest.status === 'available' ? (
                  <button
                    onClick={() => startQuest(quest.id)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {t('common.start')}
                  </button>
                ) : (
                  <button
                    onClick={() => completeQuest(quest.id)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 transition cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {t('common.complete')} (+{quest.xpReward} XP)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';
import {
  ArrowRight,
  Award,
  Bot,
  CalendarClock,
  CheckCircle2,
  Circle,
  Flame,
  Play,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREER_OPTIONS } from '../data/mockData';

export const DashboardPage: React.FC = () => {
  const {
    user,
    xp,
    level,
    xpInCurrentLevel,
    xpForNextLevel,
    streak,
    roadmap,
    quests,
    badges,
    activities,
    weeklyActivity,
    skillNodes,
    toggleRoadmapTask,
    setActiveSection,
    setIsFloatingChatOpen,
    language,
    t,
  } = useApp();

  const career = CAREER_OPTIONS.find((c) => c.id === user?.careerGoal) ?? CAREER_OPTIONS[0];

  // Overall skill progress from roadmap tasks + skill nodes
  const allTasks = roadmap.flatMap((m) => m.tasks);
  const completedTasks = allTasks.filter((tk) => tk.completed).length;
  const roadmapProgress = allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0;
  const avgSkillProgress = Math.round(
    skillNodes.reduce((sum, n) => sum + n.progress, 0) / Math.max(1, skillNodes.length)
  );

  const activeModule = roadmap.find((m) => m.status === 'active') ?? roadmap[0];
  const todaysMissions = activeModule?.tasks.slice(0, 3) ?? [];

  const maxWeeklyMinutes = Math.max(...weeklyActivity.map((d) => d.minutes), 60);

  const deadlines = [
    { title: `${activeModule?.miniProject ?? 'Interactive Widget'}`, due: 'In 2 days', tag: 'Project' },
    { title: 'Weekly Knowledge Check Quiz', due: 'Friday, 8:00 PM', tag: 'Quest' },
    { title: 'React & State Architecture Test', due: 'Sunday', tag: 'Assessment' },
  ];

  const unlockedBadges = badges.filter((b) => b.unlocked);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hero Welcome + Profile & Continue Learning */}
      <div className="glass-card rounded-2xl p-6 relative overflow-hidden border border-slate-700/50">
        <div className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-gradient-to-br from-blue-600/20 via-violet-600/15 to-cyan-500/10 blur-3xl" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-cyan-400/50 shadow-lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-cyan-300 border border-blue-500/30">
                  {language === 'hi' ? career.titleHi : career.title}
                </span>
                <span className="text-xs text-slate-400">{user?.institution}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                {t('dash.welcomeBack')} {user?.name?.split(' ')[0]}!
              </h2>
              <p className="text-sm text-slate-400 mt-0.5">{t('dash.subtitle')}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveSection('roadmap')}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:opacity-95 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-blue-600/25 transition cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              {t('common.continueLearning')}
            </button>
            <button
              onClick={() => setIsFloatingChatOpen(true)}
              className="px-4 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium flex items-center gap-2 transition cursor-pointer"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              Ask AI Coach
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Level & XP */}
        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">
              {t('common.level')} &amp; {t('common.xp')}
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center text-cyan-400">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">
              {t('common.level')} {level}
            </span>
            <span className="text-xs text-cyan-400 font-semibold">{xp} XP</span>
          </div>
          <div className="mt-3 space-y-1">
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${(xpInCurrentLevel / xpForNextLevel) * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {xpForNextLevel - xpInCurrentLevel} {t('dash.xpToNext')}
            </p>
          </div>
        </div>

        {/* Overall Skill Progress */}
        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">{t('dash.overallProgress')}</span>
            <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center text-violet-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">{avgSkillProgress}%</span>
            <span className="text-xs text-emerald-400">Roadmap {roadmapProgress}%</span>
          </div>
          <div className="mt-3 space-y-1">
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400 transition-all duration-500"
                style={{ width: `${avgSkillProgress}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {completedTasks}/{allTasks.length} roadmap tasks completed
            </p>
          </div>
        </div>

        {/* Current Learning Streak */}
        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">{t('common.streak')}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center text-amber-400">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">{streak} Days</span>
            <span className="text-xs text-amber-400">Personal Best: 9</span>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            Complete 1 mission or focus session today to keep your streak alive!
          </p>
        </div>

        {/* Achievements Summary */}
        <div className="glass-card glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">{t('dash.achievements')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-white">
              {unlockedBadges.length}/{badges.length}
            </span>
            <span className="text-xs text-emerald-400">Badges Unlocked</span>
          </div>
          <button
            onClick={() => setActiveSection('portfolio')}
            className="text-xs text-cyan-400 hover:text-cyan-300 mt-3 inline-flex items-center gap-1 cursor-pointer"
          >
            View in Portfolio <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Grid: Today's Missions + Weekly Activity Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Missions */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" />
              <h3 className="font-display font-bold text-base text-white">{t('dash.todaysMissions')}</h3>
            </div>
            <button
              onClick={() => setActiveSection('quests')}
              className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer"
            >
              {t('common.viewAll')}
            </button>
          </div>
          <div className="space-y-2.5 flex-1">
            {todaysMissions.map((task) => (
              <button
                key={task.id}
                onClick={() => activeModule && toggleRoadmapTask(activeModule.id, task.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                  task.completed
                    ? 'bg-emerald-500/10 border-emerald-500/25'
                    : 'bg-slate-900/70 border-slate-800 hover:border-blue-500/40'
                }`}
              >
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      task.completed ? 'line-through text-slate-400' : 'text-slate-100'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {task.duration} • <span className="text-cyan-400 font-semibold">+{task.xp} XP</span>
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Upcoming Deadlines */}
          <div className="mt-5 pt-4 border-t border-slate-800/80">
            <div className="flex items-center gap-2 mb-3">
              <CalendarClock className="w-4 h-4 text-violet-400" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                {t('dash.upcomingDeadlines')}
              </h4>
            </div>
            <div className="space-y-2">
              {deadlines.map((d) => (
                <div
                  key={d.title}
                  className="flex items-center justify-between text-xs bg-slate-900/50 rounded-lg px-3 py-2 border border-slate-800/60"
                >
                  <span className="text-slate-200 font-medium truncate pr-2">{d.title}</span>
                  <span className="text-amber-300 shrink-0">{d.due}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Learning Activity Chart + AI Recommendation */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-bold text-base text-white">
                  {t('dash.weeklyActivity')}
                </h3>
                <p className="text-xs text-slate-400">Study minutes &amp; XP earned across the last 7 days</p>
              </div>
              <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                {weeklyActivity.reduce((s, d) => s + d.minutes, 0)} mins total
              </span>
            </div>

            <div className="h-44 flex items-end justify-between gap-2 sm:gap-4 pt-4">
              {weeklyActivity.map((item) => {
                const heightPct = Math.max(12, Math.round((item.minutes / maxWeeklyMinutes) * 100));
                return (
                  <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition">
                      {item.minutes}m
                    </div>
                    <div className="w-full max-w-[38px] h-32 bg-slate-900/90 rounded-xl flex items-end overflow-hidden border border-slate-800/80 p-1">
                      <div
                        className="w-full rounded-lg bg-gradient-to-t from-blue-600 via-violet-500 to-cyan-400 transition-all duration-500"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Recommendation Section */}
          <div className="glass-card rounded-2xl p-5 border border-violet-500/30 bg-gradient-to-br from-violet-950/30 via-slate-900/70 to-blue-950/30">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shrink-0 shadow-lg shadow-violet-500/20">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base text-white">
                    {t('dash.aiRecommendation')}
                  </h3>
                  <span className="text-[11px] text-violet-300 bg-violet-500/15 px-2 py-0.5 rounded-full">
                    Personalized
                  </span>
                </div>
                <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                  Based on your <strong className="text-white">{career.title}</strong> goal, tackling{' '}
                  <span className="text-cyan-300 font-medium">{activeModule?.title}</span> next and taking the{' '}
                  <span className="text-cyan-300 font-medium">React &amp; State Architecture</span> assessment will boost your readiness by ~14%.
                </p>
                <div className="flex flex-wrap gap-2.5 mt-4">
                  <button
                    onClick={() => setActiveSection('tests')}
                    className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    Take Recommended Test
                  </button>
                  <button
                    onClick={() => setActiveSection('games')}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"
                  >
                    Play Code Debugger (+XP)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recommended Skills + Badges + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended Skills */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-base text-white">{t('dash.recommendedSkills')}</h3>
            <button
              onClick={() => setActiveSection('galaxy')}
              className="text-xs text-cyan-400 hover:underline cursor-pointer"
            >
              Skill Galaxy
            </button>
          </div>
          <div className="space-y-3">
            {skillNodes.slice(0, 4).map((node) => (
              <div key={node.id} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-200 font-medium">{node.name}</span>
                  <span className="text-slate-400">{node.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${node.progress}%`, backgroundColor: node.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Badges */}
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display font-bold text-base text-white mb-4">{t('dash.achievements')}</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {badges.slice(0, 4).map((b) => (
              <div
                key={b.id}
                className={`p-3 rounded-xl border ${
                  b.unlocked
                    ? 'bg-blue-500/10 border-blue-500/30'
                    : 'bg-slate-900/50 border-slate-800/70 opacity-55'
                }`}
              >
                <p className="text-xs font-semibold text-white truncate">{b.title}</p>
                <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{b.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display font-bold text-base text-white mb-4">{t('dash.recentActivity')}</h3>
          <div className="space-y-2.5">
            {activities.slice(0, 4).map((act) => (
              <div
                key={act.id}
                className="flex items-start justify-between gap-2 text-xs bg-slate-900/60 rounded-xl p-3 border border-slate-800/70"
              >
                <div className="min-w-0">
                  <p className="text-slate-200 font-medium truncate">{act.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{act.timestamp}</p>
                </div>
                {act.xpEarned && (
                  <span className="text-cyan-400 font-semibold shrink-0">+{act.xpEarned} XP</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

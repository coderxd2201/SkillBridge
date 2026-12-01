import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Lock,
  Sparkles,
  Trophy,
  Clock,
  Layers,
  Target,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREER_OPTIONS } from '../data/mockData';
import { CareerOptionId, Language, RoadmapConfig, SkillLevel } from '../types';

export const RoadmapPage: React.FC = () => {
  const { roadmapConfig, roadmap, generateNewRoadmap, toggleRoadmapTask, t } = useApp();

  const [goal, setGoal] = useState(roadmapConfig.goal);
  const [careerId, setCareerId] = useState<CareerOptionId>(roadmapConfig.careerId);
  const [currentLevel, setCurrentLevel] = useState<SkillLevel>(roadmapConfig.currentLevel);
  const [hoursPerWeek, setHoursPerWeek] = useState(roadmapConfig.hoursPerWeek);
  const [targetDate, setTargetDate] = useState(roadmapConfig.targetDate);
  const [language, setLanguage] = useState<Language>(roadmapConfig.language);
  const [learningPreference, setLearningPreference] = useState<RoadmapConfig['learningPreference']>(
    roadmapConfig.learningPreference
  );

  const [selectedModId, setSelectedModId] = useState<string>(roadmap[1]?.id ?? roadmap[0]?.id);

  const selectedModule = roadmap.find((m) => m.id === selectedModId) ?? roadmap[0];

  const totalTasks = roadmap.reduce((sum, m) => sum + m.tasks.length, 0);
  const doneTasks = roadmap.reduce((sum, m) => sum + m.tasks.filter((tk) => tk.completed).length, 0);
  const overallPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenCareer = CAREER_OPTIONS.find((c) => c.id === careerId);
    generateNewRoadmap({
      goal: goal.trim() || chosenCareer?.title || 'Full-Stack Web Developer',
      careerId,
      currentLevel,
      hoursPerWeek,
      targetDate,
      language,
      learningPreference,
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header + Progress */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{t('roadmap.title')}</h2>
          <p className="text-sm text-slate-400 mt-0.5">{t('roadmap.subtitle')}</p>
        </div>
        <div className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-3">
          <span className="text-xs text-slate-400">Roadmap Progress</span>
          <span className="font-display font-bold text-cyan-400">{overallPct}%</span>
          <div className="w-24 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Generator Form */}
      <form onSubmit={handleGenerate} className="glass-card rounded-2xl p-5 border border-slate-700/60">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3 className="font-display font-bold text-base text-white">{t('roadmap.generator')}</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Career Track</label>
            <select
              value={careerId}
              onChange={(e) => {
                const id = e.target.value as CareerOptionId;
                setCareerId(id);
                const found = CAREER_OPTIONS.find((c) => c.id === id);
                if (found) setGoal(found.title);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              {CAREER_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              {t('roadmap.goalLabel')}
            </label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. Full-Stack AI Engineer"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              {t('roadmap.levelLabel')}
            </label>
            <select
              value={currentLevel}
              onChange={(e) => setCurrentLevel(e.target.value as SkillLevel)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              {t('roadmap.hoursLabel')}: <span className="text-cyan-400">{hoursPerWeek}h</span>
            </label>
            <input
              type="range"
              min={3}
              max={35}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full accent-blue-500 mt-2.5"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              {t('roadmap.targetDateLabel')}
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              {t('roadmap.prefLangLabel')}
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              {t('roadmap.learningPrefLabel')}
            </label>
            <select
              value={learningPreference}
              onChange={(e) => setLearningPreference(e.target.value as RoadmapConfig['learningPreference'])}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              <option value="Hands-on">Hands-on Projects</option>
              <option value="Visual">Visual &amp; Diagrams</option>
              <option value="Reading">Deep Reading &amp; Docs</option>
              <option value="Mixed">Balanced Mix</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {t('roadmap.generateBtn')}
            </button>
          </div>
        </div>
      </form>

      {/* Interactive Timeline + Selected Module Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Connected Skill Nodes Timeline */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-5">
          <h3 className="font-display font-bold text-base text-white mb-4">
            {t('roadmap.timeline')}
          </h3>
          <div className="relative pl-6 space-y-4">
            <div className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-emerald-500 via-blue-500 to-slate-700" />
            {roadmap.map((mod) => {
              const modDone = mod.tasks.filter((tk) => tk.completed).length;
              const isSelected = selectedModule?.id === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModId(mod.id)}
                  className={`w-full text-left relative p-4 rounded-xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600/15 border-blue-500 shadow-lg shadow-blue-500/10'
                      : mod.status === 'locked'
                      ? 'bg-slate-900/40 border-slate-800/70 opacity-75 hover:opacity-100'
                      : 'bg-slate-900/75 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    className={`absolute -left-[21px] top-5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      mod.status === 'completed'
                        ? 'bg-emerald-500 border-emerald-300'
                        : mod.status === 'active'
                        ? 'bg-blue-500 border-cyan-300'
                        : 'bg-slate-800 border-slate-600'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                      Week {mod.week} • {mod.difficulty}
                    </span>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${
                        mod.status === 'completed'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : mod.status === 'active'
                          ? 'bg-blue-500/15 text-blue-300'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {mod.status === 'locked' && <Lock className="w-3 h-3" />}
                      {mod.status === 'completed'
                        ? t('common.completed')
                        : mod.status === 'active'
                        ? t('common.inProgress')
                        : t('common.locked')}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-white mt-1">{mod.title}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {modDone}/{mod.tasks.length} tasks completed
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Module Details */}
        {selectedModule && (
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-semibold text-cyan-400">
                  Week {selectedModule.week} • {selectedModule.difficulty}
                </span>
                <h3 className="font-display text-xl font-bold text-white mt-1">
                  {selectedModule.title}
                </h3>
                <p className="text-sm text-slate-400 mt-1">{selectedModule.description}</p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold flex items-center gap-1.5">
                <Trophy className="w-4 h-4" />
                {selectedModule.milestone}
              </div>
            </div>

            {selectedModule.status === 'locked' && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200 text-xs flex items-center gap-2">
                <Lock className="w-4 h-4 shrink-0" />
                Complete previous module tasks to unlock this module&apos;s interactive checkpoints.
              </div>
            )}

            {/* Weekly Goal & Topics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                <p className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                  <Target className="w-3.5 h-3.5 text-cyan-400" /> Weekly Goal
                </p>
                <p className="text-xs text-slate-400">{selectedModule.weeklyGoal}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                <p className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                  <Layers className="w-3.5 h-3.5 text-violet-400" /> Mini-Project
                </p>
                <p className="text-xs text-slate-400">{selectedModule.miniProject}</p>
              </div>
            </div>

            {/* Topics */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Learning Topics
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedModule.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-200"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Tasks Checklist */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Daily &amp; Weekly Tasks
              </p>
              <div className="space-y-2">
                {selectedModule.tasks.map((task) => (
                  <button
                    key={task.id}
                    disabled={selectedModule.status === 'locked'}
                    onClick={() => toggleRoadmapTask(selectedModule.id, task.id)}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition ${
                      selectedModule.status === 'locked'
                        ? 'opacity-50 cursor-not-allowed bg-slate-900/40 border-slate-800'
                        : task.completed
                        ? 'bg-emerald-500/10 border-emerald-500/30 cursor-pointer'
                        : 'bg-slate-900/70 border-slate-800 hover:border-blue-500/40 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium truncate ${
                            task.completed ? 'line-through text-slate-400' : 'text-white'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                          <span className="uppercase">{task.type}</span> •{' '}
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {task.duration}
                          </span>
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-cyan-400 shrink-0">+{task.xp} XP</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended Resources */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Recommended Resources
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedModule.resources.map((res) => (
                  <div
                    key={res.title}
                    className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3"
                  >
                    <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-200 truncate">{res.title}</p>
                      <p className="text-[11px] text-slate-400">
                        {res.type} • {res.duration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

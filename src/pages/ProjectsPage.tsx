import React, { useState } from 'react';
import { Bot, CheckCircle2, Circle, Clock, FolderGit2, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProjectsPage: React.FC = () => {
  const { projects, toggleProjectStep, submitProject, setIsFloatingChatOpen, t } = useApp();
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? '');
  const [repoUrl, setRepoUrl] = useState('');

  const selected = projects.find((p) => p.id === selectedId) ?? projects[0];
  const doneSteps = selected?.steps.filter((s) => s.completed).length ?? 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">{t('projects.title')}</h2>
        <p className="text-sm text-slate-400 mt-0.5">{t('projects.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Project List */}
        <div className="lg:col-span-4 space-y-3">
          {projects.map((proj) => {
            const isSel = proj.id === selected?.id;
            return (
              <button
                key={proj.id}
                onClick={() => setSelectedId(proj.id)}
                className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                  isSel
                    ? 'bg-blue-600/15 border-blue-500 shadow-lg'
                    : 'glass-card border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-semibold text-cyan-400">{proj.difficulty}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                      proj.status === 'submitted'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : proj.status === 'in_progress'
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {proj.status === 'submitted'
                      ? 'Submitted'
                      : proj.status === 'in_progress'
                      ? 'In Progress'
                      : 'Not Started'}
                  </span>
                </div>
                <p className="font-display font-bold text-sm text-white">{proj.title}</p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                  <Clock className="w-3 h-3" /> {proj.estimatedTime} • +{proj.xpReward} XP
                </p>
              </button>
            );
          })}
        </div>

        {/* Project Workspace */}
        {selected && (
          <div className="lg:col-span-8 glass-card rounded-2xl p-6 border border-slate-700/60 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5 text-cyan-400" />
                  <span className="text-xs font-semibold text-cyan-400">
                    {selected.difficulty} • {selected.estimatedTime}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mt-1">{selected.title}</h3>
                <p className="text-sm text-slate-300 mt-1">{selected.brief}</p>
              </div>
              <button
                onClick={() => setIsFloatingChatOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-violet-600/20 border border-violet-500/40 text-violet-200 text-xs font-semibold flex items-center gap-1.5 hover:bg-violet-600/30 cursor-pointer"
              >
                <Bot className="w-4 h-4" /> AI Guidance
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <p className="text-xs font-semibold text-white mb-2">Objectives</p>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                  {selected.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <p className="text-xs font-semibold text-white mb-2">Requirements</p>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                  {selected.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Suggested Steps */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Suggested Steps ({doneSteps}/{selected.steps.length})
                </p>
                <span className="text-xs text-cyan-400 font-semibold">+{selected.xpReward} XP</span>
              </div>
              <div className="space-y-2">
                {selected.steps.map((step) => (
                  <button
                    key={step.id}
                    disabled={selected.status === 'submitted'}
                    onClick={() => toggleProjectStep(selected.id, step.id)}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-3 transition ${
                      step.completed
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : 'bg-slate-900/70 border-slate-800 hover:border-blue-500/40'
                    } ${selected.status === 'submitted' ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    {step.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                    <span
                      className={`text-sm ${
                        step.completed ? 'line-through text-slate-400' : 'text-slate-100'
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submission */}
            {selected.status === 'submitted' ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-200">
                      Project Submitted &amp; Added to Portfolio!
                    </p>
                    <p className="text-xs text-slate-400">
                      Submitted on {selected.submittedAt} • {selected.submissionUrl}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
                <input
                  type="url"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="Optional GitHub / Demo URL (e.g. https://github.com/...)"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => {
                    submitProject(selected.id, repoUrl.trim() || undefined);
                    setRepoUrl('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {t('projects.submitProject')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

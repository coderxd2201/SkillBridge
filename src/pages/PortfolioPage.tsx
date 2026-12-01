import React, { useState } from 'react';
import { Award, Check, Copy, ExternalLink, FolderGit2, Map, Sparkles, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREER_OPTIONS } from '../data/mockData';

export const PortfolioPage: React.FC = () => {
  const { user, xp, level, streak, projects, skillNodes, badges, roadmap, totalStudyMinutes, t } =
    useApp();
  const [copied, setCopied] = useState(false);

  const career = CAREER_OPTIONS.find((c) => c.id === user?.careerGoal) ?? CAREER_OPTIONS[0];
  const submittedProjects = projects.filter((p) => p.status === 'submitted');
  const masteredSkills = skillNodes.filter((n) => n.mastered || n.progress >= 70);
  const unlockedBadges = badges.filter((b) => b.unlocked);
  const completedModules = roadmap.filter((m) => m.status === 'completed');

  const handleCopyShare = () => {
    const shareUrl = `${window.location.origin}/?portfolio=${encodeURIComponent(
      user?.name?.toLowerCase().replace(/\s+/g, '-') ?? 'student'
    )}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{t('portfolio.title')}</h2>
          <p className="text-sm text-slate-400 mt-0.5">{t('portfolio.subtitle')}</p>
        </div>
        <button
          onClick={handleCopyShare}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold flex items-center gap-2 shadow-lg cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Link Copied!' : t('portfolio.share')}
        </button>
      </div>

      {/* Professional Header Card */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-700/60 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-20 h-20 rounded-2xl bg-slate-800 border-2 border-cyan-400/60"
          />
          <div>
            <h3 className="font-display text-2xl font-bold text-white">{user?.name}</h3>
            <p className="text-sm text-cyan-400 font-medium">{career.title}</p>
            <p className="text-xs text-slate-400 mt-1">
              {user?.institution} • {user?.academicYear} • {user?.email}
            </p>
            <p className="text-xs text-slate-300 mt-2 max-w-xl">{user?.bio}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 shrink-0">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <p className="font-display text-xl font-bold text-white">{level}</p>
            <p className="text-[11px] text-slate-400">Level</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <p className="font-display text-xl font-bold text-cyan-400">{xp}</p>
            <p className="text-[11px] text-slate-400">Total XP</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <p className="font-display text-xl font-bold text-amber-400">{streak}d</p>
            <p className="text-[11px] text-slate-400">Streak</p>
          </div>
        </div>
      </div>

      {/* Completed Projects */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <FolderGit2 className="w-5 h-5 text-cyan-400" />
          <h3 className="font-display font-bold text-lg text-white">Completed Projects</h3>
        </div>
        {submittedProjects.length === 0 ? (
          <p className="text-xs text-slate-400">
            No projects submitted yet. Complete and submit a project in the Project Simulator to showcase it here!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {submittedProjects.map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl bg-slate-900/75 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-400">Verified Build</span>
                    <span className="text-[11px] text-slate-500">{proj.submittedAt}</span>
                  </div>
                  <h4 className="font-semibold text-white mt-1">{proj.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{proj.brief}</p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.skills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[11px] text-slate-300"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                  {proj.submissionUrl && (
                    <a
                      href={proj.submissionUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1"
                    >
                      Preview <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mastered Skills + Achievements + Milestones */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <h4 className="font-display font-bold text-base text-white">Skills Mastered</h4>
          </div>
          <div className="space-y-2.5">
            {masteredSkills.map((s) => (
              <div key={s.id} className="flex items-center justify-between text-xs">
                <span className="text-slate-200 font-medium">{s.name}</span>
                <span className="text-emerald-400 font-semibold">{s.progress}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-violet-400" />
            <h4 className="font-display font-bold text-base text-white">Certificates &amp; Badges</h4>
          </div>
          <div className="space-y-2">
            {unlockedBadges.map((b) => (
              <div key={b.id} className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
                <p className="text-xs font-semibold text-white">{b.title}</p>
                <p className="text-[11px] text-slate-400">{b.unlockedAt ?? 'Earned'}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h4 className="font-display font-bold text-base text-white">Milestones &amp; Stats</h4>
          </div>
          <div className="space-y-2 text-xs text-slate-300">
            <p className="flex items-center justify-between">
              <span>Roadmap Modules Done</span>
              <strong className="text-white">{completedModules.length}/{roadmap.length}</strong>
            </p>
            <p className="flex items-center justify-between">
              <span>Total Study Time</span>
              <strong className="text-white">{Math.round(totalStudyMinutes / 60)}h {totalStudyMinutes % 60}m</strong>
            </p>
            {completedModules.map((m) => (
              <div key={m.id} className="flex items-center gap-2 pt-1 text-emerald-300">
                <Map className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{m.milestone}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

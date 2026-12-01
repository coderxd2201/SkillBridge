import React from 'react';
import { Flame, Globe, Menu, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const { activeSection, t, language, setLanguage, xp, level, streak, setIsFloatingChatOpen } = useApp();

  const sectionTitleKey: Record<string, string> = {
    dashboard: 'nav.dashboard',
    roadmap: 'nav.roadmap',
    quests: 'nav.quests',
    games: 'nav.games',
    tests: 'nav.tests',
    assistant: 'nav.assistant',
    galaxy: 'nav.galaxy',
    projects: 'nav.projects',
    portfolio: 'nav.portfolio',
    focus: 'nav.focus',
    analytics: 'nav.analytics',
    settings: 'nav.settings',
  };

  return (
    <header className="sticky top-0 z-20 bg-[#070B14]/85 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="font-display text-lg sm:text-xl font-bold text-white">
            {t(sectionTitleKey[activeSection] ?? 'nav.dashboard')}
          </h1>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Streak Pill */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>
              {streak} {t('common.streak')}
            </span>
          </div>

          {/* Level & XP Pill */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-200 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              {t('common.level')} {level} • {xp} {t('common.xp')}
            </span>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700/70">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <select
              aria-label={t('common.language')}
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-slate-900">EN</option>
              <option value="hi" className="bg-slate-900">हिन्दी</option>
            </select>
          </div>

          {/* Quick AI Button */}
          <button
            onClick={() => setIsFloatingChatOpen(true)}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-90 text-white text-xs font-semibold shadow-md shadow-violet-600/20 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI</span>
          </button>
        </div>
      </div>
    </header>
  );
};

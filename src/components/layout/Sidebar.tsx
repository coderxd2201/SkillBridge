import React from 'react';
import {
  LayoutDashboard,
  Map,
  Sword,
  Gamepad2,
  ClipboardCheck,
  Bot,
  Orbit,
  FolderGit2,
  Briefcase,
  Timer,
  BarChart2,
  Settings,
  Sparkles,
  LogOut,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavSection } from '../../types';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: NavSection; labelKey: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', labelKey: 'nav.dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'roadmap', labelKey: 'nav.roadmap', icon: <Map className="w-4 h-4" /> },
  { id: 'quests', labelKey: 'nav.quests', icon: <Sword className="w-4 h-4" /> },
  { id: 'games', labelKey: 'nav.games', icon: <Gamepad2 className="w-4 h-4" /> },
  { id: 'tests', labelKey: 'nav.tests', icon: <ClipboardCheck className="w-4 h-4" /> },
  { id: 'assistant', labelKey: 'nav.assistant', icon: <Bot className="w-4 h-4" /> },
  { id: 'galaxy', labelKey: 'nav.galaxy', icon: <Orbit className="w-4 h-4" /> },
  { id: 'projects', labelKey: 'nav.projects', icon: <FolderGit2 className="w-4 h-4" /> },
  { id: 'portfolio', labelKey: 'nav.portfolio', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'focus', labelKey: 'nav.focus', icon: <Timer className="w-4 h-4" /> },
  { id: 'analytics', labelKey: 'nav.analytics', icon: <BarChart2 className="w-4 h-4" /> },
  { id: 'settings', labelKey: 'nav.settings', icon: <Settings className="w-4 h-4" /> },
];

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { activeSection, setActiveSection, t, user, level, xpInCurrentLevel, xpForNextLevel, logout } = useApp();

  const handleNav = (id: NavSection) => {
    setActiveSection(id);
    onCloseMobile();
  };

  const content = (
    <div className="flex flex-col h-full bg-[#090E1A]/95 border-r border-slate-800/80 w-64">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-md shadow-blue-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-base text-white tracking-tight">
              SkillBridge <span className="text-cyan-400">AI</span>
            </span>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">Student OS</p>
          </div>
        </div>
        <button
          onClick={onCloseMobile}
          className="lg:hidden text-slate-400 hover:text-white p-1"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-blue-600/25 via-violet-600/15 to-transparent text-white border border-blue-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <span className={active ? 'text-cyan-400' : 'text-slate-400'}>{item.icon}</span>
              <span className="truncate">{t(item.labelKey)}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Mini Profile + Level Progress */}
      {user && (
        <div className="p-3.5 border-t border-slate-800/80 bg-slate-900/40">
          <div className="flex items-center gap-2.5 mb-2.5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
            </div>
            <button
              onClick={logout}
              title={t('common.logout')}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-cyan-400 font-semibold">
                {t('common.level')} {level}
              </span>
              <span className="text-slate-400">
                {xpInCurrentLevel}/{xpForNextLevel} XP
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${Math.min(100, (xpInCurrentLevel / xpForNextLevel) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0 z-30">{content}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
};

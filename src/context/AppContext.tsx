import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ActivityItem,
  AppSettings,
  Badge,
  CareerOptionId,
  ChatMessage,
  FocusSession,
  Language,
  NavSection,
  NotificationToast,
  ProjectChallenge,
  Quest,
  RoadmapConfig,
  RoadmapModule,
  SkillLevel,
  SkillNode,
  TestResult,
  UserProfile,
} from '../types';
import {
  CAREER_OPTIONS,
  INITIAL_ACTIVITY,
  INITIAL_BADGES,
  INITIAL_PROJECTS,
  INITIAL_QUESTS,
  INITIAL_SKILL_NODES,
  WEEKLY_ACTIVITY_SEED,
  generateRoadmapForConfig,
} from '../data/mockData';
import { translate } from '../i18n/translations';

const STORAGE_KEY = 'skillbridge_ai_state_v1';

interface PersistedState {
  user: UserProfile | null;
  language: Language;
  xp: number;
  streak: number;
  roadmapConfig: RoadmapConfig;
  roadmap: RoadmapModule[];
  quests: Quest[];
  testHistory: TestResult[];
  skillNodes: SkillNode[];
  projects: ProjectChallenge[];
  badges: Badge[];
  activities: ActivityItem[];
  weeklyActivity: { day: string; minutes: number; xp: number }[];
  focusSessions: FocusSession[];
  chatMessages: ChatMessage[];
  settings: AppSettings;
  gamesPlayedCount: number;
  totalStudyMinutes: number;
}

const DEFAULT_ROADMAP_CONFIG: RoadmapConfig = {
  goal: 'Full-Stack Web Developer',
  careerId: 'fullstack',
  currentLevel: 'Beginner',
  hoursPerWeek: 10,
  targetDate: '2027-03-01',
  language: 'en',
  learningPreference: 'Hands-on',
};

function createDefaultState(): PersistedState {
  return {
    user: null,
    language: 'en',
    xp: 640,
    streak: 5,
    roadmapConfig: DEFAULT_ROADMAP_CONFIG,
    roadmap: generateRoadmapForConfig(DEFAULT_ROADMAP_CONFIG),
    quests: INITIAL_QUESTS,
    testHistory: [],
    skillNodes: INITIAL_SKILL_NODES,
    projects: INITIAL_PROJECTS,
    badges: INITIAL_BADGES,
    activities: INITIAL_ACTIVITY,
    weeklyActivity: WEEKLY_ACTIVITY_SEED,
    focusSessions: [],
    chatMessages: [
      {
        id: 'msg-welcome',
        role: 'assistant',
        content:
          'Welcome to **SkillBridge AI**! I am your personal AI Study Assistant. Choose a mode above (Explain, Notes, Quiz, Coding Help, Study Plan) and ask me anything!',
        mode: 'explain',
        timestamp: 'Just now',
      },
    ],
    settings: {
      breakReminders: true,
      soundEffects: true,
      ambientMode: true,
      dailyGoalMinutes: 60,
    },
    gamesPlayedCount: 0,
    totalStudyMinutes: 420,
  };
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const base = createDefaultState();
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
      roadmapConfig: { ...base.roadmapConfig, ...(parsed.roadmapConfig ?? {}) },
    };
  } catch {
    return createDefaultState();
  }
}

interface AppContextValue {
  user: UserProfile | null;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
  isFloatingChatOpen: boolean;
  setIsFloatingChatOpen: (open: boolean) => void;

  // Gamification
  xp: number;
  level: number;
  xpInCurrentLevel: number;
  xpForNextLevel: number;
  streak: number;
  badges: Badge[];
  activities: ActivityItem[];
  weeklyActivity: { day: string; minutes: number; xp: number }[];
  toasts: NotificationToast[];
  dismissToast: (id: string) => void;
  awardXP: (amount: number, reason: string, type?: ActivityItem['type']) => void;

  // Auth
  loginWithGmail: (email: string) => { isNewUser: boolean };
  completeRegistration: (details: {
    email: string;
    name: string;
    institution: string;
    academicYear: string;
    careerGoal: CareerOptionId;
    skillLevel: SkillLevel;
    hoursPerWeek: number;
    preferredLanguage: Language;
  }) => void;
  loginDemoUser: () => void;
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;

  // Roadmap
  roadmapConfig: RoadmapConfig;
  roadmap: RoadmapModule[];
  generateNewRoadmap: (config: RoadmapConfig) => void;
  toggleRoadmapTask: (moduleId: string, taskId: string) => void;

  // Quests
  quests: Quest[];
  startQuest: (questId: string) => void;
  completeQuest: (questId: string) => void;

  // Mini-Games
  gamesPlayedCount: number;
  recordGameWin: (gameName: string, score: number, xpEarned: number) => void;

  // Tests
  testHistory: TestResult[];
  recordTestResult: (result: TestResult, xpEarned: number) => void;

  // AI Assistant
  chatMessages: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;

  // Skill Galaxy
  skillNodes: SkillNode[];

  // Projects
  projects: ProjectChallenge[];
  toggleProjectStep: (projectId: string, stepId: string) => void;
  submitProject: (projectId: string, url?: string) => void;

  // Focus Room
  focusSessions: FocusSession[];
  totalStudyMinutes: number;
  recordFocusSession: (taskTitle: string, durationMinutes: number) => void;

  // Settings
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
  resetAllDemoData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const KNOWN_ACCOUNTS_KEY = 'skillbridge_known_accounts_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState(false);
  const [toasts, setToasts] = useState<NotificationToast[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const pushToast = (toast: Omit<NotificationToast, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const level = Math.floor(state.xp / 500) + 1;
  const xpInCurrentLevel = state.xp % 500;
  const xpForNextLevel = 500;

  const t = useMemo(() => (key: string) => translate(state.language, key), [state.language]);

  const setLanguage = (lang: Language) => {
    setState((prev) => ({
      ...prev,
      language: lang,
      user: prev.user ? { ...prev.user, preferredLanguage: lang } : null,
      roadmapConfig: { ...prev.roadmapConfig, language: lang },
    }));
  };

  const unlockBadgeIfNeeded = (
    badges: Badge[],
    badgeId: string,
    newlyUnlocked: Badge[]
  ): Badge[] => {
    return badges.map((b) => {
      if (b.id === badgeId && !b.unlocked) {
        const updated = { ...b, unlocked: true, unlockedAt: new Date().toISOString().slice(0, 10) };
        newlyUnlocked.push(updated);
        return updated;
      }
      return b;
    });
  };

  const awardXP = (amount: number, reason: string, type: ActivityItem['type'] = 'xp') => {
    setState((prev) => {
      const oldLevel = Math.floor(prev.xp / 500) + 1;
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 500) + 1;

      const updatedWeekly = prev.weeklyActivity.map((d, idx) =>
        idx === prev.weeklyActivity.length - 1 ? { ...d, xp: d.xp + amount } : d
      );

      const newActivity: ActivityItem = {
        id: `act-${Date.now()}`,
        title: reason,
        type,
        xpEarned: amount,
        timestamp: 'Just now',
      };

      if (newLevel > oldLevel) {
        pushToast({
          title: `Level Up! Level ${newLevel}`,
          subtitle: `You reached ${newXp} total XP`,
          type: 'level',
        });
      } else {
        pushToast({
          title: `+${amount} XP Earned`,
          subtitle: reason,
          xp: amount,
          type: 'xp',
        });
      }

      return {
        ...prev,
        xp: newXp,
        weeklyActivity: updatedWeekly,
        activities: [newActivity, ...prev.activities].slice(0, 20),
      };
    });
  };

  const loginWithGmail = (email: string): { isNewUser: boolean } => {
    const normalized = email.trim().toLowerCase();
    try {
      const raw = localStorage.getItem(KNOWN_ACCOUNTS_KEY);
      const accounts: Record<string, UserProfile> = raw ? JSON.parse(raw) : {};
      if (accounts[normalized]) {
        const existing = accounts[normalized];
        setState((prev) => ({
          ...prev,
          user: existing,
          language: existing.preferredLanguage,
        }));
        return { isNewUser: false };
      }
    } catch {
      // treat as new user
    }
    return { isNewUser: true };
  };

  const completeRegistration: AppContextValue['completeRegistration'] = (details) => {
    const normalized = details.email.trim().toLowerCase();
    const career = CAREER_OPTIONS.find((c) => c.id === details.careerGoal) ?? CAREER_OPTIONS[0];
    const newUser: UserProfile = {
      email: normalized,
      name: details.name.trim(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(details.name.trim())}`,
      institution: details.institution.trim(),
      academicYear: details.academicYear.trim(),
      bio: `Aspiring ${career.title} building real-world skills on SkillBridge AI.`,
      careerGoal: details.careerGoal,
      skillLevel: details.skillLevel,
      hoursPerWeek: details.hoursPerWeek,
      preferredLanguage: details.preferredLanguage,
      isRegistered: true,
      joinedAt: new Date().toISOString().slice(0, 10),
    };

    try {
      const raw = localStorage.getItem(KNOWN_ACCOUNTS_KEY);
      const accounts: Record<string, UserProfile> = raw ? JSON.parse(raw) : {};
      accounts[normalized] = newUser;
      localStorage.setItem(KNOWN_ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      // ignore
    }

    const config: RoadmapConfig = {
      goal: career.title,
      careerId: details.careerGoal,
      currentLevel: details.skillLevel,
      hoursPerWeek: details.hoursPerWeek,
      targetDate: '2027-03-01',
      language: details.preferredLanguage,
      learningPreference: 'Hands-on',
    };

    setState((prev) => ({
      ...prev,
      user: newUser,
      language: details.preferredLanguage,
      roadmapConfig: config,
      roadmap: generateRoadmapForConfig(config),
    }));
    setActiveSection('dashboard');
    pushToast({
      title: `Welcome, ${newUser.name}!`,
      subtitle: `${career.title} roadmap generated`,
      type: 'info',
    });
  };

  const loginDemoUser = () => {
    completeRegistration({
      email: 'aarav.sharma@gmail.com',
      name: 'Aarav Sharma',
      institution: 'National Institute of Technology',
      academicYear: '3rd Year B.Tech CSE',
      careerGoal: 'fullstack',
      skillLevel: 'Intermediate',
      hoursPerWeek: 12,
      preferredLanguage: state.language,
    });
  };

  const logout = () => {
    setState((prev) => ({ ...prev, user: null }));
    setActiveSection('dashboard');
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => {
      if (!prev.user) return prev;
      const updated = { ...prev.user, ...patch };
      try {
        const raw = localStorage.getItem(KNOWN_ACCOUNTS_KEY);
        const accounts: Record<string, UserProfile> = raw ? JSON.parse(raw) : {};
        accounts[updated.email] = updated;
        localStorage.setItem(KNOWN_ACCOUNTS_KEY, JSON.stringify(accounts));
      } catch {
        // ignore
      }
      return { ...prev, user: updated };
    });
  };

  const generateNewRoadmap = (config: RoadmapConfig) => {
    const modules = generateRoadmapForConfig(config);
    setState((prev) => ({
      ...prev,
      roadmapConfig: config,
      roadmap: modules,
    }));
    pushToast({
      title: 'AI Roadmap Generated',
      subtitle: `${modules.length} structured modules ready for ${config.goal}`,
      type: 'info',
    });
  };

  const toggleRoadmapTask = (moduleId: string, taskId: string) => {
    let xpDelta = 0;
    let taskTitle = '';

    setState((prev) => {
      const updatedRoadmap = prev.roadmap.map((mod, index, arr) => {
        if (mod.id !== moduleId) return mod;
        const tasks = mod.tasks.map((task) => {
          if (task.id !== taskId) return task;
          const nextCompleted = !task.completed;
          if (nextCompleted) {
            xpDelta = task.xp;
            taskTitle = task.title;
          }
          return { ...task, completed: nextCompleted };
        });

        const allDone = tasks.every((tk) => tk.completed);
        return {
          ...mod,
          tasks,
          status: allDone ? ('completed' as const) : ('active' as const),
        };
      });

      // Unlock next module if current module is completed
      for (let i = 0; i < updatedRoadmap.length - 1; i++) {
        if (updatedRoadmap[i].status === 'completed' && updatedRoadmap[i + 1].status === 'locked') {
          updatedRoadmap[i + 1] = { ...updatedRoadmap[i + 1], status: 'active' };
        }
      }

      if (xpDelta === 0) {
        return { ...prev, roadmap: updatedRoadmap };
      }

      return {
        ...prev,
        roadmap: updatedRoadmap,
        xp: prev.xp + xpDelta,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: `Completed roadmap task: ${taskTitle}`,
            type: 'xp' as const,
            xpEarned: xpDelta,
            timestamp: 'Just now',
          },
          ...prev.activities,
        ].slice(0, 20),
      };
    });

    if (xpDelta > 0) {
      pushToast({ title: `+${xpDelta} XP`, subtitle: taskTitle, xp: xpDelta, type: 'xp' });
    }
  };

  const startQuest = (questId: string) => {
    setState((prev) => ({
      ...prev,
      quests: prev.quests.map((q) => (q.id === questId && q.status === 'available' ? { ...q, status: 'in_progress' } : q)),
    }));
  };

  const completeQuest = (questId: string) => {
    const targetQuest = state.quests.find((q) => q.id === questId);
    if (!targetQuest || targetQuest.status === 'completed') return;

    setState((prev) => {
      const updatedQuests = prev.quests.map((q) =>
        q.id === questId ? { ...q, status: 'completed' as const, progress: q.target } : q
      );
      const completedCount = updatedQuests.filter((q) => q.status === 'completed').length;
      const newlyUnlocked: Badge[] = [];
      let updatedBadges = prev.badges;
      if (completedCount >= 2) {
        updatedBadges = unlockBadgeIfNeeded(updatedBadges, 'badge-quest-hunter', newlyUnlocked);
      }

      newlyUnlocked.forEach((b) =>
        pushToast({ title: `Badge Unlocked: ${b.title}`, subtitle: b.description, type: 'badge' })
      );

      return {
        ...prev,
        quests: updatedQuests,
        badges: updatedBadges,
        xp: prev.xp + targetQuest.xpReward,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: `Completed Quest: ${targetQuest.title}`,
            type: 'quest' as const,
            xpEarned: targetQuest.xpReward,
            timestamp: 'Just now',
          },
          ...prev.activities,
        ].slice(0, 20),
      };
    });

    pushToast({
      title: `Quest Completed! +${targetQuest.xpReward} XP`,
      subtitle: targetQuest.title,
      xp: targetQuest.xpReward,
      type: 'xp',
    });
  };

  const recordGameWin = (gameName: string, score: number, xpEarned: number) => {
    setState((prev) => {
      const newlyUnlocked: Badge[] = [];
      let updatedBadges = prev.badges;
      if (score >= 80) {
        updatedBadges = unlockBadgeIfNeeded(updatedBadges, 'badge-game-champ', newlyUnlocked);
      }
      newlyUnlocked.forEach((b) =>
        pushToast({ title: `Badge Unlocked: ${b.title}`, subtitle: b.description, type: 'badge' })
      );

      return {
        ...prev,
        gamesPlayedCount: prev.gamesPlayedCount + 1,
        xp: prev.xp + xpEarned,
        badges: updatedBadges,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: `Played ${gameName} (Score: ${score})`,
            type: 'game' as const,
            xpEarned,
            timestamp: 'Just now',
          },
          ...prev.activities,
        ].slice(0, 20),
      };
    });

    pushToast({
      title: `${gameName} Complete! +${xpEarned} XP`,
      subtitle: `Final Score: ${score}`,
      xp: xpEarned,
      type: 'xp',
    });
  };

  const recordTestResult = (result: TestResult, xpEarned: number) => {
    setState((prev) => {
      const newlyUnlocked: Badge[] = [];
      let updatedBadges = prev.badges;
      if (result.score >= 75) {
        updatedBadges = unlockBadgeIfNeeded(updatedBadges, 'badge-test-ace', newlyUnlocked);
      }
      newlyUnlocked.forEach((b) =>
        pushToast({ title: `Badge Unlocked: ${b.title}`, subtitle: b.description, type: 'badge' })
      );

      return {
        ...prev,
        testHistory: [result, ...prev.testHistory],
        xp: prev.xp + xpEarned,
        badges: updatedBadges,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: `Scored ${result.score}% on ${result.testTitle}`,
            type: 'test' as const,
            xpEarned,
            timestamp: 'Just now',
          },
          ...prev.activities,
        ].slice(0, 20),
      };
    });

    pushToast({
      title: `Assessment Submitted! +${xpEarned} XP`,
      subtitle: `${result.testTitle} — ${result.score}%`,
      xp: xpEarned,
      type: 'xp',
    });
  };

  const addChatMessage = (msg: ChatMessage) => {
    setState((prev) => ({
      ...prev,
      chatMessages: [...prev.chatMessages, msg],
    }));
  };

  const clearChat = () => {
    setState((prev) => ({
      ...prev,
      chatMessages: [prev.chatMessages[0]],
    }));
  };

  const toggleProjectStep = (projectId: string, stepId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const steps = p.steps.map((s) => (s.id === stepId ? { ...s, completed: !s.completed } : s));
        const anyDone = steps.some((s) => s.completed);
        return {
          ...p,
          steps,
          status: p.status === 'submitted' ? 'submitted' : anyDone ? 'in_progress' : 'not_started',
        };
      }),
    }));
  };

  const submitProject = (projectId: string, url?: string) => {
    const proj = state.projects.find((p) => p.id === projectId);
    if (!proj || proj.status === 'submitted') return;

    setState((prev) => {
      const newlyUnlocked: Badge[] = [];
      const updatedBadges = unlockBadgeIfNeeded(prev.badges, 'badge-builder', newlyUnlocked);
      newlyUnlocked.forEach((b) =>
        pushToast({ title: `Badge Unlocked: ${b.title}`, subtitle: b.description, type: 'badge' })
      );

      return {
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === projectId
            ? {
                ...p,
                status: 'submitted',
                submissionUrl: url || 'https://github.com/student/skillbridge-project',
                submittedAt: new Date().toISOString().slice(0, 10),
                steps: p.steps.map((s) => ({ ...s, completed: true })),
              }
            : p
        ),
        badges: updatedBadges,
        xp: prev.xp + proj.xpReward,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: `Submitted Project: ${proj.title}`,
            type: 'project' as const,
            xpEarned: proj.xpReward,
            timestamp: 'Just now',
          },
          ...prev.activities,
        ].slice(0, 20),
      };
    });

    pushToast({
      title: `Project Submitted! +${proj.xpReward} XP`,
      subtitle: `${proj.title} added to your Portfolio`,
      xp: proj.xpReward,
      type: 'xp',
    });
  };

  const recordFocusSession = (taskTitle: string, durationMinutes: number) => {
    const xpEarned = Math.max(25, durationMinutes * 3);
    setState((prev) => {
      const newlyUnlocked: Badge[] = [];
      const updatedBadges = unlockBadgeIfNeeded(prev.badges, 'badge-zen-focus', newlyUnlocked);
      newlyUnlocked.forEach((b) =>
        pushToast({ title: `Badge Unlocked: ${b.title}`, subtitle: b.description, type: 'badge' })
      );

      const session: FocusSession = {
        id: `focus-${Date.now()}`,
        taskTitle,
        durationMinutes,
        completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        xpEarned,
      };

      const updatedWeekly = prev.weeklyActivity.map((d, idx) =>
        idx === prev.weeklyActivity.length - 1
          ? { ...d, minutes: d.minutes + durationMinutes, xp: d.xp + xpEarned }
          : d
      );

      return {
        ...prev,
        focusSessions: [session, ...prev.focusSessions],
        totalStudyMinutes: prev.totalStudyMinutes + durationMinutes,
        weeklyActivity: updatedWeekly,
        badges: updatedBadges,
        xp: prev.xp + xpEarned,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: `Focus Session (${durationMinutes}m): ${taskTitle}`,
            type: 'focus' as const,
            xpEarned,
            timestamp: 'Just now',
          },
          ...prev.activities,
        ].slice(0, 20),
      };
    });

    pushToast({
      title: `Focus Complete! +${xpEarned} XP`,
      subtitle: `${durationMinutes} minutes on "${taskTitle}"`,
      xp: xpEarned,
      type: 'xp',
    });
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const resetAllDemoData = () => {
    const currentUser = state.user;
    const fresh = createDefaultState();
    setState({ ...fresh, user: currentUser });
    pushToast({ title: 'Demo Data Reset', subtitle: 'Workspace restored to clean defaults', type: 'info' });
  };

  const value: AppContextValue = {
    user: state.user,
    language: state.language,
    setLanguage,
    t,
    activeSection,
    setActiveSection,
    isFloatingChatOpen,
    setIsFloatingChatOpen,
    xp: state.xp,
    level,
    xpInCurrentLevel,
    xpForNextLevel,
    streak: state.streak,
    badges: state.badges,
    activities: state.activities,
    weeklyActivity: state.weeklyActivity,
    toasts,
    dismissToast,
    awardXP,
    loginWithGmail,
    completeRegistration,
    loginDemoUser,
    logout,
    updateProfile,
    roadmapConfig: state.roadmapConfig,
    roadmap: state.roadmap,
    generateNewRoadmap,
    toggleRoadmapTask,
    quests: state.quests,
    startQuest,
    completeQuest,
    gamesPlayedCount: state.gamesPlayedCount,
    recordGameWin,
    testHistory: state.testHistory,
    recordTestResult,
    chatMessages: state.chatMessages,
    addChatMessage,
    clearChat,
    skillNodes: state.skillNodes,
    projects: state.projects,
    toggleProjectStep,
    submitProject,
    focusSessions: state.focusSessions,
    totalStudyMinutes: state.totalStudyMinutes,
    recordFocusSession,
    settings: state.settings,
    updateSettings,
    resetAllDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

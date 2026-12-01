export type Language = 'en' | 'hi';

export type NavSection =
  | 'dashboard'
  | 'roadmap'
  | 'quests'
  | 'games'
  | 'tests'
  | 'assistant'
  | 'galaxy'
  | 'projects'
  | 'portfolio'
  | 'focus'
  | 'analytics'
  | 'settings';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CareerOptionId =
  | 'fullstack'
  | 'aiml'
  | 'datascience'
  | 'uiux'
  | 'cybersecurity'
  | 'cloud';

export interface CareerOption {
  id: CareerOptionId;
  title: string;
  titleHi: string;
  tagline: string;
  taglineHi: string;
  icon: string;
  color: string;
  coreSkills: string[];
}

export interface UserProfile {
  email: string;
  name: string;
  avatar: string;
  institution: string;
  academicYear: string;
  bio: string;
  careerGoal: CareerOptionId;
  skillLevel: SkillLevel;
  hoursPerWeek: number;
  preferredLanguage: Language;
  isRegistered: boolean;
  joinedAt: string;
}

export interface RoadmapTask {
  id: string;
  title: string;
  type: 'daily' | 'weekly' | 'project' | 'quiz';
  xp: number;
  duration: string;
  completed: boolean;
}

export interface RoadmapResource {
  title: string;
  type: 'Article' | 'Video' | 'Docs' | 'Interactive';
  duration: string;
}

export interface RoadmapModule {
  id: string;
  week: number;
  title: string;
  description: string;
  difficulty: SkillLevel;
  status: 'completed' | 'active' | 'locked';
  topics: string[];
  weeklyGoal: string;
  milestone: string;
  miniProject: string;
  resources: RoadmapResource[];
  tasks: RoadmapTask[];
}

export interface RoadmapConfig {
  goal: string;
  careerId: CareerOptionId;
  currentLevel: SkillLevel;
  hoursPerWeek: number;
  targetDate: string;
  language: Language;
  learningPreference: 'Visual' | 'Hands-on' | 'Reading' | 'Mixed';
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: 'Daily' | 'Weekly' | 'Skill' | 'Project' | 'Bonus';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  xpReward: number;
  estimatedTime: string;
  progress: number;
  target: number;
  status: 'available' | 'in_progress' | 'completed';
}

export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface TestItem {
  id: string;
  title: string;
  category: 'Topic' | 'Skill' | 'Mock Assessment' | 'Timed Quiz';
  topic: string;
  difficulty: SkillLevel;
  durationMinutes: number;
  xpReward: number;
  questions: TestQuestion[];
}

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  date: string;
  score: number;
  correctCount: number;
  totalCount: number;
  timeSpentSeconds: number;
  weakTopics: string[];
  answers: { questionId: string; selectedIndex: number; isCorrect: boolean }[];
}

export type AssistantMode =
  | 'explain'
  | 'notes'
  | 'quiz'
  | 'coding'
  | 'study_plan'
  | 'mistakes'
  | 'hints'
  | 'summarize';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode?: AssistantMode;
  timestamp: string;
}

export interface SkillNode {
  id: string;
  name: string;
  category: string;
  progress: number;
  mastered: boolean;
  unlocked: boolean;
  prerequisites: string[];
  x: number;
  y: number;
  color: string;
  description: string;
  recommendedActivities: string[];
  roadmapModules: string[];
}

export interface ProjectStep {
  id: string;
  title: string;
  completed: boolean;
}

export interface ProjectChallenge {
  id: string;
  title: string;
  brief: string;
  difficulty: SkillLevel;
  estimatedTime: string;
  xpReward: number;
  skills: string[];
  objectives: string[];
  requirements: string[];
  steps: ProjectStep[];
  status: 'not_started' | 'in_progress' | 'submitted';
  submissionUrl?: string;
  submittedAt?: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  type: 'xp' | 'quest' | 'test' | 'game' | 'project' | 'focus' | 'badge';
  xpEarned?: number;
  timestamp: string;
}

export interface FocusSession {
  id: string;
  taskTitle: string;
  durationMinutes: number;
  completedAt: string;
  xpEarned: number;
}

export interface NotificationToast {
  id: string;
  title: string;
  subtitle?: string;
  xp?: number;
  type: 'xp' | 'level' | 'badge' | 'info';
}

export interface AppSettings {
  breakReminders: boolean;
  soundEffects: boolean;
  ambientMode: boolean;
  dailyGoalMinutes: number;
}

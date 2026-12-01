import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Bot,
  Code2,
  FileText,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { checkAIHealth, generateAIResponse } from '../services/aiService';
import { AssistantMode } from '../types';
import { CAREER_OPTIONS } from '../data/mockData';

const MODES: { id: AssistantMode; label: string; icon: React.ReactNode; promptHint: string }[] = [
  { id: 'explain', label: 'Explain Concept', icon: <BookOpen className="w-4 h-4" />, promptHint: 'Explain React useMemo vs useCallback' },
  { id: 'notes', label: 'Generate Notes', icon: <FileText className="w-4 h-4" />, promptHint: 'Create concise notes on REST vs GraphQL' },
  { id: 'quiz', label: 'Quiz Me', icon: <HelpCircle className="w-4 h-4" />, promptHint: 'Quiz me on TypeScript generics' },
  { id: 'coding', label: 'Coding Help', icon: <Code2 className="w-4 h-4" />, promptHint: 'Help me solve Two Sum in O(n) time' },
  { id: 'study_plan', label: 'Study Plan', icon: <ListChecks className="w-4 h-4" />, promptHint: 'Build a 5-day study plan for System Design' },
  { id: 'mistakes', label: 'Explain Mistakes', icon: <Sparkles className="w-4 h-4" />, promptHint: 'Why did my async fetch return undefined?' },
  { id: 'hints', label: 'Give Hints', icon: <Lightbulb className="w-4 h-4" />, promptHint: 'Give me hints for Binary Search edge cases' },
  { id: 'summarize', label: 'Summarize Topic', icon: <Bot className="w-4 h-4" />, promptHint: 'Summarize OAuth 2.0 & JWT flow' },
];

export const AIAssistantPage: React.FC = () => {
  const { chatMessages, addChatMessage, clearChat, language, user, awardXP, t } = useApp();
  const [mode, setMode] = useState<AssistantMode>('explain');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState<{ connected: boolean; model?: string }>({ connected: false });

  useEffect(() => {
    checkAIHealth().then(setAiStatus);
  }, []);

  const careerTitle =
    CAREER_OPTIONS.find((c) => c.id === user?.careerGoal)?.title ?? 'Software Engineering';

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;
    const clean = textToSend.trim();
    setInput('');

    addChatMessage({
      id: `u-${Date.now()}`,
      role: 'user',
      content: clean,
      mode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    setLoading(true);
    const reply = await generateAIResponse({
      prompt: clean,
      mode,
      language,
      careerGoal: careerTitle,
      userName: user?.name ?? 'Student',
    });

    addChatMessage({
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: reply,
      mode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setLoading(false);
    if (chatMessages.length < 3) {
      awardXP(20, 'Engaged with AI Study Assistant', 'xp');
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)] flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">{t('ai.title')}</h2>
          <p className="text-sm text-slate-400">{t('ai.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <span
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 ${
              aiStatus.connected
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                aiStatus.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            {aiStatus.connected ? `Gemini Live (${aiStatus.model ?? 'gemini-2.5-flash'})` : 'Demo Fallback Mode'}
          </span>
          <button
            onClick={clearChat}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-600 text-xs text-slate-300 flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear History
          </button>
        </div>
      </div>

      {/* Mode Selector */}
      <div className="flex flex-wrap gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
              mode === m.id
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md'
                : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-600'
            }`}
          >
            {m.icon}
            {m.label}
          </button>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-card rounded-2xl border border-slate-800 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-slate-900/95 text-slate-200 border border-slate-700/70 rounded-bl-sm'
                }`}
              >
                {msg.content}
                <p className="text-[10px] opacity-60 mt-1.5">{msg.timestamp}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-cyan-400 animate-pulse">
              <Sparkles className="w-4 h-4" />
              {t('ai.thinking')}
            </div>
          )}
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-950/40 flex gap-2 overflow-x-auto">
          {MODES.slice(0, 4).map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id);
                sendMessage(m.promptHint);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 whitespace-nowrap cursor-pointer"
            >
              {m.promptHint}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-3.5 border-t border-slate-800 bg-slate-900/80 flex gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('ai.placeholder')}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t('ai.send')}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

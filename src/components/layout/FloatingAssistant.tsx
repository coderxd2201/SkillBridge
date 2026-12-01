import React, { useState } from 'react';
import { Bot, Maximize2, Send, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateAIResponse } from '../../services/aiService';
import { AssistantMode } from '../../types';
import { CAREER_OPTIONS } from '../../data/mockData';

export const FloatingAssistant: React.FC = () => {
  const {
    isFloatingChatOpen,
    setIsFloatingChatOpen,
    setActiveSection,
    chatMessages,
    addChatMessage,
    language,
    user,
    t,
  } = useApp();

  const [input, setInput] = useState('');
  const [mode, setMode] = useState<AssistantMode>('explain');
  const [loading, setLoading] = useState(false);

  const careerTitle =
    CAREER_OPTIONS.find((c) => c.id === user?.careerGoal)?.title ?? 'Software Engineering';

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput('');

    addChatMessage({
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      mode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    setLoading(true);
    const reply = await generateAIResponse({
      prompt: text,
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
  };

  return (
    <>
      {!isFloatingChatOpen && (
        <button
          onClick={() => setIsFloatingChatOpen(true)}
          className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-white shadow-xl shadow-blue-600/30 flex items-center justify-center hover:scale-105 transition cursor-pointer"
          aria-label="Open AI Study Assistant"
        >
          <Sparkles className="w-6 h-6" />
        </button>
      )}

      {isFloatingChatOpen && (
        <div className="fixed bottom-5 right-5 z-40 w-[92vw] max-w-md h-[520px] glass-card rounded-2xl border border-slate-700/70 shadow-2xl flex flex-col overflow-hidden animate-pop-in">
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t('ai.title')}</p>
                <p className="text-[11px] text-cyan-400">
                  {language === 'hi' ? 'हिन्दी मोड सक्रिय' : 'English Mode Active'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setIsFloatingChatOpen(false);
                  setActiveSection('assistant');
                }}
                title="Expand to full AI Assistant"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsFloatingChatOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="px-3 py-2 border-b border-slate-800/80 flex gap-1.5 overflow-x-auto bg-slate-950/40">
            {(
              [
                ['explain', 'Explain'],
                ['notes', 'Notes'],
                ['quiz', 'Quiz Me'],
                ['coding', 'Code Help'],
                ['hints', 'Hints'],
              ] as [AssistantMode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  mode === m
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-bl-sm'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-xs text-cyan-400 animate-pulse px-2">{t('ai.thinking')}</div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 border-t border-slate-800 bg-slate-900/70 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('ai.placeholder')}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

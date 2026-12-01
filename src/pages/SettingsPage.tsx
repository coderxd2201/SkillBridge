import React, { useState } from 'react';
import { Check, LogOut, RotateCcw, Save, User, Globe, Sliders } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREER_OPTIONS } from '../data/mockData';
import { CareerOptionId, Language } from '../types';

export const SettingsPage: React.FC = () => {
  const {
    user,
    updateProfile,
    language,
    setLanguage,
    settings,
    updateSettings,
    resetAllDemoData,
    logout,
    t,
  } = useApp();

  const [name, setName] = useState(user?.name ?? '');
  const [institution, setInstitution] = useState(user?.institution ?? '');
  const [academicYear, setAcademicYear] = useState(user?.academicYear ?? '');
  const [careerGoal, setCareerGoal] = useState<CareerOptionId>(user?.careerGoal ?? 'fullstack');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateProfile({
      name: name.trim(),
      institution: institution.trim(),
      academicYear: academicYear.trim(),
      careerGoal,
      bio: bio.trim(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">{t('settings.title')}</h2>
        <p className="text-sm text-slate-400 mt-0.5">{t('settings.subtitle')}</p>
      </div>

      {/* Profile Editor */}
      <form onSubmit={handleSaveProfile} className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <User className="w-5 h-5 text-cyan-400" />
          <h3 className="font-display font-bold text-base text-white">{t('settings.profile')}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Gmail</label>
            <input
              type="email"
              value={user?.email ?? ''}
              disabled
              className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-400 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Institution</label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Academic Year / Role</label>
            <input
              type="text"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-300 mb-1">Career Goal</label>
            <select
              value={careerGoal}
              onChange={(e) => setCareerGoal(e.target.value as CareerOptionId)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
            >
              {CAREER_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-300 mb-1">Bio</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? 'Saved!' : t('common.save')}
        </button>
      </form>

      {/* Language & Preferences */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Sliders className="w-5 h-5 text-violet-400" />
          <h3 className="font-display font-bold text-base text-white">{t('settings.preferences')}</h3>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-cyan-400" />
            <div>
              <p className="text-sm font-medium text-white">{t('common.language')}</p>
              <p className="text-xs text-slate-400">Applies to UI &amp; AI Assistant responses</p>
            </div>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white"
          >
            <option value="en">{t('common.english')}</option>
            <option value="hi">{t('common.hindi')}</option>
          </select>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-sm font-medium text-white">Focus Room Break Reminders</p>
            <p className="text-xs text-slate-400">Notify when a Pomodoro sprint ends</p>
          </div>
          <input
            type="checkbox"
            checked={settings.breakReminders}
            onChange={(e) => updateSettings({ breakReminders: e.target.checked })}
            className="w-4 h-4 accent-blue-500 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-sm font-medium text-white">Ambient Visual Effects</p>
            <p className="text-xs text-slate-400">Subtle background nebula glow in Focus Room</p>
          </div>
          <input
            type="checkbox"
            checked={settings.ambientMode}
            onChange={(e) => updateSettings({ ambientMode: e.target.checked })}
            className="w-4 h-4 accent-blue-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Data & Account Actions */}
      <div className="glass-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-base text-white">{t('settings.data')}</h3>
          <p className="text-xs text-slate-400">Reset demo progress or sign out of your Gmail session</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={resetAllDemoData}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {t('settings.resetDemo')}
          </button>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-semibold text-rose-300 flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> {t('common.logout')}
          </button>
        </div>
      </div>
    </div>
  );
};

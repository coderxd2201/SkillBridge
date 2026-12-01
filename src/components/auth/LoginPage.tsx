import React, { useState } from 'react';
import {
  Sparkles,
  Mail,
  ArrowRight,
  GraduationCap,
  Code2,
  Brain,
  BarChart3,
  Palette,
  ShieldCheck,
  Cloud,
  CheckCircle2,
  Globe,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CAREER_OPTIONS } from '../../data/mockData';
import { CareerOptionId, Language, SkillLevel } from '../../types';

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
  Palette: <Palette className="w-5 h-5" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5" />,
  Cloud: <Cloud className="w-5 h-5" />,
};

export const LoginPage: React.FC = () => {
  const { loginWithGmail, completeRegistration, loginDemoUser, language, setLanguage, t } = useApp();

  const [step, setStep] = useState<'gmail' | 'register'>('gmail');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  // First-time registration fields
  const [name, setName] = useState('');
  const [institution, setInstitution] = useState('');
  const [academicYear, setAcademicYear] = useState('2nd Year B.Tech');
  const [careerGoal, setCareerGoal] = useState<CareerOptionId>('fullstack');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('Beginner');
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [prefLang, setPrefLang] = useState<Language>(language);
  const [formError, setFormError] = useState('');

  const handleGmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || !/^[^\s@]+@gmail\.com$/.test(cleaned)) {
      setEmailError('Please enter a valid @gmail.com address (e.g. alex@gmail.com).');
      return;
    }
    setEmailError('');
    const { isNewUser } = loginWithGmail(cleaned);
    if (isNewUser) {
      const suggestedName = cleaned
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      setName(suggestedName);
      setStep('register');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !institution.trim() || !academicYear.trim()) {
      setFormError('Please fill in your name, institution, and academic year/role.');
      return;
    }
    setFormError('');
    completeRegistration({
      email,
      name,
      institution,
      academicYear,
      careerGoal,
      skillLevel,
      hoursPerWeek,
      preferredLanguage: prefLang,
    });
  };

  return (
    <div className="min-h-screen bg-[#070B14] relative overflow-hidden flex flex-col justify-center items-center px-4 py-10">
      {/* Ambient background gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* Top bar with Brand + Language selector */}
      <div className="relative z-10 w-full max-w-5xl flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/25">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              SkillBridge <span className="text-cyan-400">AI</span>
            </span>
            <p className="text-xs text-slate-400">Personalized Learning & Career OS</p>
          </div>
        </div>

        <div className="flex items-center gap-2 glass-card rounded-xl px-3 py-1.5">
          <Globe className="w-4 h-4 text-cyan-400" />
          <select
            aria-label="Language"
            value={language}
            onChange={(e) => {
              const lang = e.target.value as Language;
              setLanguage(lang);
              setPrefLang(lang);
            }}
            className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="en" className="bg-slate-900">English</option>
            <option value="hi" className="bg-slate-900">हिन्दी (Hindi)</option>
          </select>
        </div>
      </div>

      {step === 'gmail' ? (
        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-medium">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              AI-Powered Career Acceleration
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {t('auth.welcomeTitle')}
            </h1>
            <p className="text-slate-400 text-base leading-relaxed">
              {t('auth.welcomeSubtitle')}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { label: 'AI Custom Roadmaps', desc: 'Tailored to your goal & pace' },
                { label: 'Gamified Quests & XP', desc: 'Streaks, badges & levels' },
                { label: '6 Playable Mini-Games', desc: 'Debug, logic & algorithm drills' },
                { label: 'Skill Galaxy & Portfolio', desc: 'Visual mastery & proof of work' },
              ].map((item) => (
                <div key={item.label} className="glass-card rounded-xl p-3.5">
                  <p className="text-sm font-semibold text-slate-100">{item.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Gmail Sign-In Card */}
          <div className="lg:col-span-6">
            <div className="glass-card rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-700/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-white">{t('auth.signInGmail')}</h2>
                  <p className="text-xs text-slate-400">
                    New Gmail? You&apos;ll choose your career &amp; profile details next.
                  </p>
                </div>
              </div>

              <form onSubmit={handleGmailSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    {t('auth.emailLabel')}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError('');
                      }}
                      placeholder={t('auth.emailPlaceholder')}
                      className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                  {emailError && <p className="text-xs text-rose-400 mt-1.5">{emailError}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition cursor-pointer"
                >
                  {t('auth.continueGmail')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-800" />
                <span className="text-xs text-slate-500 uppercase tracking-wider">or</span>
                <div className="h-px flex-1 bg-slate-800" />
              </div>

              <button
                type="button"
                onClick={loginDemoUser}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                {t('auth.quickDemo')} (aarav.sharma@gmail.com)
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* First-Time Registration & Career Option Selection */
        <div className="relative z-10 w-full max-w-4xl glass-card rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-700/60 animate-pop-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-medium text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                First-Time Registration • {email}
              </span>
              <h2 className="font-display text-2xl font-bold text-white mt-2">
                {t('auth.firstTimeTitle')}
              </h2>
              <p className="text-sm text-slate-400 mt-0.5">{t('auth.firstTimeSubtitle')}</p>
            </div>
            <button
              type="button"
              onClick={() => setStep('gmail')}
              className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
            >
              Change Gmail
            </button>
          </div>

          <form onSubmit={handleRegisterSubmit} className="space-y-6">
            {/* Student Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t('auth.fullName')} *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Verma"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t('auth.institution')} *
                </label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="e.g. IIT Delhi / ABC College"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t('auth.academicYear')} *
                </label>
                <input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="e.g. 2nd Year B.Tech"
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Career Option Picker */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2.5">
                {t('auth.chooseCareer')} *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CAREER_OPTIONS.map((option) => {
                  const selected = careerGoal === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setCareerGoal(option.id)}
                      className={`text-left p-3.5 rounded-xl border transition cursor-pointer relative ${
                        selected
                          ? 'bg-blue-600/15 border-blue-500 shadow-lg shadow-blue-500/10'
                          : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      {selected && (
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 absolute top-3 right-3" />
                      )}
                      <div
                        className={`w-9 h-9 rounded-lg bg-gradient-to-br ${option.color} flex items-center justify-center text-white mb-2.5`}
                      >
                        {iconMap[option.icon]}
                      </div>
                      <p className="font-semibold text-sm text-white">
                        {language === 'hi' ? option.titleHi : option.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {language === 'hi' ? option.taglineHi : option.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Skill Level, Weekly Hours, Preferred Language */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t('auth.skillLevel')}
                </label>
                <select
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t('auth.hoursWeek')}: <span className="text-cyan-400 font-semibold">{hoursPerWeek}h</span>
                </label>
                <input
                  type="range"
                  min={3}
                  max={35}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-blue-500 mt-2"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {t('common.language')}
                </label>
                <select
                  value={prefLang}
                  onChange={(e) => setPrefLang(e.target.value as Language)}
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </div>
            </div>

            {formError && <p className="text-xs text-rose-400">{formError}</p>}

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 hover:opacity-95 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {t('auth.launchWorkspace')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

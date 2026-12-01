import React, { useState } from 'react';
import { CheckCircle2, Lock, Orbit, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SkillGalaxyPage: React.FC = () => {
  const { skillNodes, setActiveSection, t } = useApp();
  const [selectedId, setSelectedId] = useState<string>(skillNodes[0]?.id ?? 'prog');

  const selected = skillNodes.find((n) => n.id === selectedId) ?? skillNodes[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">{t('galaxy.title')}</h2>
        <p className="text-sm text-slate-400 mt-0.5">{t('galaxy.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Constellation Map */}
        <div className="lg:col-span-8 glass-card rounded-2xl p-4 sm:p-6 relative overflow-hidden min-h-[460px] border border-slate-700/60 bg-[#050811]">
          {/* Subtle starfield dots */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(148,163,184,0.45) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {skillNodes.map((node) =>
              node.prerequisites.map((preId) => {
                const pre = skillNodes.find((n) => n.id === preId);
                if (!pre) return null;
                return (
                  <line
                    key={`${pre.id}-${node.id}`}
                    x1={`${pre.x}%`}
                    y1={`${pre.y}%`}
                    x2={`${node.x}%`}
                    y2={`${node.y}%`}
                    stroke={node.unlocked ? 'rgba(56, 189, 248, 0.38)' : 'rgba(100, 116, 139, 0.25)'}
                    strokeWidth="2"
                    strokeDasharray={node.unlocked ? undefined : '5 5'}
                  />
                );
              })
            )}
          </svg>

          {/* Skill Planets */}
          {skillNodes.map((node) => {
            const isSelected = node.id === selected?.id;
            return (
              <button
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute z-10 group flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                    isSelected ? 'scale-115 ring-4 ring-cyan-400/30' : 'group-hover:scale-110'
                  } ${!node.unlocked ? 'opacity-50 grayscale' : ''}`}
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${node.color}, #0F172A)`,
                    borderColor: node.mastered ? '#34D399' : isSelected ? '#22D3EE' : 'rgba(255,255,255,0.25)',
                    boxShadow: node.unlocked ? `0 0 24px -4px ${node.color}88` : undefined,
                  }}
                >
                  {!node.unlocked ? (
                    <Lock className="w-4 h-4 text-slate-300" />
                  ) : node.mastered ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                  ) : (
                    <Orbit className="w-5 h-5 text-white" />
                  )}
                </div>
                <span className="mt-1.5 px-2 py-0.5 rounded-md bg-slate-950/90 border border-slate-800 text-[11px] font-semibold text-slate-100 whitespace-nowrap">
                  {node.name} ({node.progress}%)
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Skill Inspector */}
        {selected && (
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 space-y-5 border border-slate-700/60">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-cyan-400">{selected.category}</span>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">{selected.name}</h3>
              </div>
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                  selected.mastered
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : selected.unlocked
                    ? 'bg-blue-500/15 text-blue-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {selected.mastered ? 'Mastered' : selected.unlocked ? 'Active' : 'Locked'}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{selected.description}</p>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Mastery Progress</span>
                <span className="text-white font-semibold">{selected.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${selected.progress}%`, backgroundColor: selected.color }}
                />
              </div>
            </div>

            {selected.prerequisites.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Prerequisites
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.prerequisites.map((pid) => {
                    const pNode = skillNodes.find((n) => n.id === pid);
                    return (
                      <span
                        key={pid}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300"
                      >
                        {pNode?.name ?? pid}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Recommended Activities
              </p>
              <ul className="space-y-1.5 text-xs text-slate-200">
                {selected.recommendedActivities.map((act) => (
                  <li key={act} className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setActiveSection('roadmap')}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Open Related Roadmap <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

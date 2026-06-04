import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { lessonsData, type Lesson } from '../data/lessons';
import { GlassCard } from '../components/GlassCard';
import { PromptGenerator } from '../components/PromptGenerator';
import { AIDebuggerDemo } from '../components/AIDebuggerDemo';
import { AIComponentBuilder } from '../components/AIComponentBuilder';
import { 
  Award, PlayCircle, RefreshCw, Terminal, Bug, Cpu
} from 'lucide-react';

interface DashboardProps {
  setCurrentTab: (tab: string) => void;
  setSelectedLesson: (lesson: Lesson) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setCurrentTab, setSelectedLesson }) => {
  const { theme, completedLessons, currentLessonId, resetProgress } = useStore();
  const isDark = theme === 'dark';

  const [aiToolTab, setAiToolTab] = useState<'prompt' | 'debugger' | 'builder'>('prompt');

  // Stats calculation
  const totalLessons = lessonsData.length;
  const completedCount = completedLessons.length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  // Resume lesson
  const currentLesson = lessonsData.find(l => l.id === currentLessonId) || lessonsData[0];

  // Modules progress mapping
  const modules = [
    { id: 1, title: 'AI Web Foundations', lessonsRange: [1, 6] },
    { id: 2, title: 'JS & DOM Manipulation', lessonsRange: [7, 12] },
    { id: 3, title: 'React.js & Architecture', lessonsRange: [13, 18] },
    { id: 4, title: 'Advanced Frontend Workflows', lessonsRange: [19, 24] },
    { id: 5, title: 'AI Projects & Deployment', lessonsRange: [25, 30] },
    { id: 6, title: 'Advanced Performance & Integrations', lessonsRange: [31, 40] },
  ];

  const getModuleProgress = (range: number[]) => {
    const moduleLessons = lessonsData.filter(l => l.id >= range[0] && l.id <= range[1]);
    const completedModuleLessons = moduleLessons.filter(l => completedLessons.includes(l.id));
    return {
      total: moduleLessons.length,
      completed: completedModuleLessons.length,
      percent: Math.round((completedModuleLessons.length / moduleLessons.length) * 100)
    };
  };

  const handleResume = () => {
    setSelectedLesson(currentLesson);
    setCurrentTab('lesson');
  };

  return (
    <div className={`min-h-screen p-4 sm:p-6 lg:p-8 transition-colors duration-300 ${
      isDark ? 'text-slate-100' : 'text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Foydalanuvchi Dashboard-i</h1>
            <p className="text-sm text-slate-400 mt-1">O'quv ko'rsatkichlaringizni kuzating va AI asboblaridan foydalaning.</p>
          </div>
          {completedCount > 0 && (
            <button
              onClick={resetProgress}
              className="flex items-center gap-1.5 px-4 py-2 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 rounded-xl text-xs font-semibold self-start sm:self-center transition-all duration-300 active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Progressni Nolga tushirish
            </button>
          )}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Progress Card */}
          <GlassCard hoverable={false} className="flex items-center gap-6 relative overflow-hidden">
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  className="stroke-slate-200 dark:stroke-slate-900"
                  strokeWidth="6"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  className="stroke-indigo-500"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 32}
                  strokeDashoffset={2 * Math.PI * 32 * (1 - progressPercent / 100)}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-black text-lg">
                {progressPercent}%
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Umumiy Progress
              </div>
              <div className="text-xl font-bold mt-1">
                {completedCount} / {totalLessons} dars yakunlandi
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {progressPercent === 100 
                  ? 'Ajoyib! Kursni to\'liq bitirdingiz! 🎉'
                  : progressPercent > 50 
                    ? 'Yarim yo\'ldan o\'tdingiz, davom eting! 💪'
                    : 'Yaxshi boshlanish, oldinga harakat qiling! 🚀'}
              </p>
            </div>
          </GlassCard>

          {/* Last Lesson Card */}
          <GlassCard hoverable={false} className="flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Oxirgi dars (Tavsiya etiladi)
              </div>
              <div className="font-bold text-lg text-slate-100 dark:text-slate-100 mt-2 truncate">
                {currentLesson.title}
              </div>
              <div className="text-xs text-indigo-400 mt-1">
                Modul {currentLesson.module}: {currentLesson.moduleTitle}
              </div>
            </div>
            <button
              onClick={handleResume}
              className="mt-4 flex items-center justify-center gap-1.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-lg shadow-indigo-500/10"
            >
              <PlayCircle className="w-4 h-4" />
              Darsni davom ettirish
            </button>
          </GlassCard>

          {/* Achievements Card */}
          <GlassCard hoverable={false} className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Yutuqlaringiz (Badges)
              </div>
              <div className="text-lg font-bold mt-1 text-slate-100 dark:text-slate-100">
                {completedCount === 40
                  ? 'Grand Vibecoder'
                  : completedCount >= 25
                    ? 'React Master'
                    : completedCount >= 12
                      ? 'JavaScript Explorer'
                      : 'AI Novice'}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                {completedCount} ta dars bajargani uchun berildi.
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Mid-Row: Module Map and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Module checklist */}
          <div className="col-span-1 lg:col-span-1 space-y-4">
            <h3 className="font-bold text-lg">Modullar Bo'yicha Progress</h3>
            <div className="space-y-3">
              {modules.map((m) => {
                const prog = getModuleProgress(m.lessonsRange);
                return (
                  <div 
                    key={m.id} 
                    className={`p-4 rounded-xl border transition-all ${
                      isDark ? 'bg-slate-900/40 border-slate-900' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                      <span className="truncate max-w-[180px]">{m.title}</span>
                      <span className="text-indigo-400">{prog.completed}/{prog.total} dars</span>
                    </div>
                    {/* Progress line */}
                    <div className="w-full bg-slate-900 dark:bg-slate-950 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="bg-indigo-500 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${prog.percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive AI Tools Section */}
          <div className="col-span-1 lg:col-span-2 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h3 className="font-bold text-lg">Interaktiv AI Laboratoriya</h3>
              {/* Tab Selector */}
              <div className="flex bg-slate-900/60 p-1.5 rounded-xl border border-slate-800 self-start sm:self-center">
                {[
                  { id: 'prompt', label: 'Prompt Builder', icon: Terminal },
                  { id: 'debugger', label: 'AI Debugger', icon: Bug },
                  { id: 'builder', label: 'UI Builder', icon: Cpu },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setAiToolTab(tab.id as any)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        aiToolTab === tab.id
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab content renders dynamic tools */}
            <div className="transition-all duration-300">
              {aiToolTab === 'prompt' && <PromptGenerator />}
              {aiToolTab === 'debugger' && <AIDebuggerDemo />}
              {aiToolTab === 'builder' && <AIComponentBuilder />}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

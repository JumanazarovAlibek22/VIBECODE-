import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { useStore } from '../store/useStore';
import { copyText } from '../utils/clipboard';
import { Copy, Check, Terminal } from 'lucide-react';

export const PromptGenerator: React.FC = () => {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  const [role, setRole] = useState('Senior React Developer');
  const [tech, setTech] = useState('React + TypeScript + Tailwind CSS');
  const [task, setTask] = useState('Komponent yaratish');
  const [description, setDescription] = useState('Glassmorphic login formasi');
  const [copied, setCopied] = useState(false);

  const roles = ['Senior React Developer', 'UI/UX Specialisti', 'QA Test Engineer', 'Security Expert'];
  const techs = ['React + TypeScript + Tailwind CSS', 'Next.js (App Router)', 'Vanilla JS + CSS Grid', 'HTML5 + Semantic CSS'];
  const tasks = ['Komponent yaratish', 'Kodni refactoring qilish', 'Vitest unit test yozish', 'Koddagi bugni topish'];

  const generatedPrompt = `Sen juda tajribali va professional ${role}san.
Menga ${tech} texnologiyalaridan foydalangan holda quyidagi vazifani bajarish uchun kod yozib ber:
Vazifa turi: ${task}
Vazifa tavsifi: ${description}

Cheklovlar va qoidalar:
1. Kod to'liq tiplashtirilgan (TypeScript) va toza (Clean code) bo'lsin.
2. Responsive bo'lsin, mobil va desktop formatlarda chiroyli chiqsin.
3. Keraksiz ortiqcha tushuntirishlarsiz, to'g'ridan-to'g'ri tayyor kod snippetini taqdim et.`;

  const copyToClipboard = async () => {
    const success = await copyText(generatedPrompt);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <GlassCard hoverable={false} className="w-full relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center">
          <Terminal className="w-4 h-4" />
        </div>
        <h3 className="font-bold text-lg text-slate-100 dark:text-slate-100">
          AI Prompt Muhandisi (Generator)
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Role Select */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            AI Rolini Tanlang
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={`w-full p-2.5 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-indigo-500 outline-none ${
              isDark
                ? 'bg-slate-900/60 border-slate-800 text-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            {roles.map((r) => (
              <option key={r} value={r} className={isDark ? 'bg-slate-900' : 'bg-white'}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Tech Select */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            Texnologiyalar
          </label>
          <select
            value={tech}
            onChange={(e) => setTech(e.target.value)}
            className={`w-full p-2.5 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-indigo-500 outline-none ${
              isDark
                ? 'bg-slate-900/60 border-slate-800 text-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            {techs.map((t) => (
              <option key={t} value={t} className={isDark ? 'bg-slate-900' : 'bg-white'}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Task Select */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            Vazifa Turi
          </label>
          <select
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className={`w-full p-2.5 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-indigo-500 outline-none ${
              isDark
                ? 'bg-slate-900/60 border-slate-800 text-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            {tasks.map((tk) => (
              <option key={tk} value={tk} className={isDark ? 'bg-slate-900' : 'bg-white'}>
                {tk}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Description input */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
          Vazifa haqida batafsil yozing (Prompt Context)
        </label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Masalan: neon animatsiyali sidebar navigatsiya paneli..."
          className={`w-full p-3 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-indigo-500 outline-none ${
            isDark
              ? 'bg-slate-900/60 border-slate-800 text-slate-200'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        />
      </div>

      {/* Output prompt area */}
      <div className="relative mt-4">
        <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
          Natija (Tayyor Prompt)
        </label>
        <div className={`p-4 rounded-xl border font-mono text-xs whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto ${
          isDark
            ? 'bg-slate-950 border-slate-900 text-slate-300'
            : 'bg-slate-100 border-slate-200 text-slate-800'
        }`}>
          {generatedPrompt}
        </div>
        <button
          onClick={copyToClipboard}
          className={`absolute top-8 right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md transition-all active:scale-95 ${
            copied
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Nusxalandi!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Nusxalash
            </>
          )}
        </button>
      </div>
    </GlassCard>
  );
};

import React from 'react';
import { useStore } from '../store/useStore';
import { Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  return (
    <footer className={`border-t transition-colors duration-300 py-12 ${
      isDark 
        ? 'bg-slate-950/60 border-slate-900 text-slate-400' 
        : 'bg-slate-50 border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-violet-400 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
                VIBECODE ACADEMY
              </span>
            </div>
            <p className="text-sm max-w-sm mb-4 leading-relaxed">
              Frontend va Sun'iy Intellekt dunyosini professional darajada o'rgatuvchi, vibecoding metodologiyasiga asoslangan o'quv platformasi.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 dark:text-slate-100 text-sm tracking-wider uppercase mb-4">
              Dasturlarimiz
            </h4>
            <ul className="space-y-2 text-sm">
              <li>Web Foundations</li>
              <li>JavaScript & DOM</li>
              <li>React.js & Architecture</li>
              <li>Advanced AI Workflows</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-200 dark:text-slate-100 text-sm tracking-wider uppercase mb-4">
              Texnologiyalar
            </h4>
            <ul className="space-y-2 text-sm">
              <li>React + TypeScript</li>
              <li>Tailwind CSS</li>
              <li>Framer Motion</li>
              <li>Zustand Store</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p>&copy; {new Date().getFullYear()} VibeCode Academy. Barcha huquqlar himoyalangan.</p>
          <p className="flex items-center gap-1">
            Dasturchilar uchun <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> va AI yordamida yaratildi.
          </p>
        </div>
      </div>
    </footer>
  );
};

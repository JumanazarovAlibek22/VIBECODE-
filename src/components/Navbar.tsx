import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { lessonsData } from '../data/lessons';
import { Sun, Moon, Sparkles, Menu, X, BookOpen, LayoutDashboard, Compass } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab }) => {
  const { theme, setTheme, completedLessons } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  const totalLessons = lessonsData.length;
  const progressPercent = Math.round((completedLessons.length / totalLessons) * 100);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const navLinks = [
    { id: 'landing', label: 'Taqdimot', icon: Compass },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'Darslar', icon: BookOpen },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-950/80 border-b border-slate-900/60 text-slate-100' 
        : 'bg-white/80 border-b border-slate-200/60 text-slate-900'
    } backdrop-blur-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentTab('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-violet-400 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
                VIBECODE
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                Academy &amp; AI
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = currentTab === link.id || (link.id === 'courses' && currentTab === 'lesson');
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      setCurrentTab(link.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? theme === 'dark'
                          ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20'
                          : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                        : 'text-slate-400 hover:text-indigo-500 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 border border-transparent'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* Progress circular tag */}
            {completedLessons.length > 0 && (
              <div className="flex items-center gap-2 border-l border-slate-800 pl-6">
                <div className="relative w-8 h-8">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="16"
                      cy="16"
                      r="12"
                      className="stroke-slate-200 dark:stroke-slate-800"
                      strokeWidth="2.5"
                      fill="transparent"
                    />
                    <circle
                      cx="16"
                      cy="16"
                      r="12"
                      className="stroke-indigo-500"
                      strokeWidth="2.5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 12}
                      strokeDashoffset={2 * Math.PI * 12 * (1 - progressPercent / 100)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold">
                    {progressPercent}%
                  </div>
                </div>
                <span className="text-xs font-semibold text-slate-400">Progress</span>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl border transition-all duration-300 ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900 text-amber-400 hover:bg-slate-800'
                  : 'border-slate-200 bg-slate-50 text-indigo-600 hover:bg-slate-100'
              }`}
              aria-label="Theme toggle"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all ${
                theme === 'dark'
                  ? 'border-slate-800 bg-slate-900 text-amber-400'
                  : 'border-slate-200 bg-slate-50 text-indigo-600'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className={`md:hidden border-t px-4 py-4 space-y-3 transition-colors ${
          theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200'
        }`}>
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = currentTab === link.id || (link.id === 'courses' && currentTab === 'lesson');
            return (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentTab(link.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? theme === 'dark'
                      ? 'bg-indigo-600/20 text-indigo-400 border-l-4 border-indigo-500'
                      : 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600'
                    : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.label}
              </button>
            );
          })}
          {completedLessons.length > 0 && (
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between px-4">
              <span className="text-xs font-semibold text-slate-400">Kurs progressi</span>
              <span className="text-sm font-bold text-indigo-500">{progressPercent}%</span>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

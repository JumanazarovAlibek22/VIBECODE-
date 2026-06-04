import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { type Lesson, lessonsData } from '../data/lessons';
import { GlassCard } from '../components/GlassCard';
import { copyText } from '../utils/clipboard';
import { 
  ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2, Circle, Copy, Check, Terminal, HelpCircle
} from 'lucide-react';

interface LessonPageProps {
  lesson: Lesson;
  setCurrentTab: (tab: string) => void;
  setSelectedLesson: (lesson: Lesson) => void;
}

export const LessonPage: React.FC<LessonPageProps> = ({ lesson, setCurrentTab, setSelectedLesson }) => {
  const { theme, completedLessons, toggleLessonCompleted, setCurrentLessonId } = useStore();
  const isDark = theme === 'dark';

  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const isCompleted = completedLessons.includes(lesson.id);

  // Set default educational YouTube embed URL if none is specified in data
  const videoEmbedUrl = lesson.videoUrl || (
    lesson.module === 1 ? "https://www.youtube.com/embed/kUMe1FH4WHY" : // HTML & CSS
    lesson.module === 2 ? "https://www.youtube.com/embed/W6NZfCO5SIk" : // JavaScript
    lesson.module === 3 ? "https://www.youtube.com/embed/Ke90Tje7VS0" : // React JS
    lesson.module === 4 ? "https://www.youtube.com/embed/RGOj5yH7evk" : // Git & GitHub
    "https://www.youtube.com/embed/ScMzIvxBSi4" // AI component builder / Capstone
  );

  // Next / Prev logic
  const handlePrev = () => {
    const prev = lessonsData.find(l => l.id === lesson.id - 1);
    if (prev) {
      setSelectedLesson(prev);
      setCurrentLessonId(prev.id);
    }
  };

  const handleNext = () => {
    const next = lessonsData.find(l => l.id === lesson.id + 1);
    if (next) {
      setSelectedLesson(next);
      setCurrentLessonId(next.id);
    }
  };

  const copyPrompt = async () => {
    const success = await copyText(lesson.aiPrompt);
    if (success) {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  const copyCode = async () => {
    const success = await copyText(lesson.codeSnippet);
    if (success) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className={`min-h-screen p-4 sm:p-6 lg:p-8 transition-colors duration-300 ${
      isDark ? 'text-slate-100' : 'text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Navigation Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900 pb-4">
          <button
            onClick={() => setCurrentTab('courses')}
            className={`flex items-center gap-1.5 px-4 py-2 border rounded-xl text-xs font-bold transition-all active:scale-95 ${
              isDark 
                ? 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200' 
                : 'border-slate-200 bg-white text-slate-600 hover:text-slate-800'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Kurs ro'yxatiga qaytish
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={lesson.id === 1}
              className={`p-2 border rounded-xl transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${
                isDark ? 'border-slate-800 bg-slate-900 text-slate-300' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">
              Dars {lesson.id} / 40
            </span>
            <button
              onClick={handleNext}
              disabled={lesson.id === 40}
              className={`p-2 border rounded-xl transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${
                isDark ? 'border-slate-800 bg-slate-900 text-slate-300' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Lesson Content */}
          <div className="lg:col-span-2 space-y-6">
            <GlassCard hoverable={false} className="p-6">
              {/* Module tag */}
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">
                Modul {lesson.module}: {lesson.moduleTitle}
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-black text-slate-100 dark:text-slate-100 mb-6">
                {lesson.title}
              </h1>

              {/* Video Player */}
              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-6 border border-slate-200 dark:border-slate-800 shadow-xl bg-black">
                <iframe
                  className="w-full h-full"
                  src={videoEmbedUrl}
                  title={lesson.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Body Content */}
              <div className={`prose dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line space-y-4 ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {lesson.content}
              </div>
            </GlassCard>

            {/* Assignment Card */}
            <GlassCard hoverable={false} className="border border-amber-500/20 bg-amber-500/5 relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0 mt-1">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="font-bold text-slate-100 dark:text-slate-100">Amaliy Vazifa:</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{lesson.assignment}</p>
                  
                  {/* Complete button */}
                  <div className="pt-2">
                    <button
                      onClick={() => toggleLessonCompleted(lesson.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 ${
                        isCompleted
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Dars Bajarildi (Tugatildi)
                        </>
                      ) : (
                        <>
                          <Circle className="w-4 h-4" />
                          Darsni Bajarildi deb belgilash
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: AI tools (Prompts, snippets) */}
          <div className="space-y-6">
            
            {/* AI Prompt card */}
            <GlassCard hoverable={false} className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/5 rounded-full blur-2xl"></div>
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-4 h-4 text-violet-400" />
                <h3 className="font-bold text-sm text-slate-100 dark:text-slate-100 uppercase tracking-wider">
                  AI Prompt Namuna
                </h3>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Kurs topshirig'ini bajarishda yordam olish uchun AI-ga beradigan eng yaxshi prompt:
              </p>
              
              <div className={`p-4 rounded-xl border font-mono text-[11px] leading-relaxed whitespace-pre-wrap ${
                isDark ? 'bg-slate-950 border-slate-900 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                {lesson.aiPrompt}
              </div>

              <button
                onClick={copyPrompt}
                className={`w-full mt-4 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 border ${
                  copiedPrompt
                    ? 'bg-emerald-600/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {copiedPrompt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedPrompt ? 'Prompt nusxalandi!' : 'Promptni nusxalash'}
              </button>
            </GlassCard>

            {/* Code Snippet Card */}
            <GlassCard hoverable={false} className="relative overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <h3 className="font-bold text-sm text-slate-100 dark:text-slate-100 uppercase tracking-wider">
                  Namuna Kod Snippeti ({lesson.codeLanguage})
                </h3>
              </div>
              
              <div className={`p-4 rounded-xl border font-mono text-[11px] leading-relaxed overflow-x-auto ${
                isDark ? 'bg-slate-950 border-slate-900 text-indigo-300' : 'bg-slate-100 border-slate-200 text-indigo-900'
              }`}>
                <pre>{lesson.codeSnippet}</pre>
              </div>

              <button
                onClick={copyCode}
                className={`w-full mt-4 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 border ${
                  copiedCode
                    ? 'bg-emerald-600/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedCode ? 'Kod nusxalandi!' : 'Kodni nusxalash'}
              </button>
            </GlassCard>

          </div>

        </div>

      </div>
    </div>
  );
};

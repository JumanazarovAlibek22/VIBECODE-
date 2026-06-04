import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { lessonsData, type Lesson } from '../data/lessons';
import { GlassCard } from '../components/GlassCard';
import { Search, CheckCircle2, Circle, Clock } from 'lucide-react';

interface CoursePageProps {
  setCurrentTab: (tab: string) => void;
  setSelectedLesson: (lesson: Lesson) => void;
}

export const CoursePage: React.FC<CoursePageProps> = ({ setCurrentTab, setSelectedLesson }) => {
  const { theme, completedLessons, setCurrentLessonId } = useStore();
  const isDark = theme === 'dark';

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | 'Boshlang\'ich' | 'O\'rta' | 'Mukammal'>('all');

  // Filter lessons
  const filteredLessons = lessonsData.filter((lesson) => {
    const matchesSearch = 
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.moduleTitle.toLowerCase().includes(searchQuery.toLowerCase());

    const isCompleted = completedLessons.includes(lesson.id);
    const matchesStatus = 
      statusFilter === 'all' || 
      (statusFilter === 'completed' && isCompleted) || 
      (statusFilter === 'pending' && !isCompleted);

    const matchesDiff = 
      diffFilter === 'all' || 
      lesson.difficulty === diffFilter;

    return matchesSearch && matchesStatus && matchesDiff;
  });

  const handleLessonClick = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentLessonId(lesson.id);
    setCurrentTab('lesson');
  };

  // Group lessons by module for structured list
  const modules = Array.from(new Set(lessonsData.map(l => l.module))).map(modId => {
    return {
      id: modId,
      title: lessonsData.find(l => l.module === modId)?.moduleTitle || '',
      lessons: filteredLessons.filter(l => l.module === modId)
    };
  });

  return (
    <div className={`min-h-screen p-4 sm:p-6 lg:p-8 transition-colors duration-300 ${
      isDark ? 'text-slate-100' : 'text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="border-b border-slate-900 pb-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100">
            40 ta Amaliy Darslar
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Kurs 5 ta modulga bo'lingan va har bir dars AI amaliy topshiriqlari bilan boyitilgan.
          </p>
        </div>

        {/* Search and Filters Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Dars yoki mavzuni qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-indigo-500 outline-none ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 text-slate-200'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Status Filter */}
            <div className="flex bg-slate-900/60 p-1 rounded-xl border border-slate-800">
              {(['all', 'completed', 'pending'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                    statusFilter === status
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {status === 'all' ? 'Barchasi' : status === 'completed' ? 'Tugatilgan' : 'Pending'}
                </button>
              ))}
            </div>

            {/* Difficulty Filter */}
            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value as any)}
              className={`p-2 rounded-xl border text-xs font-semibold outline-none transition-all ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-200'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <option value="all">Barcha darajalar</option>
              <option value="Boshlang'ich">Boshlang'ich</option>
              <option value="O'rta">O'rta</option>
              <option value="Mukammal">Mukammal</option>
            </select>
          </div>
        </div>

        {/* Lessons List grouped by Module */}
        <div className="space-y-12">
          {modules.map((module) => {
            if (module.lessons.length === 0) return null;
            return (
              <div key={module.id} className="space-y-4">
                {/* Module title header banner */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm">
                    {module.id}
                  </div>
                  <h2 className="text-xl font-bold text-slate-200 dark:text-slate-100">
                    Modul {module.id}: {module.title}
                  </h2>
                </div>

                {/* Grid of lessons */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {module.lessons.map((lesson) => {
                    const isCompleted = completedLessons.includes(lesson.id);
                    return (
                      <GlassCard
                        key={lesson.id}
                        onClick={() => handleLessonClick(lesson)}
                        className={`flex flex-col justify-between min-h-[200px] border ${
                          isCompleted 
                            ? 'border-indigo-500/20' 
                            : 'border-slate-850 hover:border-slate-800'
                        }`}
                      >
                        <div>
                          {/* Top Row: lesson ID & Completion status */}
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                              Dars #{lesson.id}
                            </span>
                            <span>
                              {isCompleted ? (
                                <CheckCircle2 key="completed" className="w-5 h-5 text-indigo-400" />
                              ) : (
                                <Circle key="pending" className="w-5 h-5 text-slate-600" />
                              )}
                            </span>
                          </div>

                          <h3 className="font-bold text-base text-slate-100 dark:text-slate-100 mb-2 group-hover:text-indigo-400 transition-colors">
                            {lesson.title}
                          </h3>
                          <p className="text-xs text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                            {lesson.shortDescription}
                          </p>
                        </div>

                        {/* Bottom row badges */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-900/60 text-xs">
                          <span className={`px-2.5 py-0.5 rounded-full font-bold ${
                            lesson.difficulty === 'Boshlang\'ich'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : lesson.difficulty === 'O\'rta'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                          }`}>
                            {lesson.difficulty}
                          </span>
                          <span className="flex items-center gap-1 text-slate-400">
                            <Clock className="w-3.5 h-3.5" />
                            {lesson.duration}
                          </span>
                        </div>
                      </GlassCard>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {filteredLessons.length === 0 && (
            <div className="text-center py-16">
              <p className="text-slate-400">Izlashga mos dars topilmadi. Qidiruv so'zlarini o'zgartirib ko'ring.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

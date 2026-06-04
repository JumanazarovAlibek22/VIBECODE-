import React from 'react';
import { useStore } from '../store/useStore';
import { GlassCard } from '../components/GlassCard';
import { Sparkles, Cpu, GraduationCap, ChevronRight, Award, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

interface LandingPageProps {
  setCurrentTab: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setCurrentTab }) => {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  const modules = [
    {
      num: 1,
      title: 'AI-Powered Web Foundations',
      description: 'HTML5, CSS3, Tailwind CSS va AI prompt muhandisligi yordamida zamonaviy dizayn tizimlarini loyihalash.',
      lessons: '1 - 6 darslar',
      tech: ['HTML5', 'CSS Grid', 'Tailwind', 'Prompting']
    },
    {
      num: 2,
      title: 'JS & DOM Manipulyatsiyasi',
      description: "ES6+ JavaScript, asinxron so'rovlar, DOM manipulyatsiyasi va AI pair programming uslubida kalkulyatorlar yaratish.",
      lessons: '7 - 12 darslar',
      tech: ['ES6+', 'Fetch API', 'DOM Events', 'Debugging']
    },
    {
      num: 3,
      title: 'React.js va Komponent Arxitekturasi',
      description: 'React.js asoslari, State boshqaruvi, Hooks, Custom Hooks, Zustand store va silliq Framer Motion animatsiyalari.',
      lessons: '13 - 18 darslar',
      tech: ['React.js', 'Hooks', 'Zustand', 'Animations']
    },
    {
      num: 4,
      title: 'Advanced Frontend & AI Workflows',
      description: "React Router, ma'lumotlarni cache-lash, performance optimallashtirish, Vitest yordamida AI-assisted unit testlar va CI/CD.",
      lessons: '19 - 24 darslar',
      tech: ['Router', 'Caching', 'Vitest', 'GitHub Actions']
    },
    {
      num: 5,
      title: 'Real AI Loyihalar va Deployment',
      description: 'AI Code Debugger sandbox, AI Component Builder demo, Express + Gemini API integratsiyasi va Vercel-ga deploy qilish.',
      lessons: '25 - 30 darslar',
      tech: ['AI Sandboxes', 'Gemini API', 'Vercel Deploy', 'Capstone']
    },
    {
      num: 6,
      title: 'Advanced Performance & Integrations',
      description: 'Katta loyiha arxitekturasi, FSD, Redux RTK, Web Workers, Zod validatsiyasi, va Web Speech API.',
      lessons: '31 - 40 darslar',
      tech: ['FSD', 'Zod', 'RTK', 'Web Workers']
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 relative overflow-hidden ${
      isDark ? 'text-slate-100' : 'text-slate-900'
    }`}>
      {/* Decorative Glow elements */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border bg-indigo-500/10 border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
            Frontend + AI Vibecoding Kursi
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-tight">
            Kodni AI yordamida yozing, <br />
            <span className="bg-gradient-to-r from-violet-400 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
              Arxitekturani O'zingiz quring
            </span>
          </h1>

          <p className="text-lg text-slate-400 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            AI asrida kod yozish tezligi 10 barobarga oshdi. Ushbu 40 darslik kursda biz eng ilg'or AI coding tools (Cursor, Windsurf) yordamida professional React ilovalar yaratishni o'rganamiz.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setCurrentTab('courses')}
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-2xl font-bold shadow-xl shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Darslarni Boshlash
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentTab('dashboard')}
              className={`flex items-center gap-2 px-6 py-4 rounded-2xl border font-bold hover:scale-105 active:scale-95 transition-all duration-300 ${
                isDark 
                  ? 'border-slate-800 bg-slate-900 text-slate-200 hover:bg-slate-800' 
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              Dashboard
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16"
        >
          {[
            { label: 'Darslar soni', value: '40 ta', icon: GraduationCap },
            { label: 'O\'quv modullari', value: '6 ta', icon: Layers },
            { label: 'AI Demos', value: '3 ta', icon: Cpu },
            { label: 'Sertifikat', value: 'Mavjud', icon: Award }
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <GlassCard key={i} hoverable={false} className="text-center p-4">
                <Icon className="w-5 h-5 mx-auto mb-2 text-indigo-400" />
                <div className="text-2xl font-black text-slate-100 dark:text-slate-100">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
              </GlassCard>
            );
          })}
        </motion.div>
      </section>

      {/* Module Overview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100">
            Kurs Modullari
          </h2>
          <p className="text-slate-400 mt-2">
            Oddiydan murakkabga qarab to'liq loyiha yaratishgacha bo'lgan yo'nalish.
          </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {modules.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard hoverable={true} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                    0{m.num}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 dark:text-slate-100">{m.title}</h3>
                    <p className="text-sm text-slate-400 mt-1 leading-relaxed">{m.description}</p>
                    
                    {/* Tech list tag */}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {m.tech.map((t, idx2) => (
                        <span key={idx2} className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 text-xs font-semibold px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                  {m.lessons}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <GlassCard hoverable={false} className="relative overflow-hidden p-10 border border-violet-500/20 glow-indigo">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-3xl -z-10"></div>
          <h2 className="text-3xl font-black text-slate-100 dark:text-slate-100 mb-4">
            AI Dasturchilar Avlodiga Qo'shiling!
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Hozirgi kunda faqat kod sintaksisini bilish etarli emas. Sun'iy intellektdan samarali foydalanishni bilgan dasturchi kelajakni belgilaydi.
          </p>
          <button
            onClick={() => setCurrentTab('courses')}
            className="px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20 transition-all"
          >
            Kursni Hozir Boshlang
          </button>
        </GlassCard>
      </section>
    </div>
  );
};

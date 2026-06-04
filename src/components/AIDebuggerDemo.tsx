import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { useStore } from '../store/useStore';
import { Bug, Sparkles, AlertCircle, CheckCircle, Code } from 'lucide-react';

interface DebugResult {
  errorType: string;
  explanation: string;
  recommendations: string[];
  fixedCode: string;
}

const BUG_PRESETS = [
  {
    name: 'React useEffect infinite render',
    code: `import { useState, useEffect } from 'react';

export function UserProfile() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/user')
      .then(res => res.json())
      .then(user => setData(user));
  }); // dependency array yo'q

  return <div>{data?.name}</div>;
}`,
    result: {
      errorType: 'Cheksiz Sikl (Infinite Loop)',
      explanation: "useEffect hook-ining ikkinchi argumenti (dependency array) qolib ketgan. Har safar setData chaqirilganda, komponent qayta render bo'ladi va useEffect yana ishga tushib cheksiz so'rov yuborishga sabab bo'ladi.",
      recommendations: [
        "useEffect ikkinchi argumentiga bo'sh massiv [] qo'shing, shunda u faqat komponent birinchi marta yuklanganda ishlaydi.",
        "Xavfsizlik uchun loader state qo'shish tavsiya etiladi."
      ],
      fixedCode: `import { useState, useEffect } from 'react';

export function UserProfile() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/user')
      .then(res => res.json())
      .then(user => {
        setData(user);
        setLoading(false);
      });
  }, []); // [] dependency array qo'shildi!

  if (loading) return <div>Yuklanmoqda...</div>;
  return <div>{data?.name}</div>;
}`
    }
  },
  {
    name: 'Undefined properties read map error',
    code: `export function CourseList({ courses }) {
  // courses undefined yoki null bo'lishi mumkin
  return (
    <ul>
      {courses.map(course => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}`,
    result: {
      errorType: 'Null pointer / TypeError',
      explanation: "Agar ota komponentdan 'courses' prop-i berilmay qolsa yoki kechikib yuklansa, courses qiymati 'undefined' bo'ladi va undefined.map() chaqiruvi butun sahifani qulashiga olib keladi.",
      recommendations: [
        "Optional chaining operatoridan (?.) foydalaning: courses?.map()",
        "Fallback qiymat belgilab keting (default prop): {courses = []}"
      ],
      fixedCode: `export function CourseList({ courses = [] }) {
  // default qiymat courses = [] belgilandi va optional chaining ishlatildi
  return (
    <ul>
      {courses?.map(course => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}`
    }
  }
];

export const AIDebuggerDemo: React.FC = () => {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  const [inputCode, setInputCode] = useState(BUG_PRESETS[0].code);
  const [isDebugging, setIsDebugging] = useState(false);
  const [result, setResult] = useState<DebugResult | null>(null);

  const handleSelectPreset = (presetName: string) => {
    const preset = BUG_PRESETS.find(p => p.name === presetName);
    if (preset) {
      setInputCode(preset.code);
      setResult(null);
    }
  };

  const handleDebug = () => {
    setIsDebugging(true);
    setResult(null);

    // Simulate AI response delay
    setTimeout(() => {
      // Find matches in preset, if not, generate fallback debug analysis
      const preset = BUG_PRESETS.find(p => inputCode.trim().includes(p.code.trim().substring(0, 50)));
      if (preset) {
        setResult(preset.result);
      } else {
        setResult({
          errorType: 'Kosmetik / Sintaktik Tahlil',
          explanation: "Maxsus kod kiritildi. AI tahlili bo'yicha: kodingizda sintaktik xatolar yo'q, ammo logic va error handling yaxshilanishi kerak.",
          recommendations: [
            "O'zgaruvchilarni const orqali e'lon qiling.",
            "Asinxron operatsiyalarda try-catch blokidan foydalaning."
          ],
          fixedCode: `// AI tomonidan refactor qilingan kod:\n` + inputCode
        });
      }
      setIsDebugging(false);
    }, 1500);
  };

  return (
    <GlassCard hoverable={false} className="w-full relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
          <Bug className="w-4 h-4" />
        </div>
        <h3 className="font-bold text-lg text-slate-100 dark:text-slate-100">
          AI Debugger &amp; Code Explainer
        </h3>
      </div>

      {/* Preset select buttons */}
      <div className="mb-4">
        <span className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
          Tayyor Xato Kod Namunalari:
        </span>
        <div className="flex flex-wrap gap-2">
          {BUG_PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => handleSelectPreset(preset.name)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                inputCode.trim().includes(preset.code.trim().substring(0, 50))
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                  : isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-800'
              }`}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input area */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            Sizning Noto'g'ri Kodingiz:
          </label>
          <textarea
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            rows={10}
            className={`w-full p-4 rounded-xl border font-mono text-xs transition-all focus:ring-2 focus:ring-indigo-500 outline-none ${
              isDark
                ? 'bg-slate-950 border-slate-900 text-indigo-300'
                : 'bg-slate-50 border-slate-200 text-indigo-900'
            }`}
          />
          <button
            onClick={handleDebug}
            disabled={isDebugging || !inputCode}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-xl font-bold shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            {isDebugging ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                AI Tahlil Qilmoqda...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Kodni Debug Qilish (AI)
              </>
            )}
          </button>
        </div>

        {/* Output area */}
        <div className="flex flex-col">
          <span className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            Tahlil Natijasi
          </span>
          <div className={`flex-1 p-5 rounded-xl border flex flex-col justify-center min-h-[250px] ${
            isDark ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-200'
          }`}>
            {result ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-rose-500 font-bold text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Xato turi: {result.errorType}</span>
                </div>
                
                <p className="text-xs text-slate-300 dark:text-slate-300 leading-relaxed">
                  {result.explanation}
                </p>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Tavsiyalar:
                  </h4>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-400">
                    {result.recommendations.map((rec, i) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs mb-2">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Tuzatilgan variant:
                  </div>
                  <pre className={`p-3 rounded-lg border font-mono text-[11px] overflow-x-auto leading-relaxed ${
                    isDark ? 'bg-slate-900/50 border-slate-800 text-emerald-400' : 'bg-emerald-50/50 border-emerald-100 text-emerald-800'
                  }`}>
                    {result.fixedCode}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Code className="w-10 h-10 mx-auto mb-2 text-slate-600 animate-pulse" />
                <p className="text-xs text-slate-500">
                  Debugging natijalarini ko'rish uchun "Kodni Debug Qilish" tugmasini bosing.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { useStore } from '../store/useStore';
import { copyText } from '../utils/clipboard';
import { Sparkles, Play, Code, Eye, Copy, Check } from 'lucide-react';

interface ComponentPreset {
  promptKeywords: string[];
  html: string;
  name: string;
}

const PRESETS: ComponentPreset[] = [
  {
    promptKeywords: ['counter', 'kalkulyator', 'soni', 'hisoblagich'],
    name: 'Glassmorphic Active Counter',
    html: `<div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center max-w-xs mx-auto shadow-xl">
  <h4 class="text-slate-400 font-semibold text-xs mb-2 uppercase tracking-widest">AI Counter Component</h4>
  <div class="text-4xl font-extrabold text-indigo-400 my-4" id="sim-count">10</div>
  <div class="flex gap-2 justify-center">
    <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700 active:scale-95 transition-all" onclick="document.getElementById('sim-count').innerText = parseInt(document.getElementById('sim-count').innerText) + 1">+</button>
    <button class="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-700 active:scale-95 transition-all" onclick="document.getElementById('sim-count').innerText = parseInt(document.getElementById('sim-count').innerText) - 1">-</button>
  </div>
</div>`
  },
  {
    promptKeywords: ['banner', 'alert', 'xabar', 'neon'],
    name: 'Neon Alert Banner',
    html: `<div class="p-4 rounded-xl bg-violet-950/20 border border-violet-500/30 flex items-center justify-between shadow-[0_0_15px_rgba(139,92,246,0.15)] max-w-md mx-auto w-full">
  <div class="flex items-center gap-3">
    <span class="flex h-2.5 w-2.5 relative">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500"></span>
    </span>
    <p class="text-xs text-violet-200">Tabriklaymiz! AI komponent generator muvaffaqiyatli ishga tushirildi.</p>
  </div>
  <button class="text-violet-400 hover:text-violet-100 text-xs font-bold ml-4" onclick="this.parentElement.remove()">Yopish</button>
</div>`
  },
  {
    promptKeywords: ['button', 'tugma', 'pulse', 'animatsiya'],
    name: 'Interactive Glowing Button',
    html: `<div class="text-center py-4">
  <button class="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300 relative group overflow-hidden">
    <span class="relative z-10">Boshlash</span>
  </button>
</div>`
  }
];

export const AIComponentBuilder: React.FC = () => {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  const [prompt, setPrompt] = useState('Responsive glassmorphic counter');
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHtml, setGeneratedHtml] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedHtml('');
    
    // Simulate generation loading with key words matching
    setTimeout(() => {
      const promptLower = prompt.toLowerCase();
      const matched = PRESETS.find(preset => 
        preset.promptKeywords.some(keyword => promptLower.includes(keyword))
      ) || PRESETS[0]; // fallback to counter

      setGeneratedHtml(matched.html);
      setIsGenerating(false);
    }, 1800);
  };

  const handleCopy = async () => {
    const success = await copyText(generatedHtml);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <GlassCard hoverable={false} className="w-full relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-600/10 rounded-full blur-3xl -z-10"></div>

      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-fuchsia-500/20 text-fuchsia-400 flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </div>
        <h3 className="font-bold text-lg text-slate-100 dark:text-slate-100">
          AI UI Component Generator Demo
        </h3>
      </div>

      <p className="text-xs text-slate-400 mb-6 leading-relaxed">
        AI orqali jonli HTML/Tailwind komponentlar yarating. promptga "counter" (hisoblagich), "alert" (banner) yoki "button" (tugma) deb yozib test qilib ko'ring.
      </p>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Komponent tavsifini yozing..."
          className={`flex-1 p-3 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-fuchsia-500 outline-none ${
            isDark
              ? 'bg-slate-950 border-slate-900 text-slate-200'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        />
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt}
          className="px-6 py-3 bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50 flex items-center gap-1.5"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Yasalmoqda...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Yaratish
            </>
          )}
        </button>
      </div>

      {/* Result Tabs */}
      {generatedHtml && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'preview'
                    ? 'bg-fuchsia-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Vizuallashtirish (Preview)
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'code'
                    ? 'bg-fuchsia-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                HTML Kodi
              </button>
            </div>

            {activeTab === 'code' && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-900 border border-slate-850 hover:bg-slate-800 text-[11px] text-slate-300 font-semibold"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Nusxalandi!' : 'Kodni nusxalash'}
              </button>
            )}
          </div>

          {activeTab === 'preview' ? (
            <div className={`p-8 rounded-xl border flex items-center justify-center min-h-[180px] ${
              isDark ? 'bg-slate-950/60 border-slate-900' : 'bg-slate-100 border-slate-200'
            }`}>
              {/* Output Sandbox */}
              <div dangerouslySetInnerHTML={{ __html: generatedHtml }} className="w-full flex justify-center" />
            </div>
          ) : (
            <pre className={`p-4 rounded-xl border font-mono text-[11px] overflow-x-auto leading-relaxed max-h-60 ${
              isDark ? 'bg-slate-950 border-slate-900 text-fuchsia-300' : 'bg-slate-50 border-slate-200 text-fuchsia-950'
            }`}>
              {generatedHtml}
            </pre>
          )}
        </div>
      )}
    </GlassCard>
  );
};

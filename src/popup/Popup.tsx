import { ShieldAlert, FileText, Search, Loader2, AlertCircle, CheckCircle2, Info, Flag } from 'lucide-react';
import { useState } from 'react';
import { analyzePolicyText, AnalysisResponse } from '@/services/ai';

function Popup() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState('');

  const startAnalysis = async () => {
    setAnalyzing(true);
    setError('');
    setResult(null);
    
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) throw new Error('No active tab found');

      try {
        await chrome.tabs.sendMessage(tab.id, { action: 'PING' });
      } catch (e) {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['src/content/index.ts']
        });
        await new Promise(r => setTimeout(r, 200));
      }

      const response = await chrome.tabs.sendMessage(tab.id, { action: 'EXTRACT_TEXT' });
      if (!response?.text || response.text.trim().length < 200) {
        throw new Error('Откройте страницу с полным текстом политики.');
      }

      const aiResult = await analyzePolicyText(response.text);
      setResult(aiResult);

    } catch (err: any) {
      setError(err.message || 'Ошибка. Обновите страницу.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="w-[380px] min-h-[450px] p-4 bg-white border-[4px] border-black overflow-hidden font-sans text-black">
      <header className="flex items-center gap-2 mb-6 border-b-[3px] border-black pb-3">
        <div className="w-10 h-10 bg-brutal-yellow border-[3px] border-black flex items-center justify-center">
          <ShieldAlert size={24} />
        </div>
        <div>
          <h1 className="text-xl font-black uppercase tracking-tighter leading-none">Legalease</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase">AI Privacy Shield</p>
        </div>
      </header>

      <main className="space-y-4 pb-4">
        {error && (
          <div className="bg-brutal-pink text-white p-3 border-[3px] border-black font-bold text-xs flex items-start gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button 
          onClick={startAnalysis}
          disabled={analyzing}
          className="w-full btn-brutal bg-brutal-yellow py-4 text-lg flex items-center justify-center gap-2 shadow-brutal hover:bg-yellow-300 disabled:opacity-50"
        >
          {analyzing ? (
            <><Loader2 className="animate-spin" /> Анализирую...</>
          ) : (
            <><Search size={20} /> Проверить риски</>
          )}
        </button>

        {result && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Summary */}
            <div className="card-brutal bg-brutal-cyan/10 border-dotted text-sm italic">
              "{result.summary}"
            </div>

            {/* List of Clauses with Flags */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-400 border-b border-gray-200 pb-1">
                <FileText size={14} />
                Найденные риски
              </div>
              <div className="space-y-3">
                {result.clauses.map((c, i) => (
                  <div key={i} className={`p-3 border-[2px] border-black shadow-brutal-sm flex gap-3 ${
                    c.risk === 'high' ? 'bg-red-50' : c.risk === 'medium' ? 'bg-yellow-50' : 'bg-green-50'
                  }`}>
                    <div className="mt-0.5">
                      {c.risk === 'high' ? <Flag size={16} className="text-red-600 fill-red-600" /> : 
                       c.risk === 'medium' ? <Flag size={16} className="text-yellow-600 fill-yellow-600" /> : 
                       <Flag size={16} className="text-green-600 fill-green-600" />}
                    </div>
                    <div>
                      <p className="font-black uppercase text-[11px] leading-tight mb-1">{c.title}</p>
                      <p className="text-[11px] text-gray-600 leading-tight">{c.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Final Recommendation at the end */}
            <div className="p-4 bg-black text-white border-[3px] border-black shadow-brutal">
              <p className="text-[10px] font-black uppercase text-brutal-yellow mb-1 tracking-widest">ИТОГОВЫЙ СОВЕТ:</p>
              <p className="text-sm font-bold leading-tight uppercase">
                {result.recommendation}
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-4 pt-4 border-t-[3px] border-black flex justify-between items-center text-[10px] font-black uppercase text-gray-400">
        <span>v1.0.6</span>
        <a href="https://github.com/zomurb" target="_blank" className="text-black hover:text-brutal-pink transition-colors underline decoration-2 underline-offset-2">
          github.com/zomurb
        </a>
      </footer>
    </div>
  );
}

export default Popup;

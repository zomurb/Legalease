import { ShieldAlert, FileText, Search, Loader2, AlertCircle, CheckCircle2, Info, Key } from 'lucide-react';
import { useState } from 'react';
import { analyzePolicyText } from '@/services/ai';

interface Clause {
  title: string;
  description: string;
  risk: 'low' | 'medium' | 'high';
}

function Popup() {
  const [analyzing, setAnalyzing] = useState(false);
  const [clauses, setClauses] = useState<Clause[]>([]);
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');

  const startAnalysis = async () => {
    setAnalyzing(true);
    setError('');
    
    try {
      // 1. Get active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) throw new Error('No active tab found');

      // 2. Request text extraction from content script
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'EXTRACT_TEXT' });
      
      if (!response?.text || response.text.length < 100) {
        throw new Error('No significant text found. Make sure you are on a T&C or Privacy Policy page.');
      }

      // 3. AI Analysis
      const result = await analyzePolicyText(response.text);
      
      setSummary(result.summary);
      setClauses(result.clauses);

    } catch (err: any) {
      if (err.message.includes('API Key')) {
        setError('Gemini API Key missing. Showing demo data...');
        // Fallback to demo data so user can see UI
        setTimeout(() => {
          setSummary("Demo Mode: This allows the company to collect your data. Please set your API key in src/services/ai.ts for real analysis.");
          setClauses([
            { title: "Demo: Data Selling", description: "Companies often sell anonymized data to partners.", risk: "high" },
            { title: "Demo: Cookies", description: "Tracking cookies are used for personalized ads.", risk: "medium" }
          ]);
        }, 1000);
      } else {
        setError(err.message);
      }
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="w-[380px] min-h-[450px] p-4 bg-white border-[4px] border-black overflow-hidden font-sans">
      <header className="flex items-center gap-2 mb-6 border-b-[3px] border-black pb-3">
        <div className="w-10 h-10 bg-brutal-yellow border-[3px] border-black flex items-center justify-center">
          <ShieldAlert size={24} />
        </div>
        <div>
          <h1 className="text-xl font-black uppercase tracking-tighter leading-none">Legalease</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase">AI Privacy Shield</p>
        </div>
      </header>

      <main className="space-y-4">
        {error ? (
          <div className="bg-brutal-pink text-white p-3 border-[3px] border-black font-bold text-xs flex items-center gap-2">
            <AlertCircle size={16} />
            {error}
          </div>
        ) : (
          <div className="card-brutal bg-brutal-cyan/10 border-dashed">
            <p className="text-sm font-bold uppercase text-gray-600 mb-1">Current Page</p>
            <p className="text-sm font-black uppercase truncate italic font-mono tracking-tight">Ready to analyze</p>
          </div>
        )}

        <button 
          onClick={startAnalysis}
          disabled={analyzing}
          className="w-full btn-brutal bg-brutal-yellow py-4 text-lg flex items-center justify-center gap-2"
        >
          {analyzing ? (
            <>
              <Loader2 className="animate-spin" />
              AI is Thinking...
            </>
          ) : (
            <>
              <Search size={20} />
              Analyze Policy
            </>
          )}
        </button>

        {summary && (
          <div className="card-brutal bg-gray-50 text-sm italic border-dotted leading-snug">
            "{summary}"
          </div>
        )}

        {clauses.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-gray-400">
              <FileText size={14} />
              Risk Assessment
            </div>
            <div className="space-y-2">
              {clauses.map((c, i) => (
                <div key={i} className={`p-3 border-[2px] border-black flex gap-3 ${
                  c.risk === 'high' ? 'bg-red-50' : c.risk === 'medium' ? 'bg-yellow-50' : 'bg-green-50'
                }`}>
                  <div className="mt-0.5">
                    {c.risk === 'high' ? <AlertCircle size={16} className="text-red-600" /> : 
                     c.risk === 'medium' ? <Info size={16} className="text-yellow-600" /> : 
                     <CheckCircle2 size={16} className="text-green-600" />}
                  </div>
                  <div>
                    <p className="font-black uppercase text-[11px] leading-none mb-1">{c.title}</p>
                    <p className="text-[11px] text-gray-600 leading-tight">{c.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="mt-8 pt-4 border-t-[3px] border-black flex justify-between items-center text-[10px] font-black uppercase text-gray-400">
        <span>v1.0.0</span>
        <a href="https://github.com/zomurb" target="_blank" className="text-black hover:text-brutal-pink transition-colors underline decoration-2 underline-offset-2">
          github.com/zomurb
        </a>
      </footer>
    </div>
  );
}

export default Popup;

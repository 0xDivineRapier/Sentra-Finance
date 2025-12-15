import React, { useState } from 'react';
import { askRegulatoryAssistant } from '../services/geminiService';
import { Send, Bot, Loader2 } from 'lucide-react';

export const RegulatoryAssistant: React.FC<{ contextData: string }> = ({ contextData }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResponse('');
    
    const result = await askRegulatoryAssistant(query, contextData);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
       <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 rounded-2xl text-white shadow-lg">
        <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <Bot size={32} className="text-white" />
            </div>
            <div>
                <h2 className="text-2xl font-bold">OJK Compliance Assistant</h2>
                <p className="text-emerald-100">Ask about POJK 19/2025 regulations or current system status.</p>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 h-[400px] overflow-y-auto bg-slate-50">
            {response ? (
                <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <Bot size={16} className="text-emerald-600" />
                    </div>
                    <div className="prose prose-sm max-w-none text-slate-700">
                        <p className="whitespace-pre-wrap">{response}</p>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <Bot size={48} className="mb-4 opacity-20" />
                    <p>Ask a question to get started...</p>
                    <div className="flex gap-2 mt-4">
                        <button 
                            onClick={() => setQuery("What is the max rate for short term loans?")}
                            className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs hover:border-emerald-500 hover:text-emerald-600 transition-colors"
                        >
                            Max Rate Short Term?
                        </button>
                        <button 
                             onClick={() => setQuery("Check current compliance status.")}
                            className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs hover:border-emerald-500 hover:text-emerald-600 transition-colors"
                        >
                            Compliance Status
                        </button>
                    </div>
                </div>
            )}
        </div>
        <div className="p-4 border-t border-slate-200 bg-white">
            <div className="flex gap-2">
                <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask about regulations..."
                    className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                />
                <button 
                    onClick={handleAsk}
                    disabled={loading}
                    className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-50 flex items-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                    <span>Ask</span>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
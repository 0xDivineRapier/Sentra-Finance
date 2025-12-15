import React from 'react';
import { ShieldCheck, TrendingUp, Zap, FileText, ArrowRight, Lock, Server } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-emerald-100">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">Sentra<span className="text-emerald-600">Finance</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
            <a href="#compliance" className="hover:text-emerald-600 transition-colors">POJK Compliance</a>
            <a href="#security" className="hover:text-emerald-600 transition-colors">SNAP BI</a>
          </div>
          <button 
            onClick={onEnter}
            className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2"
          >
            Access Dashboard <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            POJK 19/2025 Ready Infrastructure
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 max-w-4xl mx-auto leading-tight">
            The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Regulated</span> Supply Chain Finance.
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            SentraFinance provides a complete, compliant ledger infrastructure for Indonesian Fintechs. 
            Automated rate caps, economic benefit stops, and AI-driven credit scoring in one platform.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button 
              onClick={onEnter}
              className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              Launch Platform
            </button>
            <button className="w-full md:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2">
              View Documentation
            </button>
          </div>
          
          <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="font-bold text-xl flex items-center gap-2"><Lock size={20}/> SNAP BI SECURE</div>
            <div className="font-bold text-xl flex items-center gap-2"><Server size={20}/> GCP JAKARTA</div>
            <div className="font-bold text-xl flex items-center gap-2"><FileText size={20}/> ISO 27001</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <FileText className="text-blue-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Regulatory Ledger</h3>
              <p className="text-slate-500 leading-relaxed">
                Automated enforcement of POJK 19/2025 rate caps (0.275% / 0.1%).
                Double-entry bookkeeping ensures audit readiness.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-emerald-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Economic Benefit Cap</h3>
              <p className="text-slate-500 leading-relaxed">
                Built-in logic to prevent total fees and penalties from exceeding 100% of the principal loan amount.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="text-purple-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI Credit Scoring</h3>
              <p className="text-slate-500 leading-relaxed">
                Analyze unstructured data like sales agent notes using Gemini 1.5 Flash to enhance traditional credit models.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to secure your fintech?</h2>
            <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
              Deploy our Terraform infrastructure to GCP Jakarta region with one click. 
              Full encryption, private networking, and HA PostgreSQL included.
            </p>
            <button 
              onClick={onEnter}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-emerald-600 flex items-center justify-center">
                <ShieldCheck className="text-white w-3 h-3" />
                </div>
                <span className="font-bold text-slate-900">SentraFinance</span>
            </div>
            <p className="text-slate-400 text-sm">© 2024 SentraFinance. Built for OJK Compliance.</p>
        </div>
      </footer>
    </div>
  );
};
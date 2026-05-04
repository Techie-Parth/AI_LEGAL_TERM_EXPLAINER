import { Scale, ArrowRight, ShieldCheck, Zap, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans text-slate-100 overflow-hidden relative">
      
      {/* Background glowing effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Navbar */}
      <nav className="w-full px-8 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <Scale size={28} className="text-indigo-400" />
          <span className="text-2xl font-bold tracking-tight">LexAI</span>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10 mt-12 sm:mt-0">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 mb-8 backdrop-blur-sm">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="text-xs font-medium text-slate-300">Powered by Groq & LLaMA 3</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl leading-tight">
          Legal Jargon, <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Simplified Instantly.
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Stop struggling with complex contracts and confusing terms. LexAI breaks down any legal document into plain, easy-to-understand English in seconds.
        </p>

        <button 
          onClick={() => navigate('/login')}
          className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95"
        >
          Get Started Free
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto w-full px-4">
          <div className="flex flex-col items-center p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
            <div className="p-3 bg-indigo-500/10 rounded-xl mb-4 text-indigo-400">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
            <p className="text-sm text-slate-400 text-center">Powered by Groq's ultra-fast LPU inference engine for instant answers.</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
            <div className="p-3 bg-purple-500/10 rounded-xl mb-4 text-purple-400">
              <BookOpen size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">ELI5 Mode</h3>
            <p className="text-sm text-slate-400 text-center">Switch to "Explain like I'm 10" for the simplest possible explanations.</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
            <div className="p-3 bg-emerald-500/10 rounded-xl mb-4 text-emerald-400">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Private & Secure</h3>
            <p className="text-sm text-slate-400 text-center">Your data is processed securely and never stored on our servers.</p>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="py-8 text-center text-slate-600 text-sm z-10 mt-12">
        &copy; {new Date().getFullYear()} LexAI. All rights reserved. Not actual legal advice.
      </footer>
    </div>
  );
}

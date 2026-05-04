import { useState } from 'react';
import { Send, Baby, Upload } from 'lucide-react';

export default function InputArea({ onSendMessage, isLoading, isSimpleMode, setIsSimpleMode }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-slate-900 border-t border-slate-800 z-10 relative">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex flex-col gap-3">
        
        {/* Controls Row */}
        <div className="flex items-center justify-between px-2">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className={`relative w-10 h-6 transition-colors rounded-full ${isSimpleMode ? 'bg-indigo-500' : 'bg-slate-700'}`}>
              <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${isSimpleMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </div>
            <input 
              type="checkbox" 
              className="hidden" 
              checked={isSimpleMode} 
              onChange={(e) => setIsSimpleMode(e.target.checked)} 
            />
            <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors flex items-center gap-1.5 font-medium">
              <Baby size={16} className={isSimpleMode ? 'text-indigo-400' : ''} />
              Explain like I'm 10
            </span>
          </label>

          {/* Optional: File Upload Button Placeholder */}
          <button 
            type="button"
            className="text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5 text-sm font-medium opacity-50 cursor-not-allowed"
            title="Coming soon: Upload .txt or PDF"
          >
            <Upload size={16} />
            Upload Document
          </button>
        </div>

        {/* Input Box */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
          <div className="relative flex items-end gap-2 bg-slate-800 rounded-2xl p-2 border border-slate-700 shadow-inner">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Paste confusing legal text here..."
              className="w-full bg-transparent text-slate-200 placeholder-slate-500 resize-none outline-none py-3 px-4 max-h-48 min-h-[56px]"
              rows="1"
              style={{ fieldSizing: 'content' }}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!text.trim() || isLoading}
              className={`p-3 rounded-xl flex items-center justify-center transition-all
                ${!text.trim() || isLoading 
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25'
                }`}
            >
              <Send size={20} className={isLoading ? 'animate-pulse' : ''} />
            </button>
          </div>
        </div>
        
        <p className="text-center text-xs text-slate-500 mt-1">
          AI can make mistakes. Do not rely on this for actual legal advice.
        </p>

      </form>
    </div>
  );
}

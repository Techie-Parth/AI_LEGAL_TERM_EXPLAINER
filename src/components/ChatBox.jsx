import { Bot, User, Copy, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const ChatMessage = ({ message }) => {
  const isAi = message.role === 'ai';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-4 ${isAi ? '' : 'flex-row-reverse'}`}>
      {/* Avatar */}
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isAi ? 'bg-indigo-600' : 'bg-slate-700'}`}>
        {isAi ? <Bot size={20} className="text-white" /> : <User size={20} className="text-white" />}
      </div>

      {/* Bubble container */}
      <div className={`group relative max-w-[80%] ${isAi ? '' : 'flex flex-col items-end'}`}>
        <div 
          className={`p-4 rounded-2xl text-[15px] leading-relaxed shadow-sm
            ${isAi 
              ? 'bg-slate-800 text-slate-200 rounded-tl-sm border border-slate-700/50' 
              : 'bg-indigo-600 text-white rounded-tr-sm'
            }`}
        >
          {message.content.split('\n').map((line, i) => (
             <span key={i}>
               {line}
               {i !== message.content.split('\n').length - 1 && <br />}
             </span>
          ))}
        </div>
        
        {/* Copy button (only for AI) */}
        {isAi && (
          <button 
            onClick={handleCopy}
            className="absolute -right-12 top-2 p-2 text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg hover:bg-slate-800"
            title="Copy response"
          >
            {copied ? <CheckCircle2 size={18} className="text-emerald-500" /> : <Copy size={18} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default function ChatBox({ messages, isLoading }) {
  return (
    <div className="flex flex-col gap-6">
      {messages.map((msg) => (
        <ChatMessage key={msg.id} message={msg} />
      ))}
      
      {isLoading && (
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
            <Bot size={20} className="text-white" />
          </div>
          <div className="bg-slate-800 p-5 rounded-2xl rounded-tl-sm border border-slate-700/50 flex gap-2 items-center h-[52px]">
            <div className="w-2 h-2 bg-indigo-400 rounded-full loading-dot"></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full loading-dot"></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full loading-dot"></div>
          </div>
        </div>
      )}
    </div>
  );
}

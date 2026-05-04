import { useState, useRef, useEffect } from 'react';
import ChatBox from '../components/ChatBox';
import InputArea from '../components/InputArea';
import { Scale } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'ai',
      content: 'Hello! I am LexAI, your Legal Terms Explainer. Paste any confusing legal jargon below, and I will simplify it for you.'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSimpleMode, setIsSimpleMode] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = { id: Date.now(), role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5005/api/explain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, isSimpleMode }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get explanation');
      }

      const aiMessage = {
        id: Date.now() + 1,
        role: 'ai',
        content: data.explanation,
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error fetching explanation:', error);
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, role: 'ai', content: `Error: ${error.message}. Please check if the server is running and the API key is configured.` }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center p-4 sm:p-8 font-sans selection:bg-indigo-500/30">
      <div className="w-full max-w-4xl flex flex-col h-[calc(100vh-4rem)] bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden relative">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-900/80 backdrop-blur z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
              <Scale size={24} />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-slate-100">LexAI</h1>
              <p className="text-sm text-slate-400">Making legal jargon understandable</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="text-sm text-slate-400 hover:text-slate-200 transition-colors px-4 py-2 rounded-lg hover:bg-slate-800"
          >
            Sign Out
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          <ChatBox messages={messages} isLoading={isLoading} />
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <InputArea 
          onSendMessage={handleSendMessage} 
          isLoading={isLoading} 
          isSimpleMode={isSimpleMode}
          setIsSimpleMode={setIsSimpleMode}
        />
      </div>
    </div>
  );
}

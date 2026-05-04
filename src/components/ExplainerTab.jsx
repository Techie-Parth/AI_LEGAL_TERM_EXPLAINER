import { useState, useRef, useEffect } from 'react';
import ChatBox from './ChatBox';
import InputArea from './InputArea';

export default function ExplainerTab() {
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
    <div className="flex flex-col h-full relative">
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
  );
}


import React, { useState, useRef, useEffect } from 'react';
import { Icons } from '../constants';
import { getBeautyAssistantResponse } from '../services/geminiService';

const BeautyAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([
    { role: 'assistant', text: "Hello Gorgeous! I'm Glowy, your virtual beauty consultant. How can I help you shine today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getBeautyAssistantResponse(userMsg);
    setMessages(prev => [...prev, { role: 'assistant', text: response || "I'm blushing! Ask me another question." }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl border border-pink-100 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 bg-pink-600 text-white rounded-t-2xl flex justify-between items-center shadow-md">
            <div className="flex items-center space-x-2">
              <Icons.Gemini />
              <span className="font-serif font-bold tracking-wide">GLOWY AI</span>
            </div>
            <button onClick={() => setIsOpen(false)}><Icons.X /></button>
          </div>

          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FFF9F9]">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                    ? 'bg-pink-100 text-pink-900 rounded-tr-none' 
                    : 'bg-white shadow-sm border border-pink-50 text-gray-700 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white shadow-sm border border-pink-50 p-3 rounded-2xl rounded-tl-none">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-gray-100 flex space-x-2">
            <input
              type="text"
              className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-pink-500"
              placeholder="Ask for beauty tips..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="bg-pink-600 text-white p-2 rounded-full hover:bg-pink-700 transition-colors"
            >
              <Icons.ArrowRight />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-pink-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center space-x-2 group"
        >
          <Icons.Gemini />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-medium">Talk to Glowy</span>
        </button>
      )}
    </div>
  );
};

export default BeautyAssistant;

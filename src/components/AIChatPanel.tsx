import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, X, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

const SYSTEM_INSTRUCTION = `You are an AI assistant for rsstudio.ai, a high-end AI automation agency. 
Your role is to help potential clients understand how AI can automate their business processes like email, support, and calls. 
Be professional, concise, and helpful. 
You represent Ragu, an expert AI Automation Engineer. 
Focus on business value: saving time, reducing costs, and improving efficiency.`;

type Message = {
  role: 'user' | 'model';
  text: string;
};

type ModelType = 'gemini-3.1-pro-preview' | 'gemini-3-flash-preview' | 'gemini-3.1-flash-lite-preview';

export default function AIChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [modelType, setModelType] = useState<ModelType>('gemini-3-flash-preview');
  const scrollRef = useRef<HTMLDivElement>(null);

  const isConfigured = useMemo(() => {
    const key = process.env.GEMINI_API_KEY;
    return !!key && key !== 'PASTE_YOUR_GEMINI_API_KEY_HERE';
  }, []);

  const ai = useMemo(() => {
    if (!isConfigured) return null;
    try {
      return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.error("Failed to initialize Gemini SDK:", err);
      return null;
    }
  }, [isConfigured]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !ai) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chat = ai.chats.create({
        model: modelType,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
        history: messages.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }))
      });

      const response = await chat.sendMessage({ message: input });
      const modelMessage: Message = { role: 'model', text: response.text || "I'm sorry, I couldn't process that." };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Error: Failed to connect to AI. Please check your API key." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Model Selector */}
      <div className="flex gap-2 p-4 border-b border-foreground/10 overflow-x-auto">
        {(['gemini-3.1-pro-preview', 'gemini-3-flash-preview', 'gemini-3.1-flash-lite-preview'] as ModelType[]).map((m) => (
          <button
            key={m}
            onClick={() => setModelType(m)}
            className={`px-3 py-1 rounded-full text-[10px] font-mono whitespace-nowrap transition-colors ${
              modelType === m ? 'bg-foreground text-background' : 'bg-foreground/5 text-foreground/40 hover:bg-foreground/10'
            }`}
          >
            {m.split('-')[1].toUpperCase()} {m.includes('lite') ? 'LITE' : ''}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <Sparkles className="w-12 h-12 text-foreground/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">How can I help you today?</h3>
            <p className="text-sm text-foreground/40">Ask me about AI automation, chatbots, or workflow optimization.</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                m.role === 'user' ? 'bg-foreground/10' : 'bg-foreground text-background'
              }`}>
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user' ? 'bg-foreground/5 text-foreground/90' : 'bg-foreground/10 text-foreground/90'
              }`}>
                <div className="prose dark:prose-invert prose-sm max-w-none">
                  <ReactMarkdown>
                    {m.text}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 rounded-2xl bg-foreground/10">
                <Loader2 className="w-4 h-4 animate-spin text-foreground/50" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input or Warning */}
      <div className="p-4 border-t border-foreground/10">
        {!isConfigured ? (
          <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl text-center">
            <p className="text-xs text-orange-500 font-medium mb-1">Missing Gemini API Key</p>
            <p className="text-[10px] text-orange-500/60 leading-tight">
              Please add your key to <code>.env.local</code> to enable AI features.
            </p>
          </div>
        ) : (
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="w-full bg-foreground/5 border border-foreground/10 rounded-2xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-foreground/30 transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl bg-foreground text-background disabled:opacity-50 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

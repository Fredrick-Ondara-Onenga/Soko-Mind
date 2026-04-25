import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Language, ChatMessage } from '../types';
import { GeminiService } from '../services/gemini.ts';
import { TRANSLATIONS } from '../constants';
import { VoiceService } from '../services/voice';
import { cn } from '../lib/utils';

export default function NegotiationSim({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].sim;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize or reset with translated welcome if empty
    if (messages.length === 0) {
      const initialText = t.initialMsg;
      setMessages([{ 
        role: 'assistant', 
        content: initialText, 
        timestamp: Date.now(), 
        type: 'text' 
      }]);
      
      // Speak initial message
      const speechLang = lang === 'en' ? 'en-US' : 'sw-KE';
      VoiceService.speak(initialText, speechLang);
    }
  }, [lang, messages.length, t.initialMsg]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));
      const response = await GeminiService.simulateNegotiation(input, history, lang);
      const assistantMsg = response || "...";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMsg, timestamp: Date.now() }]);
      
      // Speak response
      const speechLang = lang === 'en' ? 'en-US' : 'sw-KE';
      VoiceService.speak(assistantMsg, speechLang);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-[3rem] p-8 h-[600px] flex flex-col relative overflow-hidden">
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-brand-primary/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-accent flex items-center justify-center text-white">
            <User size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-brand-primary leading-none mb-1">{t.title}</h3>
            <p className="text-xl font-bold tracking-tight text-brand-secondary">{t.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 text-yellow-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
          <AlertTriangle size={14} />
          <span>{t.mode}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-4 scroll-smooth" ref={scrollRef}>
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "max-w-[80%] flex flex-col gap-1",
                m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className={cn(
                "p-5 rounded-3xl font-medium text-sm leading-relaxed",
                m.role === 'user' 
                  ? "bg-brand-primary text-white rounded-tr-none" 
                  : "bg-white border border-brand-primary/5 text-brand-secondary rounded-tl-none shadow-sm"
              )}>
                {m.content}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-30 px-2">
                {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:0.2s]" />
            <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:0.4s]" />
          </motion.div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-brand-primary/5 flex gap-4">
        <div className="flex-1 relative">
           <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.placeholder}
            className="w-full bg-brand-light border-none rounded-2xl py-4 pl-6 pr-12 font-semibold text-sm focus:ring-2 ring-brand-primary/20 placeholder:text-brand-secondary/30"
           />
           <button 
            onClick={handleSend}
            disabled={loading}
            className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-brand-secondary text-white flex items-center justify-center hover:bg-brand-primary transition-all disabled:opacity-50"
           >
            <Send size={18} />
           </button>
        </div>
      </div>

      <div className="absolute top-4 right-4 group">
        <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary cursor-help">
          <ShieldCheck size={16} />
        </div>
        <div className="absolute top-full right-0 mt-2 w-48 glass p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
          <p className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-1">{t.booster}</p>
          <p className="text-[10px] leading-relaxed text-brand-secondary/60">{t.boosterDesc}</p>
        </div>
      </div>
    </div>
  );
}

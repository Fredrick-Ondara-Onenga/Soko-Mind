import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Send, Camera, Upload, Command, Volume2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import Waveform from './Waveform';
import { cn } from '../lib/utils';
import { VoiceService } from '../services/voice';

interface VoiceInteractionProps {
  onQuery: (query: string) => void;
  lang: Language;
  onImageCapture: (base64: string) => void;
  isAIPresenting?: boolean;
}

export default function VoiceInteraction({ onQuery, lang, onImageCapture, isAIPresenting }: VoiceInteractionProps) {
  const [isListening, setIsListening] = useState(false);
  const [query, setQuery] = useState("");
  const recognitionRef = useRef<any>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const recognitionLang = lang === 'en' ? 'en-US' : lang === 'sw' ? 'sw-KE' : 'sw-KE';
    recognitionRef.current = VoiceService.getRecognition(recognitionLang);

    if (recognitionRef.current) {
      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        onQuery(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [lang, onQuery]);

  const handleMicClick = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setQuery("");
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;
    onQuery(query);
    setQuery("");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageCapture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 py-12 px-4">
      <div className="text-center space-y-4">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-7xl font-black text-brand-secondary tracking-tighter"
        >
          {t.heroTitle}
        </motion.h1>
        <p className="text-brand-primary font-bold uppercase tracking-[0.3em] text-sm md:text-base">
          {t.heroSubtitle}
        </p>
      </div>

      <div className="relative group">
        <div className="absolute inset-x-0 -top-12 flex justify-center">
          <Waveform isListening={isListening} isSpeaking={!!isAIPresenting} />
        </div>

        <div className="glass rounded-[3rem] p-4 flex items-center gap-4 shadow-2xl shadow-brand-primary/10 transition-all focus-within:ring-2 ring-brand-primary/20">
          <button 
            onClick={handleMicClick}
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-all animate-none",
              isListening 
                ? "bg-brand-accent text-white scale-110 shadow-lg shadow-brand-accent/40" 
                : isAIPresenting
                ? "bg-brand-accent text-white animate-pulse"
                : "bg-brand-primary text-white hover:scale-105"
            )}
          >
            {isListening ? <MicOff size={28} /> : isAIPresenting ? <Volume2 size={28} /> : <Mic size={28} />}
          </button>

          <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-4">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isListening ? t.listening : t.textPlaceholder}
              className="flex-1 bg-transparent border-none focus:ring-0 font-semibold text-lg text-brand-secondary placeholder:text-brand-secondary/30"
            />
            
            <div className="flex items-center gap-2 pr-2">
              <label className="p-3 rounded-2xl hover:bg-brand-primary/10 text-brand-primary transition-colors cursor-pointer">
                <Camera size={20} />
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
              
              <button 
                type="submit"
                className="p-4 rounded-2xl bg-brand-secondary text-white hover:bg-brand-secondary/90 transition-all"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>

        <p className="text-center mt-6 text-sm font-bold text-brand-secondary/40 uppercase tracking-widest">
           {isListening ? t.analyzing : t.voicePrompt}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: t.tags.market, icon: '💰' },
          { label: t.tags.weather, icon: '☀️' },
          { label: t.tags.tips, icon: '🤝' },
          { label: t.tags.health, icon: '🌿' },
        ].map((tag) => (
          <button 
            key={tag.label}
            onClick={() => onQuery(`Check ${tag.label.toLowerCase()}`)}
            className="glass py-4 px-6 rounded-2xl text-center hover:bg-brand-primary hover:text-white transition-all group border-none"
          >
            <span className="block text-2xl mb-2 grayscale group-hover:grayscale-0 transition-all">{tag.icon}</span>
            <span className="text-xs font-bold uppercase tracking-widest opacity-70 group-hover:opacity-100">{tag.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

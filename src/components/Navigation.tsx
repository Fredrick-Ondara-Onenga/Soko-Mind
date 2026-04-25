import { LayoutDashboard, TrendingUp, Sprout, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface NavigationProps {
  currentTab: string;
  setTab: (tab: string) => void;
  lang: Language;
  mobile?: boolean;
}

export default function Navigation({ currentTab, setTab, lang, mobile }: NavigationProps) {
  const t = TRANSLATIONS[lang].nav;
  
  const items = [
    { id: 'dashboard', icon: LayoutDashboard, label: t.dashboard },
    { id: 'market', icon: TrendingUp, label: t.market },
    { id: 'crops', icon: Sprout, label: t.crops },
    { id: 'sim', icon: MessageSquare, label: t.sim },
  ];

  if (mobile) {
    return (
      <nav className="fixed bottom-0 left-0 right-0 glass-dark z-50 px-4 py-2 flex items-center justify-around md:hidden">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 p-2 rounded-xl transition-all",
                isActive ? "text-brand-accent scale-110" : "text-white/60 hover:text-white"
              )}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="hidden md:flex flex-col gap-4 w-64 p-6 glass h-screen sticky top-0">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-primary/20">
          S
        </div>
        <div>
          <h1 className="font-bold text-xl tracking-tight leading-none text-brand-secondary">Soko Mind</h1>
          <p className="text-[10px] uppercase font-bold tracking-widest text-brand-primary opacity-70">The Farmer's AI</p>
        </div>
      </div>
      
      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group",
                isActive 
                  ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/20" 
                  : "text-brand-secondary/60 hover:bg-brand-primary/10 hover:text-brand-primary"
              )}
            >
              <Icon size={20} className={cn("transition-transform group-active:scale-90", isActive ? "text-brand-accent" : "")} />
              <span className="font-semibold text-sm">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto">
        <div className="p-4 bg-brand-earth/10 rounded-3xl border border-brand-earth/20">
          <p className="text-xs font-bold text-brand-earth uppercase tracking-widest mb-1">Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-semibold">AI Assistant Online</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

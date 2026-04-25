import { motion } from 'motion/react';
import { MOCK_COUNTIES, TRANSLATIONS } from '../constants';
import { formatCurrency, cn } from '../lib/utils';
import { useState } from 'react';
import { MapPin, Info } from 'lucide-react';
import { Language } from '../types';

export default function KenyaHeatmap({ lang }: { lang: Language }) {
  const [activeCounty, setActiveCounty] = useState(MOCK_COUNTIES[0]);
  const t = TRANSLATIONS[lang].heatmap;

  return (
    <div className="glass rounded-[2rem] p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest text-brand-primary leading-none mb-1">{t.title}</h3>
          <p className="text-2xl font-bold tracking-tight text-brand-secondary">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <span>{t.low}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span>{t.high}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 lg:flex gap-8">
        <div className="flex-1 relative min-h-[300px] bg-brand-primary/5 rounded-3xl border border-brand-primary/5 flex items-center justify-center overflow-hidden">
          {/* Simplified Schematic Kenya Map */}
          <div className="relative w-full h-full p-8">
             <svg viewBox="0 0 400 500" className="w-full h-full drop-shadow-xl" fill="none">
               <path 
                d="M150 50 L250 80 L350 200 L300 400 L200 450 L100 400 L50 200 L100 80 Z" 
                className="fill-brand-secondary/5 stroke-brand-secondary/10 stroke-1"
               />
               {MOCK_COUNTIES.map((county, i) => {
                 const x = 100 + Math.random() * 200;
                 const y = 80 + Math.random() * 320;
                 const isSelected = activeCounty.id === county.id;
                 return (
                   <motion.circle
                    key={county.id}
                    cx={x}
                    cy={y}
                    r={isSelected ? 14 : 8}
                    className={cn(
                      "cursor-pointer transition-all",
                      county.demand > 80 ? "fill-green-500" : 
                      county.demand > 60 ? "fill-green-300" : 
                      county.demand > 40 ? "fill-yellow-400" : "fill-red-400"
                    )}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.5 }}
                    onClick={() => setActiveCounty(county)}
                   />
                 );
               })}
             </svg>
          </div>
          
          <div className="absolute bottom-6 left-6 glass p-4 rounded-2xl max-w-[200px]">
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">{t.active}</p>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-brand-primary" />
              <span className="font-bold text-sm">{activeCounty.name}</span>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-48 mt-6 lg:mt-0 space-y-4">
          <div className="p-4 rounded-2xl bg-white/50 border border-brand-primary/5">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{t.demand}</span>
            <div className="h-2 w-full bg-brand-primary/10 rounded-full mt-1 overflow-hidden">
              <motion.div 
                className="h-full bg-green-500" 
                initial={{ width: 0 }}
                animate={{ width: `${activeCounty.demand}%` }}
              />
            </div>
            <p className="text-lg font-black mt-1">{activeCounty.demand}%</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/50 border border-brand-primary/5">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{t.supply}</span>
            <div className="h-2 w-full bg-brand-primary/10 rounded-full mt-1 overflow-hidden">
              <motion.div 
                className="h-full bg-red-400" 
                initial={{ width: 0 }}
                animate={{ width: `${activeCounty.supply}%` }}
              />
            </div>
            <p className="text-lg font-black mt-1">{activeCounty.supply}%</p>
          </div>

          <div className="p-4 rounded-2xl bg-brand-secondary text-white">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{t.avgPrice}</span>
            <p className="text-xl font-black mt-1 italic">{formatCurrency(activeCounty.avgPrice)}</p>
            <div className="flex items-center gap-1 mt-2 text-[10px] font-bold text-green-400">
              <TrendingUp size={10} />
              <span>{t.trend}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendingUp({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

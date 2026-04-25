import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { MOCK_PRICES } from '../constants';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

export default function PredictiveChart({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  
  return (
    <div className="w-full h-64 glass rounded-3xl p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-sm uppercase tracking-widest text-brand-primary">
          {t.predictiveEngine} (KES)
        </h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-accent" />
          <span className="text-[10px] font-bold uppercase tracking-tighter opacity-60">Forecast: +12%</span>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={MOCK_PRICES}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2d6a4f" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#2d6a4f" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2d6a4f20" />
          <XAxis 
            dataKey="day" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fontWeight: 700, fill: '#2d6a4f80' }}
          />
          <YAxis hide />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#081c15', 
              border: 'none', 
              borderRadius: '12px',
              color: '#fff',
              fontSize: '12px'
            }}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="#2d6a4f" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

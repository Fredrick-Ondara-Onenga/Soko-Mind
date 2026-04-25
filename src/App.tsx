import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Bell, User, CloudRain, Sun, Zap, TrendingUp, AlertCircle, Menu, X, ArrowUpRight, Camera, Upload } from 'lucide-react';
import { Language, MarketInsight, CropDiagnosis } from './types';
import { TRANSLATIONS } from './constants';
import { cn } from './lib/utils';
import Navigation from './components/Navigation';
import VoiceInteraction from './components/VoiceInteraction';
import MarketInsightsCard from './components/MarketInsightsCard';
import KenyaHeatmap from './components/KenyaHeatmap';
import PredictiveChart from './components/PredictiveChart';
import CropDoctorModal from './components/CropDoctorModal';
import NegotiationSim from './components/NegotiationSim';
import { GeminiService } from './services/gemini.ts';
import { VoiceService } from './services/voice';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [insight, setInsight] = useState<MarketInsight | null>(null);
  const [diagnosis, setDiagnosis] = useState<CropDiagnosis | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAIPresenting, setIsAIPresenting] = useState(false);

  const t = TRANSLATIONS[lang];

  const handleQuery = async (query: string) => {
    setLoading(true);
    setInsight(null);
    try {
      const result = await GeminiService.negotiateMarket(query, lang);
      setInsight(result);
      
      // Auto switch and present
      setActiveTab('dashboard');
      
      // Text to Speech presentation
      const presentationText = `${result.crop}: ${result.advice}. Target price is between ${result.fairPriceRange.min} and ${result.fairPriceRange.max} shillings.`;
      const speechLang = lang === 'en' ? 'en-US' : 'sw-KE';
      
      setIsAIPresenting(true);
      VoiceService.speak(presentationText, speechLang);
      
      // Simple duration estimate or hook into end event if needed
      setTimeout(() => setIsAIPresenting(false), 8000);

      // Scroll to result
      setTimeout(() => {
        document.getElementById('insight-result')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleImageCapture = async (base64: string) => {
    // Show modal loading
    setLoading(true);
    setDiagnosis(null);
    setActiveTab('crops');
    try {
      const result = await GeminiService.diagnoseCrop(base64.split(',')[1]);
      setDiagnosis(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-brand-light font-sans selection:bg-brand-primary selection:text-white">
      {/* Sidebar Navigation */}
      <Navigation currentTab={activeTab} setTab={setActiveTab} lang={lang} />
      <Navigation currentTab={activeTab} setTab={setActiveTab} lang={lang} mobile />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col pb-24 md:pb-8">
        {/* Top Header */}
        <header className="h-20 lg:h-24 px-6 lg:px-12 flex items-center justify-between sticky top-0 z-40 glass border-b-0">
          <div className="flex items-center gap-4">
             <button 
              className="p-2 -ml-2 text-brand-secondary md:hidden"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             >
                <Menu size={24} />
             </button>
             <div className="hidden lg:block">
               <h2 className="text-sm font-black text-brand-primary uppercase tracking-[0.2em]">{t.welcome}</h2>
               <p className="text-xs font-bold text-brand-secondary/40 uppercase tracking-widest leading-none">{t.lastSync}</p>
             </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4">
            <div className="glass px-2 py-1 lg:px-4 lg:py-2 rounded-2xl flex items-center gap-2 lg:gap-4 border border-brand-primary/5">
              {(['en', 'sw', 'sheng'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={cn(
                    "px-2 lg:px-3 py-1 rounded-xl text-[10px] lg:text-xs font-bold uppercase tracking-widest transition-all",
                    lang === l ? "bg-brand-primary text-white shadow-md" : "text-brand-secondary/40 hover:text-brand-primary"
                  )}
                >
                  {l === 'sheng' ? 'Sh' : l.toUpperCase()}
                </button>
              ))}
            </div>
            
            <button className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl glass flex items-center justify-center text-brand-secondary hover:bg-white transition-all relative group">
              <Bell size={20} />
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-brand-accent border-2 border-brand-light" />
            </button>

            <button className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-brand-secondary flex items-center justify-center text-white overflow-hidden border-2 border-brand-primary/10">
              <img src="https://picsum.photos/seed/farmer/100/100" alt="Avatar" referrerPolicy="no-referrer" />
            </button>
          </div>
        </header>

        {/* Dynamic View Sections */}
        <div className="flex-1 px-6 lg:px-12 py-8 max-w-7xl mx-auto w-full space-y-12">
          
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-12"
              >
                {/* Hero Voice UI */}
                <VoiceInteraction 
                  onQuery={handleQuery} 
                  lang={lang} 
                  onImageCapture={handleImageCapture} 
                  isAIPresenting={isAIPresenting}
                />

                {/* Quick Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="glass rounded-[2rem] p-6 flex items-center gap-6 relative overflow-hidden group">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-brand-accent/20 flex items-center justify-center text-brand-accent transition-transform group-hover:scale-110">
                      <Sun size={32} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary opacity-60">{t.weather}</p>
                      <h4 className="text-2xl font-black text-brand-secondary leading-none mt-1">28°C Sunny</h4>
                      <p className="text-xs font-semibold text-brand-secondary/40 mt-1 uppercase tracking-tighter">{t.location}</p>
                    </div>
                    <CloudRain className="absolute -right-4 -bottom-4 w-20 h-20 text-brand-primary/5 rotate-12" />
                  </div>

                  <div className="glass rounded-[2rem] p-6 flex items-center gap-6 relative overflow-hidden group">
                     <div className="w-16 h-16 rounded-[1.5rem] bg-brand-primary/20 flex items-center justify-center text-brand-primary transition-transform group-hover:scale-110">
                      <Zap size={32} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary opacity-60">{t.smartAlerts}</p>
                      <h4 className="text-lg font-black text-brand-secondary leading-tight mt-1">{t.priceSpike}</h4>
                      <p className="text-xs font-semibold text-green-600 mt-1 uppercase tracking-tighter italic">{t.nairobiMkt}</p>
                    </div>
                    <TrendingUp className="absolute -right-4 -bottom-4 w-20 h-20 text-brand-primary/5 rotate-12" />
                  </div>

                   <div className="glass rounded-[2rem] p-6 flex items-center gap-6 relative overflow-hidden group">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-red-400/20 flex items-center justify-center text-red-500 transition-transform group-hover:scale-110">
                      <AlertCircle size={32} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600 opacity-60">{t.riskWarning}</p>
                      <h4 className="text-lg font-black text-brand-secondary leading-tight mt-1">{t.armyworm}</h4>
                      <p className="text-xs font-semibold text-red-500 mt-1 uppercase tracking-tighter italic">{t.kiambuCentral}</p>
                    </div>
                  </div>
                </div>

                {/* AI Result Section */}
                {loading && !diagnosis && (
                  <div className="py-20 flex flex-col items-center justify-center gap-6">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-brand-primary/10 border-t-brand-primary rounded-full animate-spin" />
                    </div>
                    <div className="text-center space-y-2">
                       <p className="text-xl font-bold text-brand-secondary animate-pulse italic">{t.connecting}</p>
                       <p className="text-xs font-bold uppercase tracking-widest text-brand-primary opacity-50">{t.fetching}</p>
                    </div>
                  </div>
                )}

                {insight && (
                  <div id="insight-result">
                    <MarketInsightsCard insight={insight} lang={lang} />
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                  <div className="lg:col-span-3">
                    <PredictiveChart lang={lang} />
                  </div>
                  <div className="lg:col-span-2 glass rounded-[2rem] p-8 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8">
                       <ArrowUpRight size={48} className="text-brand-primary/10" />
                    </div>
                    <h3 className="text-3xl font-black text-brand-secondary leading-tight mb-4 tracking-tighter">{t.knowledgeBase}</h3>
                    <p className="text-brand-secondary/60 font-medium leading-relaxed mb-8">
                      {t.knowledgeDesc}
                    </p>
                    <button className="w-full py-4 bg-brand-secondary text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-brand-primary transition-all">
                      {t.readReport}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'market' && (
              <motion.div 
                key="market"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8 h-full"
              >
                <section className="h-[600px]">
                  <KenyaHeatmap lang={lang} />
                </section>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {[
                     { name: 'Nairobi', price: '4500 KES', status: 'high' },
                     { name: 'Mombasa', price: '5200 KES', status: 'high' },
                     { name: 'Nakuru', price: '1800 KES', status: 'low' },
                   ].map((m) => (
                     <div key={m.name} className="glass p-6 rounded-[2rem] border-none">
                       <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2">{m.name} Hub</p>
                       <div className="flex items-center justify-between">
                         <span className="text-2xl font-black italic">{m.price}</span>
                         <span className={cn(
                           "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                           m.status === 'high' ? 'bg-green-500 text-white' : 'bg-red-400 text-white'
                         )}>
                           {m.status} Demand
                         </span>
                       </div>
                     </div>
                   ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'sim' && (
              <motion.div 
                key="sim"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto w-full pt-4"
              >
                 <NegotiationSim lang={lang} />
              </motion.div>
            )}

            {activeTab === 'crops' && (
              <motion.div 
                key="crops"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto w-full text-center py-20 space-y-12"
              >
                 <div className="w-48 h-48 rounded-[3rem] bg-brand-primary/10 mx-auto flex items-center justify-center text-brand-primary relative">
                    <div className="absolute inset-0 rounded-[3rem] border-4 border-brand-primary/20 animate-pulse" />
                    <img src="https://picsum.photos/seed/leaf/200/200" alt="Camera" className="w-32 h-32 rounded-3xl object-cover grayscale opacity-50" referrerPolicy="no-referrer" />
                 </div>
                 
                 <div className="space-y-4">
                   <h2 className="text-4xl font-black text-brand-secondary tracking-tighter">{t.readyScan}</h2>
                   <p className="text-brand-secondary/60 max-w-sm mx-auto font-medium">{t.scanDesc}</p>
                 </div>

                 <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                   <button 
                    onClick={() => document.getElementById('camera-input')?.click()}
                    className="w-full md:w-auto px-12 py-5 bg-brand-secondary text-white rounded-[2rem] font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-brand-secondary/20 flex items-center justify-center gap-3"
                   >
                     <Camera /> {t.openCamera}
                   </button>
                   <button 
                    onClick={() => document.getElementById('camera-input')?.click()}
                    className="w-full md:w-auto px-12 py-5 bg-white text-brand-secondary border border-brand-primary/10 rounded-[2rem] font-bold text-lg hover:bg-brand-light transition-all flex items-center justify-center gap-3"
                   >
                     <Upload /> {t.uploadFile}
                   </button>
                   <input type="file" id="camera-input" accept="image/*" className="hidden" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if(file) {
                        const reader = new FileReader();
                        reader.onloadend = () => handleImageCapture(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                   }} />
                 </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Crop Doctor Result Modal */}
        <CropDoctorModal 
          diagnosis={diagnosis} 
          onClose={() => setDiagnosis(null)} 
          lang={lang} 
          loading={loading && diagnosis === null && activeTab === 'crops'} 
        />
      </main>

      {/* Background Decor */}
      <div className="fixed -top-24 -left-24 w-96 h-96 rounded-full bg-brand-primary/5 blur-[120px] pointer-events-none" />
      <div className="fixed -bottom-24 -right-24 w-96 h-96 rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />
    </div>
  );
}

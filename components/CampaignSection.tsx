
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  ArrowRight, 
  Zap, 
  Target, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  Users,
  Loader2
} from 'lucide-react';
import { fetchCampaigns } from '../api';

interface CampaignDisplay {
  id: number;
  title: string;
  tagline: string;
  description: string;
  image: string;
  target: string;
  raised: string;
  percent: number;
  location: string;
  category: string;
}

const CampaignSection: React.FC = () => {
  const [items, setItems] = useState<CampaignDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchCampaigns();
        const mapped: CampaignDisplay[] = data.map(item => ({
          id: item.id,
          title: item.title,
          tagline: item.category_name,
          description: item.description,
          image: item.main_image,
          target: `₦${Number(item.target_amount).toLocaleString()}`,
          raised: `₦${Number(item.reached_amount).toLocaleString()}`,
          percent: Math.min(Math.round((parseFloat(item.reached_amount) / parseFloat(item.target_amount)) * 100), 100),
          location: item.location,
          category: item.category_name
        }));
        setItems(mapped);
      } catch (error) {
        console.error("Failed to load campaigns for home section", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const nextSlide = useCallback(() => {
    if (items.length === 0) return;
    setIsExiting(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
      setIsExiting(false);
    }, 400);
  }, [items.length]);

  const prevSlide = useCallback(() => {
    if (items.length === 0) return;
    setIsExiting(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      setIsExiting(false);
    }, 400);
  }, [items.length]);

  useEffect(() => {
    if (items.length > 1) {
      const timer = setInterval(nextSlide, 8000);
      return () => clearInterval(timer);
    }
  }, [nextSlide, items.length]);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center bg-white">
        <Loader2 className="text-primary animate-spin mb-4" size={32} />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Fetching Missions...</p>
      </div>
    );
  }

  if (items.length === 0) return null;

  const current = items[activeIndex];

  return (
    <section className="py-10 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        
        {/* Container mirroring About Section with reduced padding */}
        <div className="relative p-5 md:p-10 border-2 border-primary/20 rounded-xl overflow-hidden shadow-sm bg-gray-50/20">
          
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-center relative z-10 transition-all duration-500 ${isExiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            
            {/* Left Side: Campaign Visual & Progress - Reduced height */}
            <div className="lg:w-1/2 w-full relative group">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white">
                <div className="relative h-[300px] md:h-[450px] overflow-hidden rounded-sm shadow-xl">
                  <img 
                    src={current.image} 
                    alt={current.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${current.id}/1200/800`; }}
                  />
                  
                  {/* Glassmorphism Progress Overlay - Reduced padding */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-xl p-4 rounded-md shadow-2xl border border-primary/10">
                    <div className="flex justify-between items-end mb-3">
                       <div>
                         <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-1">Impact Level</p>
                         <h4 className="text-lg font-black text-gray-900 uppercase tracking-tighter">{current.raised} Raised</h4>
                       </div>
                       <div className="text-right">
                         <span className="text-xl font-black text-primary">{current.percent}%</span>
                         <span className="text-[9px] text-gray-400 font-bold block uppercase">Goal: {current.target}</span>
                       </div>
                    </div>
                    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-primary transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(189,6,164,0.5)]"
                         style={{ width: `${current.percent}%` }}
                       ></div>
                    </div>
                  </div>

                  {/* Top Corner Badge */}
                  <div className="absolute top-0 left-0 bg-primary text-white px-4 py-1.5 font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-2">
                    <Zap size={12} className="fill-white" /> Live Mission {activeIndex + 1}/{items.length}
                  </div>
                </div>
              </div>
              
              {/* Secondary Accent box - Reduced padding */}
              <div className="absolute -bottom-4 -left-4 bg-secondary p-4 rounded-md shadow-xl hidden md:block z-20">
                 <p className="text-white font-black text-[10px] uppercase flex items-center gap-2">
                   <Target size={16} /> Radical Focus: {current.category}
                 </p>
              </div>

              {/* Slider Controls */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <button 
                  onClick={prevSlide}
                  className="w-9 h-9 bg-white shadow-xl rounded-full flex items-center justify-center text-primary pointer-events-auto hover:bg-primary hover:text-white transition-all active:scale-95"
                >
                  <ChevronLeft size={18} />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-9 h-9 bg-white shadow-xl rounded-full flex items-center justify-center text-primary pointer-events-auto hover:bg-primary hover:text-white transition-all active:scale-95"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Right Side: Campaign Details Content - Reduced text sizes */}
            <div className="lg:w-1/2 w-full">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-primary"></span>
                <p className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">{current.tagline}</p>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-[1.1]">
                {current.title.split(' ').map((word, i) => (
                  <span key={i}>
                    {i === current.title.split(' ').length - 1 ? (
                      <span className="text-primary underline decoration-secondary/30 decoration-6 underline-offset-4">{word}.</span>
                    ) : word + ' '}
                  </span>
                ))}
              </h2>

              <div className="border-l-4 border-secondary pl-5 mb-8">
                <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">
                  {current.description}
                </p>
              </div>

              {/* Data Grid mirroring About Section Feature Grid - Reduced padding */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3 p-4 border border-gray-100 bg-white rounded-md shadow-sm">
                   <div className="bg-primary/10 p-2.5 rounded text-primary">
                     <Users size={20} />
                   </div>
                   <div>
                     <h4 className="font-black text-gray-900 text-xs uppercase mb-0.5">Target Community</h4>
                     <p className="text-gray-500 text-[10px] leading-tight font-bold">{current.location}</p>
                   </div>
                </div>
                <div className="flex items-start gap-3 p-4 border border-gray-100 bg-white rounded-md shadow-sm">
                   <div className="bg-secondary/10 p-2.5 rounded text-secondary">
                     <Clock size={20} />
                   </div>
                   <div>
                     <h4 className="font-black text-gray-900 text-xs uppercase mb-0.5">Urgency</h4>
                     <p className="text-gray-500 text-[10px] leading-tight font-bold">Priority Clinical Intervention</p>
                   </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <Link 
                  to={`/campaign/${current.id}`} 
                  className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-sm font-black flex items-center justify-center gap-2 text-[11px] hover:bg-gray-900 transition-all shadow-xl shadow-primary/20"
                >
                  View Details <ArrowRight size={18} />
                </Link>
                <div className="flex items-center gap-4">
                   <Link 
                    to="/campaigns" 
                    className="text-gray-900 font-black uppercase text-[10px] tracking-widest flex items-center gap-2 group mx-auto sm:mx-0"
                  >
                    All Missions 
                    <span className="w-8 h-8 rounded-full border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                  {/* Bullet Navigation */}
                  <div className="flex gap-1.5">
                    {items.map((_, i) => (
                      <button 
                        key={i}
                        onClick={() => { setIsExiting(true); setTimeout(() => { setActiveIndex(i); setIsExiting(false); }, 400); }}
                        className={`w-2 h-2 rounded-full transition-all ${i === activeIndex ? 'bg-primary w-5' : 'bg-gray-200 hover:bg-primary/30'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Corner Outline Accents - Smaller size */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default CampaignSection;

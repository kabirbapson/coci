
import React, { useEffect, useState, useCallback } from 'react';
import { 
  Calendar, 
  ArrowRight, 
  Zap, 
  TrendingUp, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  Bookmark,
  MapPin,
  Flame,
  LayoutGrid,
  ExternalLink,
  Heart,
  Tag,
  History,
  Archive,
  Trophy,
  Activity,
  ShieldCheck,
  Target,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchNewsBySection, fetchCategories } from '../api';
import { NewsItem, Category } from '../types';

const Awareness: React.FC = () => {
  const [latestNews, setLatestNews] = useState<NewsItem[]>([]);
  const [latestEvents, setLatestEvents] = useState<NewsItem[]>([]);
  const [futurePosts, setFuturePosts] = useState<NewsItem[]>([]);
  const [recommendedPosts, setRecommendedPosts] = useState<NewsItem[]>([]);
  const [popularPosts, setPopularPosts] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [allNewsEvents, setAllNewsEvents] = useState<NewsItem[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const loadPortalData = async () => {
      setLoading(true);
      try {
        const [
          news, 
          events, 
          future, 
          recommended, 
          popular, 
          cats, 
          combined
        ] = await Promise.all([
          fetchNewsBySection('news'),
          fetchNewsBySection('events'),
          fetchNewsBySection('news-future'),
          fetchNewsBySection('news-recommended'),
          fetchNewsBySection('news-popular'),
          fetchCategories(),
          fetchNewsBySection('news-event')
        ]);

        setLatestNews(news);
        setLatestEvents(events);
        setFuturePosts(future);
        setRecommendedPosts(recommended);
        setPopularPosts(popular);
        setCategories(cats);
        setAllNewsEvents(combined);
      } catch (error) {
        console.error("Failed to load news portal data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadPortalData();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch { return dateString; }
  };

  const totalPages = Math.ceil(latestNews.length / itemsPerPage);
  const currentBriefings = latestNews.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handlePaginate = (page: number) => {
    setCurrentPage(page);
    document.getElementById('briefings')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-white gap-4">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Synchronizing Knowledge Base</p>
      </div>
    );
  }

  const heroItem = latestNews[0];

  return (
    <div className="bg-[#fcfcfc] min-h-screen pb-32">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-8 md:p-20 border-4 border-primary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="" />
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>

            <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
              <div className="lg:w-3/5">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-px w-12 bg-secondary"></span>
                  <p className="text-secondary font-black uppercase text-xs tracking-[0.4em]">Intelligence Briefing</p>
                </div>
                <h1 className="text-4xl md:text-7xl font-black mb-10 leading-[0.95] tracking-tighter uppercase">
                  Awareness <span className="text-primary underline decoration-white/10 decoration-8 underline-offset-8">Portal.</span>
                </h1>
                <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed max-w-2xl border-l-4 border-primary pl-8 italic">
                  "Advocating for universal radiotherapy equity and radical disruption of cancer care barriers."
                </p>
                <div className="flex gap-4 mt-12">
                   <Link to="/donate" className="bg-primary text-white px-10 py-5 rounded-sm font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-gray-950 transition-all shadow-xl">Support The Cause</Link>
                </div>
              </div>

              {heroItem && (
                <div className="lg:w-2/5 w-full">
                  <div className="relative border-4 border-primary p-2 rounded-md bg-white shadow-2xl group overflow-hidden">
                     <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                        <img src={heroItem.main_image} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" alt={heroItem.title} />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-90"></div>
                        <div className="absolute bottom-6 left-6 right-6">
                           <span className="bg-primary text-white text-[9px] font-black px-3 py-1 rounded-sm uppercase tracking-widest mb-4 inline-block">Latest Journal</span>
                           <h3 className="text-xl font-black text-white uppercase leading-tight line-clamp-3 mb-6">{heroItem.title}</h3>
                           <Link to={`/post/${heroItem.slug}`} className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest group/link">
                             Read Intel <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                           </Link>
                        </div>
                     </div>
                  </div>
                </div>
              )}
            </div>

            <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-white/20 rounded-tl-sm pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-white/20 rounded-br-sm pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* 2. MAIN FEED MODULE */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-8 space-y-20">
            
            {/* CURRENT BRIEFINGS WITH PAGINATION */}
            <div id="briefings" className="relative p-6 md:p-12 border-2 border-primary/20 rounded-xl bg-white shadow-sm overflow-hidden group">
               <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
               <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
               
               <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 relative z-10 gap-4">
                 <div className="flex items-center gap-3">
                   <span className="h-px w-10 bg-primary"></span>
                   <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Current Briefings</h2>
                 </div>
                 <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Page {currentPage} of {totalPages || 1}</div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
                  {currentBriefings.map((item) => (
                    <Link key={item.id} to={`/post/${item.slug}`} className="group block">
                       <div className="relative border-4 border-primary/10 p-1.5 rounded-md bg-white hover:border-primary transition-all shadow-md group-hover:shadow-xl mb-6">
                          <div className="relative aspect-video overflow-hidden rounded-sm">
                             <img src={item.main_image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
                             <div className="absolute top-3 left-3 bg-secondary text-white text-[8px] font-black px-2 py-1 rounded-sm uppercase tracking-widest">{item.category_name}</div>
                          </div>
                       </div>
                       <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-gray-400 mb-3">
                          <Calendar size={12} className="text-primary" /> {formatDate(item.created_at)}
                       </div>
                       <h3 className="text-xl font-black text-gray-900 uppercase leading-tight group-hover:text-primary transition-colors line-clamp-2">{item.title}</h3>
                    </Link>
                  ))}
               </div>

               {/* Pagination Controls */}
               {totalPages > 1 && (
                 <div className="mt-16 pt-10 border-t border-gray-100 flex justify-center items-center gap-4 relative z-10">
                   <button 
                     onClick={() => handlePaginate(Math.max(1, currentPage - 1))}
                     disabled={currentPage === 1}
                     className="p-3 border-2 border-primary/10 rounded-sm hover:bg-primary hover:text-white disabled:opacity-30 transition-all"
                   >
                     <ChevronLeft size={20} />
                   </button>
                   <div className="flex gap-2">
                     {Array.from({ length: totalPages }, (_, i) => (
                       <button
                         key={i + 1}
                         onClick={() => handlePaginate(i + 1)}
                         className={`w-10 h-10 font-black text-[10px] uppercase rounded-sm border-2 transition-all 
                           ${currentPage === i + 1 
                             ? 'bg-primary border-primary text-white shadow-lg' 
                             : 'border-primary/10 text-gray-500 hover:border-primary'}`}
                       >
                         {i + 1}
                       </button>
                     ))}
                   </div>
                   <button 
                     onClick={() => handlePaginate(Math.min(totalPages, currentPage + 1))}
                     disabled={currentPage === totalPages}
                     className="p-3 border-2 border-primary/10 rounded-sm hover:bg-primary hover:text-white disabled:opacity-30 transition-all"
                   >
                     <ChevronRight size={20} />
                   </button>
                 </div>
               )}
            </div>

            {/* FUTURE POSTS */}
            {futurePosts.length > 0 && (
              <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl bg-gray-900 text-white shadow-2xl overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary rounded-tr-sm pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="flex items-center gap-4 mb-12 relative z-10">
                  <Zap size={24} className="text-primary animate-pulse" />
                  <h2 className="text-2xl font-black uppercase tracking-widest">Future Pipeline</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
                  {futurePosts.slice(0, 4).map((f) => (
                    <div key={f.id} className="p-8 border border-white/5 bg-white/5 rounded-sm group hover:border-primary transition-all">
                       <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest">Incoming Signal</span>
                          <span className="text-[9px] font-bold text-gray-500 uppercase flex items-center gap-1"><Clock size={10} /> {formatDate(f.created_at)}</span>
                       </div>
                       <h4 className="text-lg font-black uppercase leading-tight mb-4 group-hover:text-primary transition-colors">{f.title}</h4>
                       <p className="text-xs text-gray-400 font-medium leading-relaxed italic border-l-2 border-primary pl-4 line-clamp-2">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ARCHIVES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="relative p-6 md:p-10 border-2 border-primary/10 rounded-xl bg-white shadow-sm overflow-hidden group">
                  <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-sm pointer-events-none"></div>
                  <div className="flex items-center gap-3 mb-10 border-b border-gray-50 pb-4">
                     <History size={18} className="text-primary" />
                     <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Old News</h2>
                  </div>
                  <div className="space-y-6">
                     {allNewsEvents.filter(i => !latestNews.some(l => l.id === i.id)).slice(0, 5).map((item) => (
                        <Link key={item.id} to={`/post/${item.slug}`} className="flex gap-4 group">
                           <div className="w-20 h-16 flex-shrink-0 bg-gray-50 rounded-sm overflow-hidden border border-gray-100">
                              <img src={item.main_image} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" alt="" />
                           </div>
                           <div className="flex flex-col justify-center">
                              <h5 className="text-[11px] font-black text-gray-900 uppercase tracking-tight leading-snug group-hover:text-primary transition-colors line-clamp-2">{item.title}</h5>
                              <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase">{formatDate(item.created_at)}</span>
                           </div>
                        </Link>
                     ))}
                  </div>
               </div>
               <div className="relative p-6 md:p-10 border-2 border-primary/10 rounded-xl bg-white shadow-sm overflow-hidden group">
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
                  <div className="flex items-center gap-3 mb-10 border-b border-gray-50 pb-4">
                     <Archive size={18} className="text-secondary" />
                     <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Old Events</h2>
                  </div>
                  <div className="space-y-6">
                     {latestEvents.slice(3, 8).map((ev) => (
                        <Link key={ev.id} to={`/post/${ev.slug}`} className="flex gap-4 group">
                           <div className="w-20 h-16 flex-shrink-0 bg-gray-950 text-white flex flex-col items-center justify-center rounded-sm border border-white/5 font-black text-[10px] uppercase">
                              {formatDate(ev.created_at).split(' ')[0]}
                           </div>
                           <div className="flex flex-col justify-center">
                              <h5 className="text-[11px] font-black text-gray-900 uppercase tracking-tight leading-snug group-hover:text-secondary transition-colors line-clamp-2">{ev.title}</h5>
                              <div className="flex items-center gap-1 text-[8px] font-bold text-gray-400 uppercase mt-1">
                                 <MapPin size={8} className="text-secondary" /> Concluded Mission
                              </div>
                           </div>
                        </Link>
                     ))}
                  </div>
               </div>
            </div>

          </div>

          {/* SIDEBAR */}
          <aside className="lg:col-span-4 space-y-16">
            <div className="relative p-8 border-2 border-primary/20 rounded-xl bg-white shadow-sm overflow-hidden">
               <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-sm pointer-events-none"></div>
               <div className="flex items-center gap-3 mb-10 border-b border-gray-50 pb-4">
                  <Flame size={20} className="text-primary" />
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter">Popular Journal</h4>
               </div>
               <div className="space-y-10 mb-12">
                  {popularPosts.slice(0, 5).map((item, i) => (
                    <Link key={item.id} to={`/post/${item.slug}`} className="flex gap-5 group/pop">
                       <span className="text-gray-100 font-black text-4xl italic group-hover/pop:text-primary transition-colors">0{i+1}</span>
                       <div className="flex flex-col justify-center">
                          <h5 className="text-[11px] font-black text-gray-900 uppercase tracking-tight leading-tight group-hover/pop:text-primary transition-colors line-clamp-2">{item.title}</h5>
                          <span className="text-[8px] font-black text-primary uppercase mt-1">{item.category_name}</span>
                       </div>
                    </Link>
                  ))}
               </div>
               <div className="pt-8 border-t border-gray-50">
                  <div className="flex items-center gap-2 mb-6">
                    <Tag size={16} className="text-secondary" />
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Journal Taxonomy</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <button key={cat.id} className="px-3 py-1.5 bg-gray-50 border border-gray-100 text-gray-600 text-[9px] font-black uppercase tracking-widest rounded-sm hover:bg-primary hover:text-white hover:border-transparent transition-all">
                        {cat.name}
                      </button>
                    ))}
                  </div>
               </div>
            </div>

            <div className="relative p-8 border-2 border-primary/20 rounded-xl bg-primary text-white shadow-xl overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-125 transition-transform duration-1000"></div>
               <div className="flex items-center justify-between mb-8 border-b border-white/20 pb-4">
                  <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-3">
                    <Calendar size={18} /> Latest Events
                  </h4>
                  <Activity size={18} className="text-secondary animate-pulse" />
               </div>
               <div className="space-y-8">
                  {latestEvents.slice(0, 3).map((ev) => (
                    <Link key={ev.id} to={`/post/${ev.slug}`} className="flex gap-5 group/ev">
                       <div className="w-14 h-14 bg-white/10 border border-white/20 rounded-md flex flex-col items-center justify-center flex-shrink-0 group-hover/ev:bg-white group-hover/ev:text-primary transition-all">
                          <span className="text-[10px] font-black">{formatDate(ev.created_at).split(' ')[0]}</span>
                          <span className="text-sm font-black">{formatDate(ev.created_at).split(' ')[1].replace(',', '')}</span>
                       </div>
                       <div className="flex flex-col justify-center">
                          <h5 className="text-[11px] font-black text-white uppercase tracking-widest leading-tight group-hover/ev:text-secondary transition-colors line-clamp-2">{ev.title}</h5>
                       </div>
                    </Link>
                  ))}
               </div>
               <Link to="/contact" className="mt-10 block text-center py-4 bg-white/10 border-2 border-white/20 text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-primary transition-all">
                  Request Intelligence Hub Access
               </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* FOOTER MESSAGE */}
      <section className="bg-white border-y border-gray-100 py-20 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter mb-6 leading-tight">
               "Empowering the collective through <span className="text-primary italic">knowledge & radical transparency.</span>"
            </h2>
            <div className="flex justify-center gap-4">
               <div className="h-0.5 w-16 bg-primary"></div>
               <div className="h-0.5 w-16 bg-secondary"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Awareness;

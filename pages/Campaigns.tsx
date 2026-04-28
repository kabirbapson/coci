
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  MapPin, 
  Target, 
  Zap, 
  ChevronLeft, 
  ChevronRight, 
  Loader2, 
  ArrowRight,
  TrendingUp,
  Tag
} from 'lucide-react';
import { fetchCampaigns } from '../api';
import { Campaign } from '../types';

const Campaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const loadCampaigns = async () => {
      setLoading(true);
      const data = await fetchCampaigns();
      setCampaigns(data);
      setLoading(false);
    };
    loadCampaigns();
  }, []);

  const totalPages = Math.ceil(campaigns.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = campaigns.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const calculatePercent = (reached: string, target: string) => {
    const r = parseFloat(reached) || 0;
    const t = parseFloat(target) || 1;
    return Math.min(Math.round((r / t) * 100), 100);
  };

  return (
    <div className="animate-fade-in bg-white pt-10 pb-20">
      {/* Header Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
             <div className="relative z-10 max-w-4xl">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-px w-10 bg-secondary"></span>
                  <p className="text-secondary font-black uppercase text-xs tracking-[0.3em]">Missions in Action</p>
                </div>
                <h1 className="text-4xl md:text-8xl font-black mb-8 leading-[1.05] uppercase tracking-tighter">
                  Active <span className="text-primary underline decoration-white/10 decoration-8 underline-offset-8">Campaigns.</span>
                </h1>
                <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed italic border-l-4 border-secondary pl-8">
                  "Every donation is a calculated step towards radical disruption of clinical barriers. Support a specific mission today."
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          
          <div className="relative p-5 md:p-12 border-2 border-primary/10 rounded-2xl bg-gray-50/10 shadow-sm overflow-hidden min-h-[600px]">
            {/* Thematic Corner Pieces */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary/30 rounded-tl-sm pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary/30 rounded-br-sm pointer-events-none"></div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <Loader2 size={40} className="text-primary animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Accessing Ledger...</p>
              </div>
            ) : campaigns.length === 0 ? (
              <div className="text-center py-32">
                <p className="text-gray-400 font-bold uppercase tracking-widest">No Active Missions at the moment.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
                  {currentItems.map((item) => {
                    const percent = calculatePercent(item.reached_amount, item.target_amount);
                    return (
                      <div key={item.id} className="group flex flex-col bg-white border-2 border-primary/5 rounded-xl overflow-hidden hover:border-primary hover:shadow-2xl transition-all duration-500">
                        {/* Image & Priority */}
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img 
                            src={item.main_image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.id}/800/500`; }}
                          />
                          <div className="absolute top-4 left-4 bg-primary text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 shadow-lg">
                            Priority: {item.periority_label}
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>

                        {/* Content */}
                        <div className="p-8 flex-grow flex flex-col">
                          <div className="flex items-center gap-3 mb-4 text-[10px] font-black uppercase tracking-widest text-primary">
                            <Tag size={12} className="text-secondary" /> {item.category_name}
                          </div>
                          
                          <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-4 leading-tight line-clamp-2">
                            {item.title}
                          </h3>
                          
                          <div className="flex items-center gap-2 mb-6 text-xs text-gray-400 font-bold uppercase">
                            <MapPin size={14} className="text-secondary" /> {item.location}
                          </div>

                          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 line-clamp-3">
                            {item.description}
                          </p>

                          {/* Progress Area */}
                          <div className="mt-auto">
                            <div className="flex justify-between items-end mb-3">
                              <div className="flex items-center gap-2">
                                <TrendingUp size={16} className="text-secondary" />
                                <span className="text-lg font-black text-gray-900">₦{Number(item.reached_amount).toLocaleString()}</span>
                              </div>
                              <span className="text-xs font-black text-primary">{percent}%</span>
                            </div>
                            
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-8">
                               <div 
                                 className="h-full bg-primary transition-all duration-1000" 
                                 style={{ width: `${percent}%` }}
                               ></div>
                            </div>

                            <Link 
                              to={`/campaign/${item.id}`} 
                              className="w-full bg-primary text-white py-4 rounded-sm font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 group/btn hover:bg-gray-900 transition-all shadow-xl"
                            >
                              View Intelligence <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-16 flex items-center justify-center gap-4 border-t border-primary/10 pt-10">
                    <button 
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-4 border-2 border-primary/10 rounded-sm hover:bg-primary hover:text-white disabled:opacity-30 transition-all"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    
                    <div className="flex gap-2">
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => paginate(i + 1)}
                          className={`w-12 h-12 font-black text-[10px] uppercase rounded-sm border-2 transition-all 
                            ${currentPage === i + 1 
                              ? 'bg-primary border-primary text-white shadow-lg' 
                              : 'border-primary/10 text-gray-500 hover:border-primary'}`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-4 border-2 border-primary/10 rounded-sm hover:bg-primary hover:text-white disabled:opacity-30 transition-all"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 mt-20">
        <div className="max-w-[1440px] mx-auto px-4 text-center">
           <Heart size={48} className="text-primary mx-auto mb-6 animate-pulse" fill="currentColor" />
           <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">Every Kobo Counts</h3>
           <p className="max-w-xl mx-auto text-xs font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-10">
             Help us dismantle healthcare barriers. Your contribution directly funds radiotherapy access, screenings, and radical clinical missions.
           </p>
           <Link to="/donate" className="bg-primary text-white px-12 py-5 rounded-sm font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-gray-900 transition-all">
             Global Donation Hub
           </Link>
        </div>
      </section>
    </div>
  );
};

export default Campaigns;

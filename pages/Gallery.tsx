
import React, { useState, useEffect } from 'react';
import { Maximize2, Heart, Sparkles, X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { fetchGallery } from '../api';
import { GalleryItem } from '../types';

const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const loadGallery = async () => {
      setLoading(true);
      const data = await fetchGallery();
      setItems(data);
      setLoading(false);
    };
    loadGallery();
  }, []);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-in bg-white pt-10 pb-20">
      {/* Header Section - Matches Site Style */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-gray-50 text-gray-900 overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
             <div className="relative z-10 max-w-4xl text-center mx-auto">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-px w-10 bg-primary"></span>
                  <p className="text-primary font-black uppercase text-xs tracking-[0.3em]">Mission Archival</p>
                  <span className="h-px w-10 bg-primary"></span>
                </div>
                <h1 className="text-4xl md:text-8xl font-black mb-8 leading-[1.05] uppercase tracking-tighter">
                  Visual <span className="text-primary underline decoration-secondary/30 decoration-8 underline-offset-8">Impact.</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto italic">
                  Documenting the human resilience and scientific progress of CallOffCancer missions.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Gallery Content Section */}
      <section className="py-12 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          
          {/* Main Wrapper matching About Section Aesthetic */}
          <div className="relative p-5 md:p-12 border-2 border-primary/10 rounded-2xl bg-gray-50/10 shadow-sm overflow-hidden min-h-[600px]">
            {/* Thematic Corner Pieces */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary/30 rounded-tl-sm pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary/30 rounded-br-sm pointer-events-none"></div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <Loader2 size={40} className="text-primary animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Fetching Records...</p>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-32">
                <p className="text-gray-400 font-bold uppercase tracking-widest">No Visuals Logged Yet.</p>
              </div>
            ) : (
              <>
                {/* Mixed Style Small Image Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10">
                  {currentItems.map((item, i) => (
                    <div 
                      key={item.id} 
                      onClick={() => setSelectedImage(item.image)}
                      className={`group relative overflow-hidden rounded-lg border-2 border-primary/5 bg-white transition-all duration-500 hover:border-primary hover:shadow-xl cursor-pointer
                        ${i % 3 === 0 ? 'aspect-square rotate-[-1deg]' : 'aspect-[4/5] rotate-[1deg]'}
                      `}
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                      />
                      
                      {/* Interactive Overlay */}
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                         <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform">
                            <h4 className="text-white font-black text-xs uppercase tracking-tighter leading-tight mb-2 truncate">
                              {item.title || 'Mission Record'}
                            </h4>
                            <div className="flex gap-2">
                              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-all">
                                <Maximize2 size={14} />
                              </div>
                              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-secondary transition-all">
                                <Heart size={14} />
                              </div>
                            </div>
                         </div>
                      </div>
                      
                      {/* Date Accent */}
                      <div className="absolute top-2 left-2 text-white/40 group-hover:text-white transition-colors">
                        <Sparkles size={12} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Styled Pagination Bar */}
                {totalPages > 1 && (
                  <div className="mt-16 flex items-center justify-center gap-4 border-t border-primary/10 pt-10">
                    <button 
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-3 border-2 border-primary/10 rounded-sm hover:bg-primary hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400 transition-all"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    
                    <div className="flex gap-2">
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => paginate(i + 1)}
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
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-3 border-2 border-primary/10 rounded-sm hover:bg-primary hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400 transition-all"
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

      {/* Lightbox Modal: View Full */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-gray-900/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10 animate-fade-in" 
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button - Placed at top level for easy access */}
          <button 
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors p-3 border-2 border-white/20 rounded-full z-[110]"
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            aria-label="Close"
          >
            <X size={28} />
          </button>
          
          <div className="relative max-w-5xl w-full h-full flex items-center justify-center p-4">
             <img 
               src={selectedImage} 
               alt="Full view" 
               className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border-4 border-white/10 pointer-events-auto" 
               onClick={e => e.stopPropagation()}
             />
             
             {/* Modal Accents */}
             <div className="absolute top-0 left-0 md:-top-4 md:-left-4 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
             <div className="absolute bottom-0 right-0 md:-bottom-4 md:-right-4 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;


import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, X, Maximize2, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { fetchGallery } from '../api';
import { GalleryItem } from '../types';

const GallerySection: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const loadGallery = async () => {
      try {
        const data = await fetchGallery();
        setItems(data.slice(0, 12));
      } catch (error) {
        console.error("Gallery fetch failed", error);
      } finally {
        setLoading(false);
      }
    };
    loadGallery();
  }, []);

  const scroll = useCallback((index: number) => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.offsetWidth / (window.innerWidth > 1024 ? 5 : window.innerWidth > 768 ? 3 : 1.5);
      scrollRef.current.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  }, []);

  useEffect(() => {
    if (loading || items.length === 0) return;
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % items.length;
      scroll(nextIndex);
    }, 5000);
    return () => clearInterval(timer);
  }, [loading, items.length, activeIndex, scroll]);

  if (loading && items.length === 0) {
    return (
      <div className="py-10 flex flex-col items-center justify-center bg-white">
        <Loader2 className="text-primary animate-spin mb-4" size={24} />
        <p className="text-[9px] font-black uppercase tracking-widest text-primary">Fetching Assets...</p>
      </div>
    );
  }

  return (
    <section className="py-6 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* Reduced Container Size */}
        <div className="relative p-4 md:p-8 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-gray-50/20">
          
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10">
            {/* Header Module - More Compact */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="h-px w-6 bg-primary"></span>
                  <p className="text-primary font-black uppercase text-[9px] tracking-[0.2em]">Visual Archive</p>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-gray-900 leading-tight uppercase tracking-tighter">
                  Impact <span className="text-primary underline decoration-secondary/30 decoration-4 underline-offset-4">Gallery.</span>
                </h2>
              </div>
              <Link 
                to="/gallery" 
                className="group flex items-center gap-2 text-gray-900 font-black uppercase text-[9px] tracking-widest"
              >
                Full Archive
                <span className="w-8 h-8 rounded-full border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>

            {/* Gallery Feed - Smaller Items */}
            <div className="relative">
              <div 
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-2"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {items.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex-shrink-0 w-[70%] sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] snap-center group/item"
                  >
                    <div 
                      onClick={() => setSelectedImage(item.image)}
                      className="relative aspect-square overflow-hidden rounded-md border-2 border-white shadow-md hover:shadow-lg transition-all duration-500 cursor-pointer group-hover/item:border-primary"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover/item:scale-110" 
                      />
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover/item:opacity-100 transition-all duration-500 flex items-center justify-center">
                        <Maximize2 className="text-white transform scale-50 group-hover/item:scale-100 transition-transform" size={24} />
                      </div>
                      
                      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-1.5 py-0.5 rounded text-[7px] font-black uppercase text-primary border border-primary/10 flex items-center gap-1 opacity-0 group-hover/item:opacity-100 transition-opacity">
                        <ImageIcon size={8} /> Record
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Compact Progress Controls */}
              <div className="flex items-center gap-3 mt-6">
                <div className="flex gap-1.5">
                  {items.slice(0, Math.ceil(items.length / (window.innerWidth > 1024 ? 5 : 3))).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => scroll(idx * (window.innerWidth > 1024 ? 5 : 3))}
                      className={`h-1 transition-all duration-500 rounded-full ${
                        Math.floor(activeIndex / (window.innerWidth > 1024 ? 5 : 3)) === idx ? 'w-6 bg-primary' : 'w-2 bg-primary/10 hover:bg-primary/30'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest ml-auto">
                  Scroll
                </span>
              </div>
            </div>
          </div>

          {/* Smaller Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-gray-900/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in" 
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-primary transition-colors p-2 border-2 border-white/20 rounded-full z-[110]"
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
          >
            <X size={24} />
          </button>
          
          <div className="relative max-w-4xl w-full h-full flex items-center justify-center">
             <img 
               src={selectedImage} 
               alt="Full view" 
               className="max-w-full max-h-full object-contain rounded-md shadow-2xl border-2 border-white/10" 
               onClick={e => e.stopPropagation()}
             />
             <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-sm pointer-events-none"></div>
             <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-sm pointer-events-none"></div>
          </div>
        </div>
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default GallerySection;


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Video, ShieldCheck, Loader2 } from 'lucide-react';
import { fetchAboutData } from '../api';
import { AboutData } from '../types';

const VideoSection: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchAboutData();
        setAboutData(data);
      } catch (err) {
        console.error("VideoSection data fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center bg-gray-900">
        <Loader2 className="text-primary animate-spin mb-4" size={32} />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Synchronizing Visual Hub...</p>
      </div>
    );
  }

  if (!aboutData) return null;

  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* Main Content Outline Wrapper matching About/Mission Sections */}
        <div className="relative p-5 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-gray-900">
          
          {/* Subtle Accent Background using dynamic thumbnail */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
             <img 
               src={aboutData.video_section_thumbnail} 
               className="w-full h-full object-cover" 
               alt="Background Texture" 
             />
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center relative z-10">
            
            {/* Left Side: Video Frame */}
            <div className="lg:w-1/2 w-full relative">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white/10 backdrop-blur-md">
                <div className="relative aspect-square overflow-hidden rounded-sm shadow-2xl">
                  <img 
                    src={aboutData.video_section_thumbnail} 
                    alt={aboutData.video_section_heading} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                  />
                  
                  {/* Play Button Overlay linking to dynamic video */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-25"></div>
                      <a 
                        href={aboutData.video_section_video_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="relative w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl transform transition-transform hover:scale-110"
                      >
                        <Play fill="currentColor" size={36} className="ml-1" />
                      </a>
                    </div>
                  </div>

                  {/* Corner Label */}
                  <div className="absolute top-0 left-0 bg-primary text-white px-5 py-2 font-black text-xs uppercase tracking-widest shadow-lg">
                    Watch Impact
                  </div>
                </div>
              </div>
              
              {/* Secondary Accent box */}
              <div className="absolute -bottom-6 -right-6 bg-secondary p-5 rounded-md shadow-xl hidden md:block">
                 <p className="text-white font-black text-xs uppercase flex items-center gap-2">
                   <Video size={18} /> Mission Intelligence
                 </p>
              </div>
            </div>

            {/* Right Side: Dynamic Content */}
            <div className="lg:w-1/2 w-full">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-primary"></span>
                <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">Visual Archive</p>
              </div>

              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-[1.1]">
                {aboutData.video_section_heading}
              </h2>

              <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-medium border-l-4 border-secondary pl-6">
                {aboutData.video_section_description}
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <a 
                  href={aboutData.video_section_video_link}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-sm font-black flex items-center justify-center gap-3 hover:bg-white hover:text-primary transition-all shadow-xl shadow-primary/20"
                >
                  Watch Full Story <ArrowRight size={20} />
                </a>
                <Link 
                  to="/gallery" 
                  className="text-white font-black uppercase text-xs tracking-widest flex items-center gap-2 group mx-auto sm:mx-0"
                >
                  View Gallery 
                  <span className="w-10 h-10 rounded-full border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </div>
            </div>

          </div>

          {/* Outline Accents - Corner pieces */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;


import React, { useState, useEffect } from 'react';
import { Target, Eye, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchAboutData } from '../api';
import { AboutData } from '../types';

const MissionVision: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchAboutData();
        setAboutData(data);
      } catch (err) {
        console.error("MissionVision data fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center bg-white">
        <Loader2 className="text-primary animate-spin mb-4" size={32} />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Loading Mission Data...</p>
      </div>
    );
  }

  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* Main Content Outline Wrapper matching About Section */}
        <div className="relative p-5 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-gray-50/30">
          
          {/* Subtle Primary Background Accent */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-primary/5 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-24 items-center relative z-10">
            
            {/* Left Side: Visual Focus */}
            <div className="lg:w-1/2 w-full relative">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white">
                <div className="relative h-[350px] md:h-[500px] overflow-hidden rounded-sm shadow-xl">
                  <img 
                    src={aboutData?.mission_image || "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200"} 
                    alt="Our Vision in Action" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  
                  {/* Text Overlay for Image - Updated with dynamic text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-8">
                    <p className="text-white font-black text-2xl md:text-3xl leading-tight">
                      {aboutData?.mission_image_text || "Empowering communities through equitable access."}
                    </p>
                  </div>

                  {/* Corner Label */}
                  <div className="absolute top-0 right-0 bg-primary text-white px-5 py-2 font-black text-xs uppercase tracking-widest shadow-lg">
                    Our Commitment
                  </div>
                </div>
              </div>
              
              {/* Secondary Accent box */}
              <div className="absolute -bottom-6 -right-6 bg-secondary p-5 rounded-md shadow-xl hidden md:block">
                 <p className="text-white font-black text-xs uppercase flex items-center gap-2">
                   <ShieldCheck size={18} /> Universal Impact
                 </p>
              </div>
            </div>

            {/* Right Side: Mission & Vision Content */}
            <div className="lg:w-1/2 w-full">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-primary"></span>
                <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">Purpose & Path</p>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 mb-12 leading-[1.05]">
                Our Core <span className="text-primary underline decoration-secondary/30 decoration-8 underline-offset-8">Charter.</span>
              </h2>

              <div className="space-y-12">
                {/* Mission Block */}
                <div className="relative pl-8 border-l-4 border-primary group/item">
                  <div className="absolute -left-[14px] top-0 bg-primary text-white p-1 rounded-sm shadow-lg">
                    <Target size={20} />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase mb-4 flex items-center gap-3">
                    The Mission
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed font-medium italic">
                    "To provide support, raise awareness, and fund research to fight cancer effectively by advocating preventive measures as tools for early detection in a way that can reach the grass root level."
                  </p>
                </div>

                {/* Vision Block */}
                <div className="relative pl-8 border-l-4 border-secondary group/item">
                  <div className="absolute -left-[14px] top-0 bg-secondary text-white p-1 rounded-sm shadow-lg">
                    <Eye size={20} />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase mb-4 flex items-center gap-3">
                    The Vision
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed font-medium italic">
                    "A world where access to quality cancer care and educative resources are universal and equitable for every common citizen, free from the threats of disease and ignorance."
                  </p>
                </div>
              </div>

              <div className="mt-16 flex flex-wrap items-center gap-6">
                <Link 
                  to="/donate" 
                  className="w-full sm:w-auto bg-gray-900 text-white px-10 py-5 rounded-sm font-black flex items-center justify-center gap-3 hover:bg-primary transition-all shadow-xl"
                >
                  Join the Movement <ArrowRight size={20} />
                </Link>
                <Link 
                  to="/initiatives" 
                  className="text-gray-900 font-black uppercase text-xs tracking-widest flex items-center gap-2 group mx-auto sm:mx-0"
                >
                  See Initiatives 
                  <span className="w-10 h-10 rounded-full border border-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </div>
            </div>

          </div>

          {/* Outline Accents - Corner pieces for "stylish" look */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary rounded-tr-sm pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-primary rounded-bl-sm pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;

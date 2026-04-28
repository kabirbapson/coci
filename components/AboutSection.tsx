
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, ShieldCheck, Award, Microscope, ArrowRight, Loader2 } from 'lucide-react';
import { fetchAboutData, getMediaUrl } from '../api';
import { AboutData } from '../types';

const AboutSection: React.FC = () => {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchAboutData();
        setAboutData(data);
      } catch (err) {
        console.error("AboutSection data fetch error:", err);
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
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Loading About Information...</p>
      </div>
    );
  }

  if (!aboutData) return null;

  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* Main Content Outline Wrapper - Increased padding/width footprint */}
        <div className="relative p-5 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm">
          
          {/* Subtle Primary Background Accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center relative z-10">
            
            {/* Left Side: Visual & Video Trigger */}
            <div className="lg:w-1/2 w-full relative">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white">
                <div className="relative h-[350px] md:h-[500px] overflow-hidden rounded-sm shadow-xl">
                  <img 
                    src={getMediaUrl(aboutData.about_video_thumbnail)} 
                    alt="Our Mission" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  
                  {/* Video Play Button Overlay */}
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-90 group-hover:bg-primary/40 transition-all cursor-pointer">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-25"></div>
                      <a 
                        href={aboutData.about_video_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative w-20 h-20 bg-white text-primary rounded-full flex items-center justify-center shadow-2xl transform transition-transform group-hover:scale-110"
                      >
                        <Play fill="currentColor" size={32} className="ml-1" />
                      </a>
                    </div>
                  </div>

                  {/* Corner Label */}
                  <div className="absolute top-0 left-0 bg-primary text-white px-5 py-2 font-black text-xs uppercase tracking-widest shadow-lg">
                    Since {aboutData.founded_year}
                  </div>
                </div>
              </div>
              
              {/* Secondary Accent box */}
              <div className="absolute -bottom-6 -left-6 bg-secondary p-5 rounded-md shadow-xl hidden md:block">
                 <p className="text-white font-black text-xs uppercase flex items-center gap-2">
                   <ShieldCheck size={18} /> Certified Advocacy
                 </p>
              </div>
            </div>

            {/* Right Side: Content */}
            <div className="lg:w-1/2 w-full">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-primary"></span>
                <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">Our Essence</p>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-[1.05]">
                {aboutData.about_heading}
              </h2>

              <div className="border-l-4 border-secondary pl-6 mb-10">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
                  {aboutData.about_description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="flex items-start gap-4 p-5 border border-gray-100 bg-gray-50/50 rounded-md">
                   <div className="bg-primary/10 p-3 rounded text-primary">
                     <Microscope size={22} />
                   </div>
                   <div>
                     <h4 className="font-black text-gray-900 text-sm uppercase mb-1">Research Led</h4>
                     <p className="text-gray-500 text-xs leading-tight font-bold">UICC certified oncology insights.</p>
                   </div>
                </div>
                <div className="flex items-start gap-4 p-5 border border-gray-100 bg-gray-50/50 rounded-md">
                   <div className="bg-secondary/10 p-3 rounded text-secondary">
                     <Award size={22} />
                   </div>
                   <div>
                     <h4 className="font-black text-gray-900 text-sm uppercase mb-1">Global Impact</h4>
                     <p className="text-gray-500 text-xs leading-tight font-bold">Collaborating with WHO partners.</p>
                   </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <Link 
                  to="/about" 
                  className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-sm font-black flex items-center justify-center gap-3 hover:bg-gray-900 transition-all shadow-xl shadow-primary/20"
                >
                  Read Our Story <ArrowRight size={20} />
                </Link>
                <Link 
                  to="/contact" 
                  className="text-gray-900 font-black uppercase text-xs tracking-widest flex items-center gap-2 group mx-auto sm:mx-0"
                >
                  Ask Question 
                  <span className="w-10 h-10 rounded-full border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </div>
            </div>

          </div>

          {/* Outline Accents - Corner pieces for "stylish" look */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

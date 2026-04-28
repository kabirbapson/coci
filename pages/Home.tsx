
import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import Services from '../components/Services';
import MissionVision from '../components/MissionVision';
import NewsSection from '../components/NewsSection';
import VideoSection from '../components/VideoSection';
import CampaignSection from '../components/CampaignSection';
import GallerySection from '../components/GallerySection';
import HomeFAQSection from '../components/HomeFAQSection';
import { Link } from 'react-router-dom';
import { Heart, Zap, Users, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const tickerItems = [
    "Breast Cancer Awareness",
    "Radiotherapy Access Advocacy",
    "Early Detection Saves Lives",
    "HPV Vaccination Programs",
    "Prostate Cancer Screening",
    "Community Health Support",
    "Oncology Research Excellence",
    "Breaking Cultural Myths"
  ];

  return (
    <div className="animate-fade-in">
      <Hero />
      
      {/* Awareness Ticker - Compact version with primary BG */}
      <div className="bg-primary text-white py-3 overflow-hidden relative border-y border-white/5 shadow-lg">
        <div className="animate-marquee-seamless whitespace-nowrap gap-8 font-extrabold uppercase tracking-widest text-[10px] sm:text-xs">
          {/* Double content for seamless looping */}
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="awareness-item flex items-center gap-4">
              <Zap size={12} className="text-secondary fill-secondary" />
              <span className="cursor-default transition-all duration-300">
                {item}
              </span>
              <span className="text-white/20 text-lg font-light ml-2 select-none">/</span>
            </div>
          ))}
        </div>
        
        {/* Subtle gradients at edges */}
        <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none"></div>
      </div>

      <AboutSection />
      
      <MissionVision />

      <Services />

      <NewsSection />

      <CampaignSection />

      <VideoSection />

      <GallerySection />

      <HomeFAQSection />

      {/* Redesigned Compact CTA Section (Primary Color Focused) */}
      <section className="py-8 bg-white relative">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-16 border-4 border-primary rounded-xl overflow-hidden group shadow-2xl bg-primary text-white">
            
            {/* Background Decorative Accents */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-white"></span>
                <p className="text-white font-black uppercase text-[10px] tracking-[0.3em]">Immediate Action</p>
                <span className="h-px w-8 bg-white"></span>
              </div>

              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-10 leading-tight">
                Ready to Support <span className="text-secondary underline decoration-white/30 decoration-4 underline-offset-8">Our Mission?</span>
              </h2>

              <div className="flex flex-wrap justify-center gap-5">
                <Link to="/contact" className="w-full sm:w-auto bg-white text-primary px-10 py-5 rounded-sm font-black flex items-center justify-center gap-3 hover:bg-secondary hover:text-white transition-all shadow-xl group/btn">
                  Join our team <Users size={20} className="group-hover/btn:scale-110 transition-transform" />
                </Link>
                <Link to="/donate" className="w-full sm:w-auto bg-secondary text-white border-2 border-white/20 px-10 py-5 rounded-sm font-black flex items-center justify-center gap-3 hover:bg-white hover:text-primary transition-all shadow-xl">
                  Donate Now <Heart size={20} fill="currentColor" />
                </Link>
              </div>
            </div>

            {/* White Corner Accents for Contrast */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white/40 rounded-tl-sm pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white/40 rounded-br-sm pointer-events-none"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

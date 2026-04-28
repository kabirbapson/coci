
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Activity, Radio, Landmark, GraduationCap, ArrowUpRight, ShieldCheck, Microscope, HeartPulse, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Activity size={18} />,
    title: 'Awareness Hub',
    desc: 'Early detection in breast, cervical, and prostate cancers via local clinics.',
    path: '/awareness',
    color: 'text-primary'
  },
  {
    icon: <Landmark size={18} />,
    title: 'Partnerships',
    desc: 'Strategic collaborations to enhance national oncology infrastructure.',
    path: '/initiatives',
    color: 'text-secondary'
  },
  {
    icon: <Radio size={18} />,
    title: 'Radiotherapy',
    desc: 'Funding for linear accelerators to eliminate luxury wait-times.',
    path: '/coffc',
    color: 'text-primary'
  },
  {
    icon: <GraduationCap size={18} />,
    title: 'Education',
    desc: 'Addressing myths and sensitizing grassroots through local outreach.',
    path: '/awareness',
    color: 'text-secondary'
  },
  {
    icon: <Microscope size={18} />,
    title: 'Early Detection',
    desc: 'Mobile screening units for hard-to-reach nomadic populations.',
    path: '/initiatives',
    color: 'text-primary'
  },
  {
    icon: <ShieldCheck size={18} />,
    title: 'Advocacy',
    desc: 'Advocating for equitable cancer care standards at the legislative level.',
    path: '/about',
    color: 'text-secondary'
  }
];

const Services: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = useCallback((index: number) => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.offsetWidth / (window.innerWidth > 1024 ? 4 : window.innerWidth > 768 ? 2 : 1.2);
      scrollRef.current.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % services.length;
      scroll(nextIndex);
    }, 2500); // Fast interval: 2.5 seconds
    return () => clearInterval(timer);
  }, [activeIndex, scroll]);

  return (
    <section className="py-6 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* System Design Container - Reduced Padding */}
        <div className="relative p-4 md:p-8 border-2 border-primary/20 rounded-xl overflow-hidden bg-gray-50/20 shadow-sm group">
          
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>

          <div className="relative z-10">
            {/* Compact Header Module */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="h-px w-6 bg-primary"></span>
                  <p className="text-primary font-black uppercase text-[9px] tracking-[0.2em]">Our Solutions</p>
                </div>
                <h2 className="text-xl md:text-2xl font-black text-gray-900 leading-tight uppercase tracking-tighter">
                  Our <span className="text-primary underline decoration-secondary/30 decoration-4 underline-offset-4">Services.</span>
                </h2>
              </div>
              <div className="flex items-center gap-2">
                 <Zap size={14} className="text-primary animate-pulse" />
                 <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Rapid Response Pipeline</p>
              </div>
            </div>

            {/* Sliding Services Feed */}
            <div className="relative">
              <div 
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide py-2"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {services.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex-shrink-0 w-[80%] sm:w-[calc(50%-10px)] lg:w-[calc(25%-12px)] snap-center"
                  >
                    <Link 
                      to={item.path} 
                      className="group/card block relative bg-white border border-primary/10 p-5 rounded-lg transition-all duration-300 hover:border-primary hover:shadow-xl h-full"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-10 h-10 rounded-md bg-gray-50 flex items-center justify-center border border-gray-100 transition-all duration-300 ${item.color} group-hover/card:bg-primary group-hover/card:text-white group-hover/card:border-primary`}>
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-gray-900 uppercase tracking-tighter leading-tight group-hover/card:text-primary transition-colors">
                            {item.title}
                          </h4>
                        </div>
                      </div>

                      <p className="text-[11px] text-gray-500 font-bold leading-relaxed mb-6 border-l-2 border-gray-100 pl-3 group-hover/card:border-primary transition-colors line-clamp-2">
                        {item.desc}
                      </p>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                        <span className="text-[8px] font-black text-primary uppercase tracking-widest opacity-40 group-hover/card:opacity-100">
                          Access Intel
                        </span>
                        <ArrowUpRight size={12} className="text-primary transform group-hover/card:translate-x-1 group-hover/card:-translate-y-1 transition-transform" />
                      </div>

                      <div className="absolute bottom-2 right-2 text-gray-100 font-black text-2xl select-none group-hover/card:text-primary/5 -z-10">
                        0{idx + 1}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Progress Indicators */}
              <div className="flex items-center gap-3 mt-6">
                <div className="flex gap-1.5">
                  {services.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => scroll(idx)}
                      className={`h-1 transition-all duration-500 rounded-full ${
                        activeIndex === idx ? 'w-6 bg-primary' : 'w-2 bg-primary/10 hover:bg-primary/30'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest ml-auto">
                  Auto-Syncing Solutions
                </span>
              </div>
            </div>
          </div>

          {/* System Design Corner Accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default Services;

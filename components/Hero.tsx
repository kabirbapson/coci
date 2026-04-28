
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, HeartPulse, ChevronLeft, ChevronRight } from 'lucide-react';
import { BASE_URL } from '../api';
import { useSliderData } from '../App';

interface SlideData {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  btn1: string;
  btn1_dest: string;
  btn2: string;
  btn2_dest: string;
}

const Hero: React.FC = () => {
  const initialSliderItems = useSliderData();
  const [slides, setSlides] = useState<SlideData[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Map the initial data immediately when it's available from context
  useEffect(() => {
    if (initialSliderItems && initialSliderItems.length > 0) {
      const mappedSlides = initialSliderItems.map((item, index) => ({
        image: item.image,
        title: item.heading,
        subtitle: item.toptext,
        description: item.description,
        accent: index % 2 === 0 ? "text-primary" : "text-secondary",
        btn1: item.left_button_text,
        btn1_dest: item.left_button_dest,
        btn2: item.right_button_text,
        btn2_dest: item.right_button_dest
      }));
      setSlides(mappedSlides);
    } else {
      // Fallback static data if no sliders are returned
      setSlides([
        {
          image: `${BASE_URL}/api/assets/slide/1.jpg`,
          title: "Fighting Cancer, Saving Lives Together.",
          subtitle: "Pioneering Cancer Care & Awareness",
          description: "Dedicated to radical disruption of the healthcare system for better cancer care, raising awareness, and supporting patients through their toughest journeys.",
          accent: "text-primary",
          btn1: "Support the Cause",
          btn1_dest: "/donate",
          btn2: "Learn Our Mission",
          btn2_dest: "/about"
        }
      ]);
    }
  }, [initialSliderItems]);

  const nextSlide = useCallback(() => {
    if (isAnimating || slides.length === 0) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 800);
  }, [isAnimating, slides.length]);

  const prevSlide = useCallback(() => {
    if (isAnimating || slides.length === 0) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 800);
  }, [isAnimating, slides.length]);

  useEffect(() => {
    if (slides.length > 1) {
      const timer = setInterval(nextSlide, 7000);
      return () => clearInterval(timer);
    }
  }, [nextSlide, slides.length]);

  // If slides aren't ready yet, show a clean placeholder based on the fallback state set in useEffect
  if (slides.length === 0) {
    return (
      <section className="relative h-[90vh] bg-gray-950 flex items-center justify-center">
        <div className="animate-pulse text-white/20 font-black text-4xl uppercase tracking-tighter">CallOffCancer</div>
      </section>
    );
  }

  return (
    <section className="relative h-[90vh] overflow-hidden bg-gray-950 flex items-center">
      {/* Background Layer with Transitions */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-out transform ${
              index === currentSlide 
              ? 'opacity-100 scale-105 translate-x-0' 
              : 'opacity-0 scale-110 translate-x-10'
            }`}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover opacity-40 select-none pointer-events-none"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-${
                  index === 0 ? '1579154235602-3c3600f7cc3d' : index === 1 ? '1576091160550-2173dba999ef' : '1519494026892-80bbd2d6fd0d'
                }?auto=format&fit=crop&q=80&w=2000`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-transparent to-transparent"></div>
          </div>
        ))}
      </div>

      {/* Side Navigation Buttons */}
      <button 
        onClick={prevSlide} 
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/10 bg-white/5 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all backdrop-blur-sm group shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
      </button>
      <button 
        onClick={nextSlide} 
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/10 bg-white/5 text-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all backdrop-blur-sm group shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
      </button>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Main Text Content */}
          <div className="lg:col-span-8">
            <div className={`inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-md mb-8 border border-white/10 overflow-hidden transition-all duration-700 transform ${isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <ShieldCheck size={18} className="text-secondary" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">
                {slides[currentSlide].subtitle}
              </span>
            </div>
            
            <h1 className={`text-5xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight transition-all duration-700 delay-100 transform ${isAnimating ? 'opacity-0 translate-x-12' : 'opacity-100 translate-x-0'}`}>
              {slides[currentSlide].title.split(', ').map((part, i) => (
                <React.Fragment key={i}>
                  {i === 1 ? <span className={slides[currentSlide].accent}>{part}</span> : part}
                  {i === 0 && slides[currentSlide].title.includes(', ') ? <br /> : ''}
                </React.Fragment>
              ))}
            </h1>

            <p className={`text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl transition-all duration-700 delay-200 transform ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              {slides[currentSlide].description}
            </p>

            <div className={`flex flex-wrap gap-5 transition-all duration-700 delay-300 transform ${isAnimating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}`}>
              <Link 
                to={slides[currentSlide].btn1_dest} 
                className="bg-primary text-white px-8 py-4 rounded-lg font-black flex items-center gap-3 hover:bg-opacity-90 transition-all transform hover:-translate-y-1 shadow-2xl shadow-primary/20"
              >
                {slides[currentSlide].btn1} <HeartPulse size={20} />
              </Link>
              <Link 
                to={slides[currentSlide].btn2_dest} 
                className="bg-white/5 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-lg font-black flex items-center gap-3 hover:bg-white/10 transition-all"
              >
                {slides[currentSlide].btn2} <ArrowRight size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Info Sidebar */}
          <div className={`hidden lg:block lg:col-span-4 space-y-6 transition-all duration-700 delay-500 transform ${isAnimating ? 'opacity-0 translate-x-12' : 'opacity-100 translate-x-0'}`}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-all group">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/20 rounded-lg text-primary">
                  <HeartPulse size={24} />
                </div>
                <h4 className="text-white font-bold">5000+ Lives</h4>
              </div>
              <p className="text-gray-400 text-sm">Impacted through our early detection and screening programs across Nigeria.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-all group">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-secondary/20 rounded-lg text-secondary">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="text-white font-bold">20+ Partnerships</h4>
              </div>
              <p className="text-gray-400 text-sm">Strategic collaborations with global health institutions and clinics.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Indicators (Dots) */}
      <div className="absolute bottom-12 right-4 lg:right-12 z-20 flex flex-col gap-3">
        {slides.map((_, i) => (
          <button 
            key={i}
            onClick={() => {
              if (currentSlide === i || isAnimating) return;
              setIsAnimating(true);
              setCurrentSlide(i);
              setTimeout(() => setIsAnimating(false), 800);
            }}
            className={`h-1.5 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-12 bg-primary' : 'w-4 bg-white/20 hover:bg-white/40'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

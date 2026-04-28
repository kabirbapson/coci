
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Minus, 
  ArrowRight, 
  HelpCircle,
  Loader2
} from 'lucide-react';
import { fetchFAQs } from '../api';
import { FAQItem } from '../types';

const HomeFAQSection: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<number | null>(null);

  useEffect(() => {
    const loadFaqs = async () => {
      try {
        const data = await fetchFAQs();
        setFaqs(data.slice(0, 5));
      } catch (error) {
        console.error("Failed to load FAQs for homepage", error);
      } finally {
        setLoading(false);
      }
    };
    loadFaqs();
  }, []);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center bg-white">
        <Loader2 className="text-primary animate-spin mb-4" size={32} />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Loading Intel...</p>
      </div>
    );
  }

  if (faqs.length === 0) return null;

  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        <div className="relative p-5 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-gray-50/20">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start relative z-10">
            {/* Left Header Area */}
            <div className="lg:w-1/3 w-full">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-primary"></span>
                <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">Intel Hub</p>
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-[1.05]">
                Common <span className="text-primary underline decoration-secondary/30 decoration-8 underline-offset-8">Inquiries.</span>
              </h2>

              <p className="text-lg text-gray-600 font-medium leading-relaxed mb-10 italic">
                "Finding clarity in the fight against cancer. We decrypt the complex questions of care and advocacy."
              </p>

              <Link 
                to="/faq" 
                className="w-full sm:w-auto bg-gray-900 text-white px-10 py-5 rounded-sm font-black flex items-center justify-center gap-3 hover:bg-primary transition-all shadow-xl"
              >
                View All FAQs <ArrowRight size={20} />
              </Link>
            </div>

            {/* Right Accordion Area */}
            <div className="lg:w-2/3 w-full space-y-4">
              {faqs.map((faq) => (
                <div 
                  key={faq.id} 
                  className={`border-2 rounded-lg transition-all duration-300 overflow-hidden ${openId === faq.id ? 'border-primary bg-white shadow-xl' : 'border-primary/5 bg-white/50 hover:border-primary/20'}`}
                >
                  <button 
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-10 h-10 rounded-sm flex items-center justify-center transition-all ${openId === faq.id ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
                        <HelpCircle size={18} />
                      </div>
                      <h4 className="text-sm md:text-base font-black text-gray-900 uppercase tracking-tighter leading-tight">
                        {faq.questions}
                      </h4>
                    </div>
                    <div className={`p-1 rounded-full transition-all duration-300 ${openId === faq.id ? 'rotate-180 bg-primary text-white' : 'text-primary'}`}>
                      {openId === faq.id ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </button>
                  
                  <div className={`transition-all duration-500 ease-in-out ${openId === faq.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="p-8 pt-0 border-t border-primary/10">
                      <p className="text-sm md:text-base text-gray-600 font-bold leading-relaxed border-l-4 border-primary pl-6 py-2 italic mt-4">
                        {faq.answers}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Outline Accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default HomeFAQSection;

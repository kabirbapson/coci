
import React, { useState, useEffect } from 'react';
import { fetchFAQs } from '../api';
import { FAQItem } from '../types';
import { 
  HelpCircle, 
  ChevronDown, 
  MessageSquare, 
  Search, 
  ArrowRight, 
  Zap, 
  ShieldCheck,
  Plus,
  Minus,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [openId, setOpenId] = useState<number | null>(null);

  useEffect(() => {
    const loadFaqs = async () => {
      setLoading(true);
      const data = await fetchFAQs();
      setFaqs(data);
      setLoading(false);
    };
    loadFaqs();
  }, []);

  const filteredFaqs = faqs.filter(faq => 
    faq.questions.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answers.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="animate-fade-in bg-white pt-10 pb-20">
      {/* 1. HERO HEADER */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-12">
        <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
          
          <div className="flex flex-col lg:flex-row gap-12 items-center relative z-10">
            <div className="lg:w-3/5">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-12 bg-secondary"></span>
                <p className="text-secondary font-black uppercase text-xs tracking-[0.4em]">Knowledge Base</p>
              </div>
              <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1] tracking-tighter uppercase">
                Frequently Asked <br />
                <span className="text-primary underline decoration-white/10 decoration-8 underline-offset-8">Questions.</span>
              </h1>
              <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed max-w-xl border-l-4 border-primary pl-8 italic">
                "Decrypting our mission. Providing clarity on cancer care, advocacy, and how you can support the radical disruption of health inequities."
              </p>
            </div>

            <div className="lg:w-2/5 w-full">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white shadow-2xl overflow-hidden">
                <div className="p-8 bg-gray-50 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary/10 text-primary flex items-center justify-center rounded-sm border border-primary/20 mb-6">
                    <HelpCircle size={32} />
                  </div>
                  <h3 className="text-gray-900 font-black uppercase tracking-tighter text-xl mb-4">Search Intel</h3>
                  <div className="relative w-full">
                    <input 
                      type="text" 
                      placeholder="Type your question..." 
                      className="w-full pl-10 pr-4 py-4 bg-white border-2 border-primary/10 rounded focus:border-primary outline-none text-sm font-bold transition-all text-gray-900"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Frame Accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-white/20 rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-white/20 rounded-br-sm pointer-events-none"></div>
        </div>
      </section>

      {/* 2. FAQ CONTENT */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main FAQ List */}
          <div className="lg:col-span-8">
            <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl bg-white shadow-sm overflow-hidden group min-h-[500px]">
              {/* Decorative Corner */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
              
              {loading ? (
                <div className="flex flex-col items-center justify-center py-32 gap-4">
                  <Loader2 size={40} className="text-primary animate-spin" />
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Accessing Archives...</p>
                </div>
              ) : filteredFaqs.length === 0 ? (
                <div className="text-center py-32">
                  <p className="text-gray-400 font-black uppercase tracking-widest text-lg">No Intel Found Matching "{searchTerm}"</p>
                  <button onClick={() => setSearchTerm('')} className="mt-4 text-primary font-black uppercase text-xs tracking-widest underline">Reset Search</button>
                </div>
              ) : (
                <div className="space-y-6 relative z-10">
                  {filteredFaqs.map((faq) => (
                    <div 
                      key={faq.id} 
                      className={`border-2 rounded-lg transition-all duration-300 overflow-hidden ${openId === faq.id ? 'border-primary bg-primary/5' : 'border-gray-50 bg-white hover:border-primary/20'}`}
                    >
                      <button 
                        onClick={() => toggleAccordion(faq.id)}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <div className="flex items-center gap-6">
                          <span className={`w-8 h-8 rounded-sm flex items-center justify-center font-black text-[10px] transition-all ${openId === faq.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                            {faq.id < 10 ? `0${faq.id}` : faq.id}
                          </span>
                          <h4 className="text-sm md:text-base font-black text-gray-900 uppercase tracking-tighter leading-tight">
                            {faq.questions}
                          </h4>
                        </div>
                        <div className={`p-1 rounded-full transition-transform duration-300 ${openId === faq.id ? 'rotate-180 bg-primary text-white' : 'text-primary'}`}>
                          {openId === faq.id ? <Minus size={20} /> : <Plus size={20} />}
                        </div>
                      </button>
                      
                      <div className={`transition-all duration-300 ease-in-out ${openId === faq.id ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="p-8 pt-0 border-t border-primary/10">
                          <p className="text-sm md:text-base text-gray-600 font-bold leading-relaxed border-l-4 border-primary pl-6 py-2 italic">
                            {faq.answers}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Modules */}
          <aside className="lg:col-span-4 space-y-12">
            
            {/* Direct Support Module */}
            <div className="relative p-10 border-2 border-secondary/20 rounded-xl bg-gray-900 text-white shadow-2xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-secondary rounded-tr-sm pointer-events-none"></div>
              
              <h3 className="text-xl font-black uppercase tracking-widest mb-10 text-secondary flex items-center gap-3">
                <MessageSquare size={20} /> Still Confused?
              </h3>
              
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-relaxed mb-10 italic">
                "Our rapid response desk is available 24/7 to provide clinical guidance and mission intelligence."
              </p>
              
              <div className="space-y-6 mb-12">
                <div className="flex gap-4 p-4 bg-white/5 rounded border border-white/5 group hover:border-secondary transition-all">
                  <div className="text-secondary"><Zap size={20} /></div>
                  <div>
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Response Time</h5>
                    <p className="text-xs font-black uppercase">Under 12 Hours</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-white/5 rounded border border-white/5 group hover:border-primary transition-all">
                  <div className="text-primary"><ShieldCheck size={20} /></div>
                  <div>
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Encryption</h5>
                    <p className="text-xs font-black uppercase">Clinically Secure</p>
                  </div>
                </div>
              </div>

              <Link 
                to="/contact" 
                className="w-full block py-5 bg-primary text-white text-center rounded-sm font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-white hover:text-gray-900 transition-all"
              >
                Open Communications Hub
              </Link>
            </div>

            {/* Support the Mission Widget */}
            <div className="relative p-10 border-2 border-primary/20 rounded-xl bg-white shadow-sm overflow-hidden text-center group">
               <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
               <div className="w-16 h-16 bg-primary text-white mx-auto rounded-full flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform">
                  <Zap size={24} className="fill-white" />
               </div>
               <h4 className="text-lg font-black text-gray-900 uppercase tracking-tighter mb-4">Direct Impact</h4>
               <p className="text-[10px] font-bold text-gray-400 uppercase leading-relaxed mb-10">
                 Fueling radical transparency and equitable healthcare across Nigeria.
               </p>
               <Link 
                to="/donate" 
                className="inline-flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest group/link"
               >
                 Transmit Support <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
               </Link>
            </div>

          </aside>
        </div>
      </section>

      {/* FOOTER MESSAGE */}
      <section className="bg-white border-y border-gray-100 py-20 mt-24 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter mb-6 leading-tight">
               "Clarity is the first step toward <br /> <span className="text-primary italic underline decoration-secondary/20 underline-offset-8">Defeating Ignorance.</span>"
            </h2>
            <div className="flex justify-center gap-3">
               <div className="h-0.5 w-16 bg-primary"></div>
               <div className="h-0.5 w-16 bg-secondary"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default FAQ;

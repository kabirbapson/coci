
import React from 'react';
// Added Link import from react-router-dom
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, ArrowRight } from 'lucide-react';
import { useSiteData } from '../App';

const Contact: React.FC = () => {
  const siteData = useSiteData();

  return (
    <div className="animate-fade-in bg-white pt-10">
      {/* Header Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
             <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
             <div className="relative z-10 max-w-4xl">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-px w-10 bg-secondary"></span>
                  <p className="text-secondary font-black uppercase text-xs tracking-[0.3em]">Communication Hub</p>
                </div>
                <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.05]">
                  Get in <span className="text-primary underline decoration-white/20 decoration-8 underline-offset-8">Touch.</span>
                </h1>
                <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed italic border-l-4 border-secondary pl-8">
                  "Whether you're seeking advice, want to get involved, or need support, our team is standing by for you."
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Main Content: Info & Form */}
      <section className="py-12 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-8">
               <div className="relative p-10 border-2 border-primary/20 rounded-xl bg-gray-50 group hover:border-primary transition-all">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-14 h-14 bg-primary/10 text-primary flex items-center justify-center rounded border border-primary/20">
                       <MapPin size={28} />
                    </div>
                    <div>
                       <h4 className="font-black text-gray-900 uppercase tracking-tighter text-xl">Headquarters</h4>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Global Operations</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-gray-600 leading-relaxed uppercase">
                    {siteData?.address || 'Block C15 Flat 3, Aviation Village Estate, Airport Road Abuja, Nigeria'}
                  </p>
               </div>

               <div className="relative p-10 border-2 border-secondary/20 rounded-xl bg-gray-50 group hover:border-secondary transition-all">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-14 h-14 bg-secondary/10 text-secondary flex items-center justify-center rounded border border-secondary/20">
                       <MessageSquare size={28} />
                    </div>
                    <div>
                       <h4 className="font-black text-gray-900 uppercase tracking-tighter text-xl">Direct Lines</h4>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">24/7 Response Desk</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                     <p className="text-lg font-black text-primary tracking-widest">{siteData?.phone || '+234 906 4212 536'}</p>
                     <p className="text-sm font-bold text-gray-500 lowercase">{siteData?.email || 'info@calloffcancer.org'}</p>
                  </div>
               </div>

               <div className="relative p-10 border-2 border-primary/10 rounded-xl bg-white shadow-sm overflow-hidden">
                  <div className="flex items-center gap-4 mb-6">
                    <Clock size={20} className="text-primary" />
                    <h5 className="font-black text-[10px] uppercase tracking-widest text-gray-900">Working Hours</h5>
                  </div>
                  <p className="text-xs font-bold text-gray-500 uppercase leading-relaxed">Monday — Saturday<br />8AM to 4PM (WAT)</p>
               </div>
            </div>

            {/* Right: Interactive Form */}
            <div className="lg:col-span-7">
               <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl bg-white shadow-2xl">
                  {/* Form Corner Accents */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-sm"></div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-sm"></div>

                  <div className="mb-12">
                     <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">Send a Message</h3>
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">We typically respond within 12 clinical hours.</p>
                  </div>

                  <form className="space-y-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black uppercase tracking-widest text-gray-900">Full Name</label>
                           <input type="text" className="w-full bg-gray-50 border-b-2 border-gray-100 px-0 py-3 focus:outline-none focus:border-primary transition-all font-bold text-sm" placeholder="e.g. Michael Chen" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black uppercase tracking-widest text-gray-900">Email Address</label>
                           <input type="email" className="w-full bg-gray-50 border-b-2 border-gray-100 px-0 py-3 focus:outline-none focus:border-primary transition-all font-bold text-sm" placeholder="e.g. michael@example.com" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-900">Subject Of Inquiry</label>
                        <select className="w-full bg-gray-50 border-b-2 border-gray-100 px-0 py-3 focus:outline-none focus:border-primary transition-all font-bold text-sm uppercase tracking-wider">
                           <option>Enquiry</option>
                           <option>General Support</option>
                           <option>Partnership Proposal</option>
                          </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-900">Your Message</label>
                        <textarea rows={5} className="w-full bg-gray-50 border-b-2 border-gray-100 px-0 py-3 focus:outline-none focus:border-primary transition-all font-bold text-sm" placeholder="Describe your request in detail..."></textarea>
                     </div>
                     
                     <button className="w-full bg-primary text-white py-6 rounded-sm font-black uppercase text-[10px] tracking-[0.3em] shadow-xl shadow-primary/20 hover:bg-gray-900 transition-all flex items-center justify-center gap-3 group/btn">
                        Transmit Message <Send size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                     </button>
                  </form>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Global Support Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
           <div className="flex flex-col md:flex-row items-center justify-between p-12 border-4 border-double border-primary/20 rounded-xl bg-white gap-8">
              <div className="flex items-center gap-6">
                 <Globe className="text-secondary" size={40} />
                 <div>
                    <h4 className="font-black text-gray-900 uppercase tracking-tighter">Global Impact Support</h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Connect with our international advocacy partners.</p>
                 </div>
              </div>
              <Link to="/about" className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest group/link">
                 Learn about our network <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

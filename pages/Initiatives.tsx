import React from 'react';
import { Target, Users, MapPin, Radio, HeartPulse, Microscope, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Initiatives: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white pt-10">
      {/* Header Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-20 border-4 border-secondary rounded-xl bg-gray-50 text-gray-900 overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
             <div className="relative z-10 max-w-4xl">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-px w-10 bg-primary"></span>
                  <p className="text-primary font-black uppercase text-xs tracking-[0.3em]">Implementation Pipeline</p>
                </div>
                <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.05]">
                  Strategic <span className="text-secondary underline decoration-primary/20 decoration-8 underline-offset-8">Interventions.</span>
                </h1>
                <p className="text-lg md:text-2xl text-gray-500 font-medium leading-relaxed italic border-l-4 border-primary pl-8">
                  "Taking the lead in profiling solutions during radical healthcare disruption, prioritizing access for every citizen."
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Initiative One: Mobile Clinic */}
      <section className="py-12 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-white">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
               <div className="lg:w-1/2 w-full order-2 lg:order-1">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <span className="h-px w-8 bg-primary"></span>
                    <p className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">Priority One</p>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
                    Mobile Clinic & <span className="text-secondary">Early Screening.</span>
                  </h2>
                  <p className="text-lg text-gray-600 font-medium leading-relaxed mb-8">
                    Our mobile clinic initiative brings mammography and HPV testing to rural and hard-to-reach nomadic communities across Nigeria, ensuring no woman is left behind due to geographical or economic barriers.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-md">
                       <div className="text-primary mt-1"><MapPin size={24} /></div>
                       <div>
                          <h5 className="font-black text-xs uppercase tracking-widest text-gray-900 mb-1">Focus Regions</h5>
                          <p className="text-[10px] font-bold text-gray-400 uppercase">Northern Nigeria & Remote Settlements</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-md">
                       <div className="text-secondary mt-1"><Users size={24} /></div>
                       <div>
                          <h5 className="font-black text-xs uppercase tracking-widest text-gray-900 mb-1">Impact Goal</h5>
                          <p className="text-[10px] font-bold text-gray-400 uppercase">5,000+ Screenings Annually</p>
                       </div>
                    </div>
                  </div>

                  <Link to="/contact" className="inline-flex items-center gap-3 text-primary font-black uppercase text-[10px] tracking-[0.3em] group/link">
                    Support this project <ArrowRight size={16} className="group-hover/link:translate-x-2 transition-transform" />
                  </Link>
               </div>

               <div className="lg:w-1/2 w-full order-1 lg:order-2">
                  <div className="relative border-4 border-primary p-2 rounded-md bg-white">
                    <div className="relative aspect-video overflow-hidden rounded-sm shadow-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1576086213369-97a306dca664?auto=format&fit=crop&q=80&w=1200" 
                        alt="Mobile Clinic" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-primary text-white px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">Active Outreach</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Initiative Two: Radiotherapy */}
      <section className="py-12 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-6 md:p-16 border-2 border-secondary/20 rounded-xl overflow-hidden group shadow-sm bg-gray-900 text-white">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
               <div className="lg:w-1/2 w-full">
                  <div className="relative border-4 border-secondary p-2 rounded-md bg-white/10 backdrop-blur-md">
                    <div className="relative aspect-video overflow-hidden rounded-sm shadow-xl">
                      <img 
                        src="https://images.unsplash.com/photo-1586773860418-d37222d8fce2?auto=format&fit=crop&q=80&w=1200" 
                        alt="Radiotherapy Access" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                      />
                      <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/40 transition-all"></div>
                    </div>
                  </div>
               </div>

               <div className="lg:w-1/2 w-full">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <span className="h-px w-8 bg-secondary"></span>
                    <p className="text-secondary font-black uppercase text-[10px] tracking-[0.2em]">Priority Two</p>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
                    Radiotherapy <span className="text-primary">Access Project.</span>
                  </h2>
                  <p className="text-lg text-gray-400 font-medium leading-relaxed mb-10">
                    Funding for the acquisition of advanced linear accelerators for regional hospitals to slash waiting times from months to days, making life-saving treatment a fundamental right.
                  </p>
                  
                  <div className="space-y-4 mb-10">
                     {[
                       'Subsidizing treatment for indigent patients',
                       'Bridging financial gaps with donor-led grants',
                       'Advocating for local accelerator maintenance',
                       'Slashing critical wait-times by 70%'
                     ].map((point, i) => (
                       <div key={i} className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-white/60">
                         <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                            <CheckCircle size={14} />
                         </div>
                         {point}
                       </div>
                     ))}
                  </div>

                  <Link to="/donate" className="bg-primary text-white px-10 py-5 rounded-sm font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-white hover:text-primary transition-all">Support Access Project</Link>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Alliances */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
           <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="h-px w-8 bg-primary"></span>
                <p className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">Global Network</p>
                <span className="h-px w-8 bg-primary"></span>
              </div>
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Strategic <span className="text-secondary">Alliances.</span></h2>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: <Microscope className="text-primary" />, label: 'Research Units' },
                { icon: <HeartPulse className="text-secondary" />, label: 'Local Clinics' },
                { icon: <Radio className="text-primary" />, label: 'Oncology Centers' },
                { icon: <Users className="text-secondary" />, label: 'CSO Coalitions' }
              ].map((item, i) => (
                <div key={i} className="p-10 border-2 border-gray-50 rounded-xl bg-white flex flex-col items-center text-center group hover:border-primary transition-all">
                   <div className="mb-4 transform group-hover:scale-110 transition-transform">{item.icon}</div>
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-900">{item.label}</h4>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Initiatives;
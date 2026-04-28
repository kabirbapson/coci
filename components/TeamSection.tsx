import React from 'react';
import { Users, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';

const members = [
  { name: 'Dr. Sarah Jenkins', role: 'Head of Research', bio: 'Specialist in oncology genomics and clinical trials.' },
  { name: 'Michael Chen', role: 'Clinical Director', bio: 'Expert in radiotherapy protocols and patient safety.' },
  { name: 'Elena Rodriguez', role: 'Patient Advocacy', bio: 'Championing the voices of survivors across Africa.' },
  { name: 'David Okoro', role: 'Community Outreach', bio: 'Bridging health gaps in underserved regional dialects.' }
];

const TeamSection: React.FC = () => {
  return (
    <section className="py-8 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        
        {/* Main Content Outline Wrapper - Matching AboutSection Aesthetic */}
        <div className="relative p-5 md:p-12 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-gray-50/20">
          
          {/* Subtle Primary Background Accents */}
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/5 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10">
            {/* Header Area - Reduced sizes */}
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-primary"></span>
                <p className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">The Stewards</p>
                <span className="h-px w-8 bg-primary"></span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight">
                Our <span className="text-primary underline decoration-secondary/30 decoration-4 underline-offset-4">Team.</span>
              </h2>
              <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed italic">
                A collective of medical experts, advocates, and survivors leading our mission.
              </p>
            </div>

            {/* Team Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {members.map((member, i) => (
                <div key={i} className="group/member flex flex-col items-center">
                  {/* Circular Image Container with Double Solid Frame */}
                  <div className="relative mb-6 transition-transform duration-500 group-hover/member:-translate-y-2">
                    {/* Double Solid Outer Frame */}
                    <div className="rounded-full border-[6px] border-double border-primary p-1.5 transition-colors group-hover/member:border-secondary">
                      <div className="w-36 h-36 md:w-40 md:h-40 rounded-full border-2 border-primary/20 overflow-hidden relative shadow-inner">
                        <img 
                          src={`https://picsum.photos/seed/${member.name}/400/400`} 
                          alt={member.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/member:scale-110" 
                        />
                        <div className="absolute inset-0 bg-primary/5 group-hover/member:bg-transparent transition-all"></div>
                      </div>
                    </div>

                    {/* Floating Icon Badge */}
                    <div className="absolute bottom-1 right-1 bg-secondary text-white p-2 rounded-full shadow-lg border-2 border-white opacity-0 group-hover/member:opacity-100 transition-all scale-75 group-hover/member:scale-100 z-20">
                       <ShieldCheck size={16} />
                    </div>
                  </div>

                  <h4 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-1 group-hover/member:text-primary transition-colors text-center">
                    {member.name}
                  </h4>
                  <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-3 flex items-center gap-1.5 justify-center">
                    <Award size={10} className="text-secondary" /> {member.role}
                  </p>
                  
                  <div className="w-10 h-0.5 bg-gray-200 mb-3 group-hover/member:w-16 group-hover/member:bg-primary transition-all duration-500"></div>
                  
                  <p className="text-[10px] text-gray-500 font-bold leading-relaxed text-center px-2 line-clamp-2">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Join CTA - Reduced padding */}
            <div className="mt-12 pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <Users size={18} />
                  </div>
                  <div>
                    <h5 className="font-black text-gray-900 text-[10px] uppercase tracking-widest text-left">Global Network</h5>
                    <p className="text-gray-500 text-[9px] font-bold text-left">Collaborating with 45+ expert institutions.</p>
                  </div>
               </div>
               <button className="bg-gray-900 text-white px-6 py-3 rounded-sm font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-primary transition-all shadow-xl">
                 Join Our Collective <ArrowRight size={16} />
               </button>
            </div>
          </div>

          {/* Outline Accents - Corner pieces matching AboutSection */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
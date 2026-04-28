
import React, { useEffect, useState } from 'react';
import { fetchTeam } from '../api';
import { TeamMember } from '../types';
import { 
  Twitter, 
  Linkedin, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Award, 
  ArrowRight,
  UserCheck,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Team: React.FC = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTeam = async () => {
      setLoading(true);
      const data = await fetchTeam();
      setTeam(data);
      setLoading(false);
    };
    loadTeam();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-white gap-4">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Loading Our Team...</p>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20 pt-10">
      
      {/* 1. HERO SECTION */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-12">
        <div className="relative p-6 md:p-14 border-4 border-primary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
          
          <div className="flex flex-col lg:flex-row gap-10 items-center relative z-10">
            <div className="lg:w-3/5">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-10 bg-secondary"></span>
                <p className="text-secondary font-black uppercase text-[10px] tracking-[0.3em]">Our People</p>
              </div>
              <h1 className="text-3xl md:text-5xl font-black mb-6 leading-[1.1] tracking-tighter uppercase">
                Meet our <br />
                <span className="text-primary underline decoration-white/10 decoration-8 underline-offset-8">Dedicated Team.</span>
              </h1>
              <p className="text-base md:text-lg text-gray-400 font-medium leading-relaxed max-w-xl border-l-4 border-primary pl-6 italic">
                "Our team is here to make sure everyone can get the cancer care they need, no matter where they live."
              </p>
            </div>

            <div className="lg:w-2/5 w-full">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white/5 backdrop-blur-md">
                 <div className="relative aspect-video overflow-hidden rounded-sm bg-primary/10 flex items-center justify-center">
                    <UserCheck size={80} className="text-primary opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                       <p className="text-[9px] font-black uppercase tracking-widest text-primary mb-1">Total Team Members</p>
                       <p className="text-2xl font-black">{team.length} Active Staff</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          {/* Frame Accents */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-white/20 rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-white/20 rounded-br-sm pointer-events-none"></div>
        </div>
      </section>

      {/* 2. TEAM GRID */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="space-y-12">
          {team.map((member, idx) => (
            <div 
              key={member.id} 
              className={`relative p-6 md:p-10 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-white transition-all hover:border-primary/50 ${idx % 2 !== 0 ? 'bg-gray-50/30' : ''}`}
            >
              {/* Frame Accents */}
              <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>

              <div className={`flex flex-col gap-10 lg:gap-16 items-center relative z-10 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                
                {/* Visual Half - Circle inside a Square Frame */}
                <div className="lg:w-2/5 w-full flex justify-center relative">
                  <div className="relative border-4 border-primary p-6 rounded-md bg-white w-full max-w-[320px]">
                    <div className="relative aspect-square overflow-hidden rounded-full border-4 border-gray-50 shadow-xl">
                      <img 
                        src={member.picture} 
                        alt={member.fullname} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                        onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${member.id}/600/600`; }}
                      />
                    </div>
                    {/* Role Label */}
                    <div className="absolute -top-3 -right-3 bg-primary text-white px-4 py-1.5 font-black text-[10px] uppercase tracking-widest shadow-lg">
                      {member.role}
                    </div>
                  </div>
                  
                  {/* Floating Contact Card */}
                  <div className={`absolute -bottom-4 bg-secondary p-4 rounded-md shadow-lg hidden md:block ${idx % 2 !== 0 ? '-left-4' : '-right-4'}`}>
                     <div className="flex gap-4 text-white">
                        {member.twitter && <a href={`https://twitter.com/${member.twitter}`} target="_blank" className="hover:text-gray-900 transition-colors"><Twitter size={18} /></a>}
                        {member.linkdin && <a href={member.linkdin} target="_blank" className="hover:text-gray-900 transition-colors"><Linkedin size={18} /></a>}
                        <a href={`mailto:${member.email}`} className="hover:text-gray-900 transition-colors"><Mail size={18} /></a>
                     </div>
                  </div>
                </div>

                {/* Content Half */}
                <div className="lg:w-3/5 w-full">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <span className="h-px w-8 bg-primary"></span>
                    <p className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">Team Member</p>
                  </div>

                  <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-6 leading-[1.1] uppercase tracking-tighter">
                    {member.fullname.split(' ').map((p, i) => (
                       <span key={i}>{i === 1 ? <span className="text-primary underline decoration-secondary/30 decoration-4 underline-offset-4 block md:inline">{p}.</span> : p + ' '}</span>
                    ))}
                  </h2>

                  <div className="border-l-4 border-secondary pl-6 mb-8">
                    <p className="text-base md:text-lg text-gray-700 font-black uppercase tracking-tight leading-relaxed italic">
                      {member.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="flex items-start gap-3 p-4 border border-gray-100 bg-gray-50/50 rounded-md">
                       <div className="bg-primary/10 p-2 rounded text-primary">
                         <ShieldCheck size={20} />
                       </div>
                       <div>
                         <h4 className="font-black text-gray-900 text-[9px] uppercase mb-0.5 tracking-widest">Our Duty</h4>
                         <p className="text-gray-500 text-[8px] font-bold uppercase">Safe and Honest Care</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 border border-gray-100 bg-gray-50/50 rounded-md">
                       <div className="bg-secondary/10 p-2 rounded text-secondary">
                         <Award size={20} />
                       </div>
                       <div>
                         <h4 className="font-black text-gray-900 text-[9px] uppercase mb-0.5 tracking-widest">Expertise</h4>
                         <p className="text-gray-500 text-[8px] font-bold uppercase">High Standards</p>
                       </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    <Link 
                      to="/contact" 
                      className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-sm font-black flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest hover:bg-gray-900 transition-all shadow-lg"
                    >
                      Contact Us <ArrowRight size={18} />
                    </Link>
                    <div className="flex items-center gap-3 text-gray-900 font-black uppercase text-[10px] tracking-widest">
                       <Phone size={14} className="text-secondary" /> {member.phone}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CTA FOOTER */}
      <section className="bg-white border-y border-gray-100 py-16 mt-20 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4 leading-tight">
               "Built on our foundation of <br /> <span className="text-primary italic underline decoration-secondary/20 underline-offset-8">Strong Commitment.</span>"
            </h2>
            <div className="flex justify-center gap-3 mb-8">
               <div className="h-0.5 w-12 bg-primary"></div>
               <div className="h-0.5 w-12 bg-secondary"></div>
            </div>
            <Link to="/donate" className="inline-flex items-center gap-2 bg-secondary text-white px-10 py-4 rounded-sm font-black uppercase text-[10px] tracking-widest hover:bg-gray-900 transition-all shadow-lg">
               Send a Donation <Heart size={14} className="fill-white" />
            </Link>
         </div>
      </section>

    </div>
  );
};

export default Team;

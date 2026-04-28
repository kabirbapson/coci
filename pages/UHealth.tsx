
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Stethoscope, ArrowRight } from 'lucide-react';

const UHealth: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white pt-10 pb-20">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
             <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-3 mb-6">
                  <span className="h-px w-10 bg-secondary"></span>
                  <p className="text-secondary font-black uppercase text-xs tracking-[0.3em]">Partnership</p>
                </div>
                <h1 className="text-4xl md:text-6xl font-black mb-6 leading-[1.05] uppercase tracking-tighter">
                  Call Off Cancer x <span className="text-primary">UHealth</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed italic border-l-4 border-secondary pl-8">
                  A strategic collaboration to increase access to early detection, specialist referrals, and cancer care pathways across the region.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Collaboration Overview */}
      <section className="py-12">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-black text-gray-900 uppercase mb-4">What's the partnership about?</h2>
              <p className="text-gray-600 mb-6">
                Call Off Cancer and UHealth have joined forces to close gaps in the cancer care pathway. By combining our community networks and advocacy with UHealth's clinical expertise and facilities, we will deliver targeted screening campaigns, rapid referral networks, and clinician training aimed at reducing late-stage diagnoses.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <li className="flex items-start gap-3">
                  <Stethoscope className="text-primary mt-1" />
                  <div>
                    <strong className="block font-black">Clinical Pathways</strong>
                    Rapid referral routes from community screening to specialist care.
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Users className="text-primary mt-1" />
                  <div>
                    <strong className="block font-black">Community Reach</strong>
                    Mobile screening days and awareness drives in high-need areas.
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Heart className="text-primary mt-1" />
                  <div>
                    <strong className="block font-black">Patient Support</strong>
                    Navigation services for patients to access treatment and financial counselling.
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="mt-1 text-primary"><path d="M12 2v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <div>
                    <strong className="block font-black">Training & Research</strong>
                    Joint clinician workshops and data-driven evaluation of early detection strategies.
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <div className="p-8 bg-gray-50 border border-primary/10 rounded-xl shadow-sm">
                <h3 className="text-xl font-black text-gray-900 mb-4">Impact to date</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-lg text-center">
                    <p className="text-3xl font-black text-primary">1,200+</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Screenings completed</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg text-center">
                    <p className="text-3xl font-black text-primary">320</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Referrals made</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg text-center">
                    <p className="text-3xl font-black text-primary">45</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Clinicians trained</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg text-center">
                    <p className="text-3xl font-black text-primary">Ongoing</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Research evaluation</p>
                  </div>
                </div>

                <blockquote className="mt-6 text-sm text-gray-600 italic border-l-4 border-primary pl-4">
                  "Our collaboration with UHealth is enabling faster access to diagnosis and treatment for patients who would otherwise face critical delays." — Call Off Cancer Clinical Lead
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to get involved */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h3 className="text-2xl font-black text-gray-900 mb-4">How you can help</h3>
          <p className="text-gray-600 mb-6">Support the partnership by donating, volunteering at screening days, or referring patients. Every action helps remove barriers to timely cancer care.</p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link to="/donate" className="bg-primary text-white px-8 py-4 rounded-sm font-black text-[12px] uppercase tracking-[0.2em] shadow-md">Donate</Link>
            <Link to="/contact" className="border-2 border-primary text-primary px-8 py-4 rounded-sm font-black text-[12px] uppercase tracking-[0.2em]">Contact Us</Link>
            <Link to="/initiatives" className="text-sm text-gray-600 flex items-center gap-2 underline">Learn about initiatives <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
           <Heart size={48} className="text-primary mx-auto mb-6 animate-pulse" fill="currentColor" />
           <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">Join the movement</h3>
           <p className="max-w-2xl mx-auto text-sm font-medium text-gray-600 leading-relaxed mb-8">
             Together with UHealth we are building faster routes to care and measurable outcomes. Help us scale this model to more communities.
           </p>
           <Link to="/donate" className="bg-primary text-white px-12 py-5 rounded-sm font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-gray-900 transition-all">
             Support the Partnership
           </Link>
        </div>
      </section>
    </div>
  );
};

export default UHealth;

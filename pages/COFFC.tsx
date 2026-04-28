
import React from 'react';
import { Radio, Heart, Activity, Globe } from 'lucide-react';

const COFFC: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <section className="bg-primary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-8">The COffC Initiative</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Pioneering the cure through clinical research, radiotherapy access, and strategic healthcare investment.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Clinical Excellence</h2>
              <h3 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">The Precision of Radio-Oncology</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Ensuring that life-saving radiotherapy is not a luxury, but a fundamental right for every patient across Nigeria. 
                We focus on wait-time reduction and treatment subsidies to bridge the gap.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <Radio className="text-primary mb-4" size={32} />
                  <h4 className="font-bold text-lg mb-2">Wait-time Reduction</h4>
                  <p className="text-sm text-gray-500">Advocating for local accelerators to slash months of waiting to mere days.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <Heart className="text-secondary mb-4" size={32} />
                  <h4 className="font-bold text-lg mb-2">Treatment Subsidies</h4>
                  <p className="text-sm text-gray-500">Bridging financial gaps through our donor-led grants for indigent patients.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1579154391219-4824e4d54699?auto=format&fit=crop&q=80&w=1000" alt="Radiotherapy" className="rounded-3xl shadow-2xl" />
              <div className="absolute -top-10 -left-10 bg-white p-10 rounded-2xl shadow-xl border border-gray-100 hidden md:block">
                 <p className="text-4xl font-black text-primary">"Precision"</p>
                 <p className="text-gray-500 font-bold">in Oncology</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { val: '2000+', label: 'Women Reached', sub: 'Breast Health Screening' },
              { val: '1000+', label: 'Cervical Screening', sub: 'Successful HPV Testing' },
              { val: '5000+', label: 'Prevention Education', sub: 'Grassroot Sensitization' },
              { val: '45+', label: 'Partnerships', sub: 'Global Institutions' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-black text-primary mb-4">{stat.val}</div>
                <div className="text-xl font-bold mb-2">{stat.label}</div>
                <div className="text-gray-500 text-sm">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Approach */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-20 items-center">
               <div className="lg:w-1/2">
                  <img src="https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?auto=format&fit=crop&q=80&w=1000" alt="Education" className="rounded-2xl shadow-lg" />
               </div>
               <div className="lg:w-1/2">
                  <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Strategic Outreach</h2>
                  <h3 className="text-4xl font-extrabold text-gray-900 mb-8">Arewa Cancer Control Coalition</h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    A group of passionate CSOs across Northern Nigeria tackling cancer deaths by reaching indigent communities in local dialects tailored to their needs. 
                    From Ruga Outreach to nomadic settlements, we bring healthcare to the edge.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-4">
                      <Globe className="text-secondary flex-shrink-0 mt-1" size={20} />
                      <div>
                        <span className="font-bold text-gray-900 block">Nomadic Outreach</span>
                        <span className="text-gray-500 text-sm">Intervening in health inequities ravaging nomadic pastoralist communities.</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <Activity className="text-primary flex-shrink-0 mt-1" size={20} />
                      <div>
                        <span className="font-bold text-gray-900 block">Region-Specific dialect</span>
                        <span className="text-gray-500 text-sm">Tailoring education to the understanding of uneducated and disease-ravaged areas.</span>
                      </div>
                    </li>
                  </ul>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default COFFC;

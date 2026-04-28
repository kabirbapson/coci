
import React from 'react';
import { Shield, Lock, Eye, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white pt-10 pb-32">
      {/* Header Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-12">
        <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
          <div className="relative z-10 max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-white mb-10 text-[10px] font-black uppercase tracking-[0.3em] transition-colors group">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Safety
            </Link>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-secondary"></span>
              <p className="text-secondary font-black uppercase text-xs tracking-[0.3em]">Compliance & Trust</p>
            </div>
            <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.05] uppercase tracking-tighter">
              Privacy <span className="text-primary underline decoration-white/10 decoration-8 underline-offset-8">Policy.</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed italic border-l-4 border-primary pl-8">
              "Radical transparency extends to how we protect your data. We safeguard your information with the same rigor we apply to oncology advocacy."
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative p-8 md:p-16 border-2 border-primary/20 rounded-xl bg-white shadow-sm overflow-hidden">
          <div className="prose prose-xl max-w-none text-gray-700 font-medium leading-[1.8] relative z-10 space-y-12">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-b border-gray-100 pb-16">
              <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-100">
                <Shield size={40} className="text-primary mx-auto mb-4" />
                <h3 className="text-lg font-black uppercase text-gray-900 mb-2">Data Integrity</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Secured at every stage</p>
              </div>
              <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-100">
                <Lock size={40} className="text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-black uppercase text-gray-900 mb-2">Encryption</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Industry standard protection</p>
              </div>
              <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-100">
                <Eye size={40} className="text-primary mx-auto mb-4" />
                <h3 className="text-lg font-black uppercase text-gray-900 mb-2">Transparency</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">No hidden processing</p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-primary w-fit pb-2">Information We Collect</h2>
              <p>
                CallOffCancer Initiative collects minimal information necessary to facilitate donations, communicate mission updates, and manage volunteer activities. This includes names, email addresses, and phone numbers voluntarily provided through our communication hub.
              </p>

              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-primary w-fit pb-2">How We Use Your Data</h2>
              <p>
                Your data is exclusively used to:
              </p>
              <ul className="list-disc pl-8 space-y-2">
                <li>Process life-saving donations securely via Paystack.</li>
                <li>Transmit intelligence briefings regarding our radiotherapy access projects.</li>
                <li>Coordinate local outreach and clinical missions.</li>
                <li>Analyze website traffic to improve the accessibility of oncology resources.</li>
              </ul>

              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-primary w-fit pb-2">Data Sharing & Third Parties</h2>
              <p>
                We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you (such as payment processors), so long as those parties agree to keep this information confidential.
              </p>

              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-primary w-fit pb-2">Your Rights</h2>
              <p>
                You have the right to request access to the personal data we hold about you, to correct inaccuracies, and to request the deletion of your data from our systems. Contact our communication hub at info@calloffcancer.org for any privacy-related requests.
              </p>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary rounded-tr-sm pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-primary rounded-bl-sm pointer-events-none"></div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;

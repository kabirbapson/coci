
import React from 'react';
import { Gavel, CheckCircle, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsConditions: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white pt-10 pb-32">
      {/* Header Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-12">
        <div className="relative p-10 md:p-20 border-4 border-secondary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
          <div className="relative z-10 max-w-4xl">
            <Link to="/" className="inline-flex items-center gap-2 text-secondary hover:text-white mb-10 text-[10px] font-black uppercase tracking-[0.3em] transition-colors group">
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Mission
            </Link>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-primary"></span>
              <p className="text-primary font-black uppercase text-xs tracking-[0.3em]">Legal Framework</p>
            </div>
            <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.05] uppercase tracking-tighter">
              Terms & <span className="text-secondary underline decoration-white/10 decoration-8 underline-offset-8">Conditions.</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed italic border-l-4 border-secondary pl-8">
              "Our operations are guided by a commitment to clinical integrity and legal accountability. These terms ensure our mutual safety."
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative p-8 md:p-16 border-2 border-secondary/20 rounded-xl bg-white shadow-sm overflow-hidden">
          <div className="prose prose-xl max-w-none text-gray-700 font-medium leading-[1.8] relative z-10 space-y-12">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-b border-gray-100 pb-16">
              <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-100">
                <Gavel size={40} className="text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-black uppercase text-gray-900 mb-2">Agreement</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Mutual understanding</p>
              </div>
              <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-100">
                <CheckCircle size={40} className="text-primary mx-auto mb-4" />
                <h3 className="text-lg font-black uppercase text-gray-900 mb-2">Usage</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Proper use of resources</p>
              </div>
              <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-100">
                <AlertTriangle size={40} className="text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-black uppercase text-gray-900 mb-2">Liability</h3>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Fair limitations</p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-secondary w-fit pb-2">Acceptance of Terms</h2>
              <p>
                By accessing and using the CallOffCancer Initiative website, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please refrain from using our services.
              </p>

              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-secondary w-fit pb-2">Clinical Information Disclaimer</h2>
              <p>
                The information provided on this website is for awareness and educational purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health providers with any questions you may have regarding a medical condition.
              </p>

              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-secondary w-fit pb-2">Donation Policy</h2>
              <p>
                All donations made to CallOffCancer Initiative are voluntary and non-refundable. We use secure payment gateways to process transactions. You represent that you have the legal right to use any credit card or other payment method used in connection with any donation.
              </p>

              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter border-b-2 border-secondary w-fit pb-2">Intellectual Property</h2>
              <p>
                The content, organization, graphics, design, and other matters related to the site are protected under applicable copyrights and other proprietary laws. The copying, redistribution, use, or publication of any such matters or any part of the site is strictly prohibited without our express written permission.
              </p>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-secondary rounded-tr-sm pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-secondary rounded-bl-sm pointer-events-none"></div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;

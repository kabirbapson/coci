
import React, { useState } from 'react';
import { Heart, ShieldCheck, CreditCard, Gift, ArrowRight, CheckCircle, Zap, User, Mail, Phone, Lock } from 'lucide-react';
import { useSiteData } from '../App';

declare const PaystackPop: any;

const Donate: React.FC = () => {
  const siteData = useSiteData();
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState<string>('');
  const [details, setDetails] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);

  const presets = ['5000', '10000', '25000', '50000'];

  const handleStepOneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      alert('Please enter a valid amount.');
      return;
    }
    setStep(2);
  };

  const handlePaystackPayment = () => {
    if (!details.name || !details.email || !details.phone) {
      alert('Please fill in all details.');
      return;
    }

    setLoading(true);

    const handler = PaystackPop.setup({
      key: 'pk_test_d303f8f84422e70e9b6a70a89d718b99839356d2', // This is a public test key. Replace with live key in production.
      email: details.email,
      amount: Number(amount) * 100, // Paystack works in Kobo
      currency: 'NGN',
      metadata: {
        custom_fields: [
          {
            display_name: "Full Name",
            variable_name: "full_name",
            value: details.name
          },
          {
            display_name: "Phone Number",
            variable_name: "phone_number",
            value: details.phone
          }
        ]
      },
      callback: function (response: any) {
        setLoading(false);
        alert('Payment successful! Reference: ' + response.reference);
        // Reset form
        setStep(1);
        setAmount('');
        setDetails({ name: '', email: '', phone: '' });
      },
      onClose: function () {
        setLoading(false);
      }
    });

    handler.openIframe();
  };

  return (
    <div className="animate-fade-in bg-white pt-10 pb-32">
      {/* Header Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-primary text-white overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="relative z-10 max-w-4xl text-center mx-auto">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-white"></span>
                <p className="text-white font-black uppercase text-xs tracking-[0.3em]">Direct Solidarity</p>
                <span className="h-px w-10 bg-white"></span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.05] uppercase tracking-tighter">
                Save a <span className="text-secondary underline decoration-white/30 decoration-8 underline-offset-8">Life.</span>
              </h1>
              <p className="text-lg md:text-2xl text-white/70 font-medium leading-relaxed max-w-2xl mx-auto italic">
                "Your donation directly funds critical diagnostics, treatment, and community awareness missions in Nigeria."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Donation Flow */}
      <section className="py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left: Process Description */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="sticky top-32 space-y-8">
                <div className="relative p-10 border-2 border-primary/20 rounded-xl bg-gray-50">
                  <h4 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-8 border-b-2 border-primary w-fit pb-2">Impact Pathways</h4>
                  <ul className="space-y-6">
                    {[
                      '100% gift allocation to clinical missions',
                      'Radiotherapy access for indigent patients',
                      'Early detection screenings for rural women',
                      'Absolute financial transparency reports'
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <CheckCircle size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-gray-600 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-8 bg-primary/5 rounded-xl border border-primary/10">
                   <div className="flex items-center gap-3 mb-4 text-primary">
                      <Lock size={20} />
                      <span className="font-black text-xs uppercase tracking-widest">Secure Payments</span>
                   </div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase leading-relaxed">
                     Our payment systems are processed securely via Paystack. Your financial safety is our top priority.
                   </p>
                </div>
              </div>
            </div>

            {/* Right: The Form Hub */}
            <div className="lg:col-span-7">
              <div className="relative bg-white border-2 border-primary rounded-xl overflow-hidden shadow-2xl">
                {/* Step Indicator */}
                <div className="flex border-b border-gray-100">
                  <div className={`flex-1 py-4 text-center font-black text-[10px] uppercase tracking-widest transition-colors ${step === 1 ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400'}`}>01. Amount</div>
                  <div className={`flex-1 py-4 text-center font-black text-[10px] uppercase tracking-widest transition-colors ${step === 2 ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400'}`}>02. Details</div>
                </div>

                <div className="p-8 md:p-16">
                  {step === 1 ? (
                    <form onSubmit={handleStepOneSubmit} className="space-y-10">
                      <div>
                        <div className="flex items-center gap-3 mb-6">
                          <Zap size={20} className="text-primary fill-primary/10" />
                          <h4 className="text-xl font-black uppercase tracking-widest text-gray-900">Select Amount (₦)</h4>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                          {presets.map(p => (
                            <button 
                              key={p} 
                              type="button"
                              onClick={() => setAmount(p)}
                              className={`py-5 rounded-sm font-black text-sm transition-all uppercase tracking-widest border-2 ${amount === p ? 'bg-primary border-primary text-white shadow-xl' : 'border-gray-100 text-gray-400 hover:border-primary/40'}`}
                            >
                              ₦{Number(p).toLocaleString()}
                            </button>
                          ))}
                        </div>
                        <div className="relative group">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Or Enter Custom Amount</label>
                          <div className="relative">
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl font-black text-gray-300">₦</span>
                            <input 
                              type="number" 
                              className="w-full bg-transparent border-b-4 border-gray-100 pl-10 py-4 focus:outline-none focus:border-primary transition-all font-black text-4xl text-gray-900" 
                              placeholder="0.00"
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="w-full bg-primary text-white py-6 rounded-sm font-black uppercase text-[12px] tracking-[0.3em] shadow-2xl hover:bg-gray-900 transition-all flex items-center justify-center gap-3 group"
                      >
                        Continue <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-10">
                      <div>
                        <div className="flex items-center gap-3 mb-6">
                          <User size={20} className="text-primary" />
                          <h4 className="text-xl font-black uppercase tracking-widest text-gray-900">Personal Information</h4>
                        </div>
                        <div className="space-y-6">
                          <div className="relative">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Full Name</label>
                            <input 
                              type="text" 
                              className="w-full bg-gray-50 border-b-2 border-gray-100 px-4 py-4 focus:outline-none focus:border-primary transition-all font-bold text-gray-900" 
                              placeholder="John Doe"
                              value={details.name}
                              onChange={(e) => setDetails({...details, name: e.target.value})}
                            />
                          </div>
                          <div className="relative">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Email Address</label>
                            <input 
                              type="email" 
                              className="w-full bg-gray-50 border-b-2 border-gray-100 px-4 py-4 focus:outline-none focus:border-primary transition-all font-bold text-gray-900" 
                              placeholder="john@example.com"
                              value={details.email}
                              onChange={(e) => setDetails({...details, email: e.target.value})}
                            />
                          </div>
                          <div className="relative">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Phone Number</label>
                            <input 
                              type="tel" 
                              className="w-full bg-gray-50 border-b-2 border-gray-100 px-4 py-4 focus:outline-none focus:border-primary transition-all font-bold text-gray-900" 
                              placeholder="080 000 0000"
                              value={details.phone}
                              onChange={(e) => setDetails({...details, phone: e.target.value})}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <button 
                          onClick={handlePaystackPayment}
                          disabled={loading}
                          className="w-full bg-secondary text-white py-6 rounded-sm font-black uppercase text-[12px] tracking-[0.3em] shadow-2xl hover:bg-gray-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                          {loading ? 'Processing...' : `Donate ₦${Number(amount).toLocaleString()}`}
                        </button>
                        <button 
                          onClick={() => setStep(1)}
                          className="w-full py-4 text-gray-400 font-black uppercase text-[10px] tracking-widest hover:text-primary transition-colors"
                        >
                          Go Back To Amount
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Simplified Trust Banner */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center text-center">
           <ShieldCheck size={40} className="text-secondary mb-6" />
           <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-4">Secured Mission Funding</h3>
           <p className="max-w-xl text-xs font-bold text-gray-400 uppercase leading-relaxed tracking-wider">
             Call Off Cancer Initiative ensures every kobo is accounted for. We prioritize regional oncology access and radical clinical transparency.
           </p>
        </div>
      </section>
    </div>
  );
};

export default Donate;

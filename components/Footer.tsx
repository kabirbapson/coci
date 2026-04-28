
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Heart, ArrowRight } from 'lucide-react';
import { useSiteData } from '../App';

const Footer: React.FC = () => {
  const siteData = useSiteData();

  return (
    <footer className="relative bg-primary overflow-hidden text-white mt-16">
      {/* Double Snake Base Lines */}
      <div className="absolute top-0 left-0 w-full h-24 -translate-y-24 pointer-events-none z-30 flex flex-col justify-end pb-8">
        <div className="space-y-3">
          {/* Snake Line Group 1 */}
          <svg className="w-full h-4 overflow-visible" preserveAspectRatio="none" viewBox="0 0 1200 40" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,20 C150,45 300,-5 450,20 C600,45 750,-5 900,20 C1050,45 1200,20 Z"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M0,28 C150,53 300,3 450,28 C600,53 750,3 900,28 C1050,53 1200,28 Z"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="opacity-40"
            />
          </svg>
          
          {/* Snake Line Group 2 */}
          <svg className="w-full h-4 overflow-visible" preserveAspectRatio="none" viewBox="0 0 1200 40" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0,20 C150,-5 300,45 450,20 C600,-5 750,45 900,20 C1050,-5 1200,20 Z"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M0,12 C150,-13 300,37 450,12 C600,-13 750,37 900,12 C1050,-13 1200,12 Z"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="opacity-40"
            />
          </svg>
        </div>
      </div>

      {/* Ocean Wave Animation Top */}
      <div className="absolute top-0 left-0 w-full rotate-180 -translate-y-full transform z-0">
        <svg className="waves" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
          <defs>
            <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
          </defs>
          <g className="parallax">
            <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(189, 6, 164, 0.7)" />
            <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(189, 6, 164, 0.5)" />
            <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(189, 6, 164, 0.3)" />
            <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(189, 6, 164, 1)" />
          </g>
        </svg>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 relative z-10">
        
        {/* Main Content Box with Outline Borders */}
        <div className="relative p-8 md:p-16 border-2 border-white/10 rounded-2xl">
          
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-white/40 rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-white/40 rounded-br-sm pointer-events-none"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
            
            {/* Brand Column */}
            <div className="space-y-8">
              <Link to="/" className="flex items-center gap-2 group">
                <img 
                  src={siteData?.light_logo || 'https://arisaladata.com.ng/api/assets/images/light_logo.png'} 
                  alt="Logo" 
                  className="h-10 w-auto brightness-0 invert transition-transform group-hover:scale-105" 
                />
              </Link>
              <div className="flex gap-4">
                {[
                  { icon: <Facebook size={18} />, url: siteData?.facebook },
                  { icon: <Twitter size={18} />, url: siteData?.twitter },
                  { icon: <Instagram size={18} />, url: siteData?.instagram }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.url} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-10 h-10 border border-white/20 rounded-sm flex items-center justify-center hover:bg-white hover:text-primary transition-all text-white/60"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Useful Links */}
            <div>
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="h-[2px] w-4 bg-secondary"></span>
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Directory</h4>
              </div>
              <ul className="space-y-4">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'About Us', path: '/about' },
                  { name: 'News and Media', path: '/awareness' },
                  { name: 'Campaigns', path: '/campaigns' },
                  { name: 'Gallery', path: '/gallery' },
                  { name: 'FAQs', path: '/faq' }
                ].map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-[11px] font-black uppercase tracking-widest text-white/60 hover:text-white flex items-center gap-2 transition-colors group">
                      <ArrowRight size={12} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-secondary" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="h-[2px] w-4 bg-secondary"></span>
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Contact</h4>
              </div>
              <ul className="space-y-6">
                <li className="flex gap-4 items-start">
                  <MapPin size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-[11px] font-bold text-white/70 leading-relaxed uppercase">
                    {siteData?.address || 'Block C15 Flat 3, Aviation Village Estate, Airport Road Abuja'}
                  </span>
                </li>
                <li className="flex gap-4 items-center">
                  <Phone size={18} className="text-secondary flex-shrink-0" />
                  <span className="text-[11px] font-black text-white tracking-widest">
                    {siteData?.phone || '+234 906 4212 536'}
                  </span>
                </li>
                <li className="flex gap-4 items-center">
                  <Mail size={18} className="text-secondary flex-shrink-0" />
                  <span className="text-[11px] font-bold text-white/70 lowercase truncate max-w-[150px]">
                    {siteData?.email || 'info@calloffcancer.org'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Impact Column */}
            <div>
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="h-[2px] w-4 bg-white"></span>
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Impact</h4>
              </div>
              <p className="text-[10px] font-bold text-white/50 uppercase leading-relaxed mb-6">
                Join 10,000+ donors building Nigeria's healthcare future with radical transparency.
              </p>
              <Link 
                to="/donate" 
                className="w-full bg-white text-primary py-4 rounded-sm font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-secondary hover:text-white transition-all shadow-xl group/btn"
              >
                Donate Now <Heart size={14} fill="currentColor" className="group-hover/btn:scale-110 transition-transform" />
              </Link>
            </div>

          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black uppercase tracking-widest text-white/40">
              © {new Date().getFullYear()} {siteData?.site_name}. All rights reserved.
            </p>
            <div className="flex gap-8">
              <Link to="/privacy-policy" className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

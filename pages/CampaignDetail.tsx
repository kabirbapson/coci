
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  TrendingUp, 
  Target, 
  Loader2,
  Tag,
  Share2,
  Clock,
  ArrowRight,
  Copy,
  MessageCircle,
  Facebook,
  Twitter
} from 'lucide-react';
import { fetchCampaignDetail } from '../api';
import { CampaignDetail as CampaignDetailType } from '../types';

const CampaignDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [campaign, setCampaign] = useState<CampaignDetailType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetail = async () => {
      if (!id) return;
      setLoading(true);
      const data = await fetchCampaignDetail(id);
      setCampaign(data);
      
      // SEO Optimization
      if (data) {
        document.title = `${data.title} | Support Our Campaign | CallOffCancer`;
        updateMetaTag('description', data.description);
        updateMetaTag('og:title', data.title);
        updateMetaTag('og:description', data.description);
        updateMetaTag('og:image', data.main_image);
        updateMetaTag('og:url', window.location.href);
        updateMetaTag('twitter:card', 'summary_large_image');
      }

      setLoading(false);
      window.scrollTo(0, 0);
    };
    loadDetail();
  }, [id]);

  const updateMetaTag = (name: string, content: string) => {
    let element = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
    if (!element) {
      element = document.createElement('meta');
      if (name.startsWith('og:')) {
        element.setAttribute('property', name);
      } else {
        element.setAttribute('name', name);
      }
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  const shareUrl = window.location.href;
  const shareTitle = campaign?.title || '';

  const socialLinks = [
    { icon: <Facebook size={16} />, name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, color: '#1877F2' },
    { icon: <Twitter size={16} />, name: 'Twitter', url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`, color: '#1DA1F2' },
    { icon: <MessageCircle size={16} />, name: 'WhatsApp', url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`, color: '#25D366' },
    { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.59 7.59L15.17 6.17L12 9.34L8.83 6.17L7.41 7.59L10.59 10.76L7.41 13.93L8.83 15.35L12 12.18L15.17 15.35L16.59 13.93L13.41 10.76L16.59 7.59Z"/></svg>, name: 'Threads', url: `https://www.threads.net/intent/post?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`, color: '#000000' },
    { icon: <Copy size={16} />, name: 'Copy Link', action: () => { navigator.clipboard.writeText(shareUrl); alert('Link copied to clipboard!'); }, color: '#6366f1' }
  ];

  const SocialShareBar = () => (
    <div className="flex flex-wrap items-center gap-3 py-6">
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mr-2">Help Us Spread The Mission:</p>
      {socialLinks.map((link, idx) => (
        link.action ? (
          <button
            key={idx}
            onClick={link.action}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-100 text-gray-400 hover:text-white transition-all hover:scale-110 shadow-sm"
            style={{ backgroundColor: 'transparent' }}
            title={link.name}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = link.color)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            {link.icon}
          </button>
        ) : (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-100 text-gray-400 hover:text-white transition-all hover:scale-110 shadow-sm"
            style={{ backgroundColor: 'transparent' }}
            title={link.name}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = link.color)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            {link.icon}
          </a>
        )
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] bg-white gap-6">
        <Loader2 size={48} className="text-primary animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Synchronizing Intel Hub...</p>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="py-40 text-center">
        <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-8">Mission Record Not Found</h2>
        <Link to="/campaigns" className="text-primary font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2">
           <ArrowLeft size={16} /> Return to Campaigns
        </Link>
      </div>
    );
  }

  const percent = Math.min(Math.round((parseFloat(campaign.reached_amount) / parseFloat(campaign.target_amount)) * 100), 100);

  return (
    <div className="animate-fade-in bg-white pb-32 pt-10">
      <style>{`
        .dynamic-html-content img { max-width: 100%; height: auto; border-radius: 0.5rem; margin: 1.5rem 0; }
        .dynamic-html-content ul { list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
        .dynamic-html-content ol { list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 1rem; }
        .dynamic-html-content blockquote { border-left: 4px solid var(--secondary); padding-left: 1rem; font-style: italic; color: #4b5563; margin: 1.5rem 0; }
        .dynamic-html-content table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; }
        .dynamic-html-content table td, .dynamic-html-content table th { border: 1px solid #e5e7eb; padding: 0.75rem; }
        .dynamic-html-content h1, .dynamic-html-content h2, .dynamic-html-content h3 { font-weight: 900; color: #111827; margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; }
      `}</style>

      {/* Article-Style Hero Header */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-20">
        <div className="relative p-8 md:p-20 border-2 border-primary/20 rounded-xl overflow-hidden bg-gray-900 text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
          
          <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
            <div className="lg:w-3/5">
              <Link to="/campaigns" className="inline-flex items-center gap-2 text-primary hover:text-white mb-10 text-[10px] font-black uppercase tracking-[0.3em] transition-colors group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Mission Feed
              </Link>
              
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-secondary"></span>
                <p className="text-secondary font-black uppercase text-xs tracking-[0.3em]">{campaign.category_name}</p>
              </div>
              
              <h1 className="text-4xl md:text-7xl font-black mb-10 leading-[1] tracking-tighter uppercase">
                {campaign.title}
              </h1>
              
              <div className="flex flex-wrap gap-8 text-white/50 text-[10px] font-black uppercase tracking-[0.2em] items-center">
                <div className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> {campaign.location}</div>
                <div className="flex items-center gap-2"><Target size={14} className="text-primary" /> {campaign.periority_label} Priority</div>
                <div className="flex items-center gap-2"><ShieldCheck size={14} className="text-primary" /> Verified Mission</div>
              </div>
            </div>

            <div className="lg:w-2/5 w-full">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white/5 backdrop-blur-md shadow-2xl">
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  <img 
                    src={campaign.main_image} 
                    className="w-full h-full object-cover" 
                    alt={campaign.title}
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${campaign.id}/1200/1200`; }}
                  />
                  <div className="absolute top-0 left-0 bg-primary text-white px-5 py-2 font-black text-[10px] uppercase tracking-widest shadow-lg">
                    Mission Media
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-white/20 rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-white/20 rounded-br-sm pointer-events-none"></div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Main Body Column */}
          <div className="lg:col-span-8">
            <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl bg-white shadow-sm overflow-hidden min-h-[500px]">
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
              
              <SocialShareBar />

              <div className="prose prose-xl max-w-none text-gray-700 font-medium leading-[1.8] relative z-10">
                <div className="border-l-4 border-secondary pl-8 py-2 mb-12">
                   <p className="text-xl md:text-2xl font-black text-gray-900 uppercase tracking-tight leading-relaxed italic">
                     {campaign.description}
                   </p>
                </div>

                <div 
                  className="dynamic-html-content space-y-8"
                  dangerouslySetInnerHTML={{ __html: campaign.body }} 
                />
              </div>

              {/* Share & Timeline */}
              <div className="mt-20 pt-12 border-t border-gray-100 relative z-10">
                 <SocialShareBar />
                 <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-4">
                   <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-300">
                     <span>ID: #{campaign.id}</span>
                     <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                     <span>Created: {campaign.created_at.split(' ')[0]}</span>
                   </div>
                 </div>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <aside className="lg:col-span-4 space-y-12">
            
            {/* Fundraising Card */}
            <div className="relative p-10 border-4 border-primary rounded-xl bg-white shadow-2xl group overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
               
               <div className="flex items-center gap-3 mb-10 border-b border-gray-50 pb-6">
                  <TrendingUp size={24} className="text-primary" />
                  <h4 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Campaign Goal</h4>
               </div>

               <div className="space-y-10">
                  <div className="grid grid-cols-2 gap-8">
                     <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Target</p>
                        <p className="text-2xl font-black text-gray-900">₦{Number(campaign.target_amount).toLocaleString()}</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Raised</p>
                        <p className="text-2xl font-black text-primary">₦{Number(campaign.reached_amount).toLocaleString()}</p>
                     </div>
                  </div>

                  <div>
                     <div className="flex justify-between mb-3 font-black text-[10px] uppercase tracking-widest">
                        <span className="text-gray-400">Completion Status</span>
                        <span className="text-primary">{percent}%</span>
                     </div>
                     <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                        <div 
                           className="h-full bg-primary transition-all duration-1000 shadow-[0_0_15px_rgba(189,6,164,0.4)]"
                           style={{ width: `${percent}%` }}
                        ></div>
                     </div>
                  </div>

                  <Link 
                    to="/donate" 
                    className="w-full block bg-primary text-white text-center py-6 rounded-sm font-black uppercase text-[12px] tracking-[0.3em] shadow-2xl hover:bg-gray-900 transition-all active:scale-95"
                  >
                    Donate to this mission <Heart size={16} fill="currentColor" className="inline ml-2" />
                  </Link>
               </div>
            </div>

            {/* Quick Info Block */}
            <div className="relative p-8 border-2 border-primary/20 rounded-xl bg-gray-50 shadow-sm overflow-hidden group">
               <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-sm opacity-20"></div>
               <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white shadow rounded-sm flex items-center justify-center text-primary"><Clock size={18} /></div>
                    <div>
                       <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Verification</h5>
                       <p className="text-xs font-black uppercase text-gray-900">Radical Clinical Integrity</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white shadow rounded-sm flex items-center justify-center text-secondary"><Tag size={18} /></div>
                    <div>
                       <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Classification</h5>
                       <p className="text-xs font-black uppercase text-gray-900">{campaign.category_name} Intervention</p>
                    </div>
                  </div>
               </div>
            </div>

          </aside>
        </div>
      </div>

      {/* Recommended Signal Placeholder */}
      <footer className="mt-40 border-t border-gray-100 bg-[#fcfcfc] py-32">
         <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
            <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-8">Ready to explore more <span className="text-primary italic">Missions?</span></h2>
            <Link to="/campaigns" className="inline-flex items-center gap-3 bg-white border-4 border-primary text-primary px-12 py-5 rounded-sm font-black uppercase text-xs tracking-widest hover:bg-primary hover:text-white transition-all shadow-xl group">
               View Full Mission Feed <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
         </div>
      </footer>
    </div>
  );
};

export default CampaignDetail;

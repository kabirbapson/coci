
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPostBySlug, fetchNewsBySection } from '../api';
import { PostDetail as PostDetailType, NewsItem } from '../types';
import { 
  Calendar, 
  MapPin, 
  User, 
  Clock, 
  ArrowLeft, 
  ArrowRight,
  Share2, 
  Facebook, 
  Twitter, 
  ChevronRight,
  ChevronLeft,
  Heart,
  ShieldCheck,
  Target,
  Loader2,
  Copy,
  MessageCircle
} from 'lucide-react';

const PostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<PostDetailType | null>(null);
  const [recommended, setRecommended] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination for recommended posts
  const [recPage, setRecPage] = useState(1);
  const recPerPage = 4;

  useEffect(() => {
    const loadData = async () => {
      if (slug) {
        setLoading(true);
        try {
          const [postData, recData] = await Promise.all([
            fetchPostBySlug(slug),
            fetchNewsBySection('news-recommended')
          ]);
          setPost(postData);
          setRecommended(recData);

          // SEO Optimization
          if (postData) {
            document.title = `${postData.title} | CallOffCancer Initiative`;
            updateMetaTag('description', postData.description);
            updateMetaTag('og:title', postData.title);
            updateMetaTag('og:description', postData.description);
            updateMetaTag('og:image', postData.main_image);
            updateMetaTag('og:url', window.location.href);
            updateMetaTag('twitter:card', 'summary_large_image');
          }
        } catch (err) {
          console.error("Error loading post data:", err);
        } finally {
          setLoading(false);
          window.scrollTo(0, 0);
        }
      }
    };
    loadData();
  }, [slug]);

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

  const totalRecPages = Math.ceil(recommended.length / recPerPage);
  const currentRecommended = recommended.slice((recPage - 1) * recPerPage, recPage * recPerPage);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    } catch { return dateString; }
  };

  const shareUrl = window.location.href;
  const shareTitle = post?.title || '';

  const socialLinks = [
    { icon: <Facebook size={16} />, name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, color: '#1877F2' },
    { icon: <Twitter size={16} />, name: 'Twitter', url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`, color: '#1DA1F2' },
    { icon: <MessageCircle size={16} />, name: 'WhatsApp', url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`, color: '#25D366' },
    { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM16.59 7.59L15.17 6.17L12 9.34L8.83 6.17L7.41 7.59L10.59 10.76L7.41 13.93L8.83 15.35L12 12.18L15.17 15.35L16.59 13.93L13.41 10.76L16.59 7.59Z"/></svg>, name: 'Threads', url: `https://www.threads.net/intent/post?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`, color: '#000000' },
    { icon: <Copy size={16} />, name: 'Copy Link', action: () => { navigator.clipboard.writeText(shareUrl); alert('Link copied to clipboard!'); }, color: '#6366f1' }
  ];

  const SocialShareBar = () => (
    <div className="flex flex-wrap items-center gap-3 py-6">
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mr-2">Share Intelligence:</p>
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
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Decrypting Intel</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 py-32 text-center">
        <h2 className="text-5xl font-black text-gray-900 mb-8 uppercase tracking-tighter">Transmission Lost</h2>
        <Link to="/awareness" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-sm font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-gray-900 transition-all">
          <ArrowLeft size={16} /> Reconnect to Journal
        </Link>
      </div>
    );
  }

  return (
    <article className="animate-fade-in bg-white pb-32 pt-10">
      <style>{`
        .dynamic-html-content img { max-width: 100%; height: auto; border-radius: 0.5rem; margin: 1.5rem 0; }
        .dynamic-html-content ul { list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
        .dynamic-html-content ol { list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 1rem; }
        .dynamic-html-content blockquote { border-left: 4px solid var(--secondary); padding-left: 1rem; font-style: italic; color: #4b5563; margin: 1.5rem 0; }
        .dynamic-html-content table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; }
        .dynamic-html-content table td, .dynamic-html-content table th { border: 1px solid #e5e7eb; padding: 0.75rem; }
        .dynamic-html-content h1, .dynamic-html-content h2, .dynamic-html-content h3 { font-weight: 900; color: #111827; margin-top: 2rem; margin-bottom: 1rem; text-transform: uppercase; }
      `}</style>
      
      {/* 1. ARTICLE HEADER / HERO */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-20">
        <div className="relative p-8 md:p-20 border-2 border-primary/20 rounded-xl overflow-hidden bg-gray-900 text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50"></div>
          
          <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
            <div className="lg:w-3/5">
              <Link to="/awareness" className="inline-flex items-center gap-2 text-primary hover:text-white mb-10 text-[10px] font-black uppercase tracking-[0.3em] transition-colors group">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to awareness
              </Link>
              
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-secondary"></span>
                <p className="text-secondary font-black uppercase text-xs tracking-[0.3em]">{post.category_name}</p>
              </div>
              
              <h1 className="text-4xl md:text-7xl font-black mb-10 leading-[1] tracking-tighter uppercase">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap gap-8 text-white/50 text-[10px] font-black uppercase tracking-[0.2em] items-center italic">
                <div className="flex items-center gap-2"><Calendar size={14} className="text-primary" /> {formatDate(post.created_at)}</div>
                <div className="flex items-center gap-2"><Clock size={14} className="text-primary" /> Verified Signal</div>
                <div className="flex items-center gap-2"><ShieldCheck size={14} className="text-primary" /> Radical Transparency</div>
              </div>
            </div>

            <div className="lg:w-2/5 w-full">
              <div className="relative border-4 border-primary p-2 rounded-md bg-white/5 backdrop-blur-md">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
                  <img 
                    src={post.main_image} 
                    className="w-full h-full object-cover opacity-80" 
                    alt={post.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute top-0 left-0 bg-primary text-white px-5 py-2 font-black text-[10px] uppercase tracking-widest shadow-lg">
                    Intel Visual
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-white/20 rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-white/20 rounded-br-sm pointer-events-none"></div>
        </div>
      </section>

      {/* 2. MAIN BODY */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-8">
            <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden bg-white shadow-sm group">
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
              
              <SocialShareBar />

              <div className="prose prose-xl max-w-none text-gray-700 font-medium leading-[1.8] relative z-10">
                <div className="border-l-4 border-secondary pl-8 py-2 mb-12">
                   <p className="text-xl md:text-2xl font-black text-gray-900 uppercase tracking-tight leading-relaxed italic">
                     {post.description}
                   </p>
                </div>
                <div 
                  className="dynamic-html-content space-y-8"
                  dangerouslySetInnerHTML={{ __html: post.body }} 
                />
              </div>

              <div className="mt-20 pt-12 border-t border-gray-100 relative z-10">
                 <SocialShareBar />
                 <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-4">
                   <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-300">
                     <span>ID: #{post.id}</span>
                     <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                     <span>Mission: {post.type}</span>
                   </div>
                 </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            {post.type === 'event' && (
              <div className="relative p-10 border-2 border-secondary/20 rounded-xl bg-gray-900 text-white shadow-2xl overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-secondary rounded-tr-sm pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <h3 className="text-xl font-black uppercase tracking-widest mb-10 text-secondary flex items-center gap-3">
                  <Target size={20} /> Event Brief
                </h3>
                <div className="space-y-8 relative z-10">
                  {post.event_host && (
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-secondary/20 rounded flex items-center justify-center text-secondary border border-secondary/30"><User size={20} /></div>
                      <div>
                        <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Lead Entity</p>
                        <p className="text-sm font-black uppercase">{post.event_host}</p>
                      </div>
                    </div>
                  )}
                  {post.event_date && (
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-primary/20 rounded flex items-center justify-center text-primary border border-primary/30"><Calendar size={20} /></div>
                      <div>
                        <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Timeline</p>
                        <p className="text-sm font-black uppercase">{formatDate(post.event_date)}</p>
                      </div>
                    </div>
                  )}
                  {post.event_address && (
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-secondary/20 rounded flex items-center justify-center text-secondary border border-secondary/30"><MapPin size={20} /></div>
                      <div>
                        <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Regional Hub</p>
                        <p className="text-sm font-black uppercase leading-relaxed">{post.event_address}</p>
                      </div>
                    </div>
                  )}
                </div>
                <button className="w-full mt-12 py-5 bg-secondary text-white rounded-sm font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-white hover:text-gray-900 transition-all">
                  Request Invite
                </button>
              </div>
            )}

            <div className="relative p-8 border-2 border-primary/20 rounded-xl bg-white shadow-sm overflow-hidden group">
               <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-sm opacity-20"></div>
               <div className="flex items-start gap-5 mb-8">
                  <div className="w-16 h-16 bg-primary/5 text-primary flex items-center justify-center rounded-sm border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                     <ShieldCheck size={32} />
                  </div>
                  <div>
                    <h5 className="font-black text-gray-900 uppercase tracking-tighter text-lg leading-tight">Clinical Stewardship</h5>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 italic">Verified Mission Journal</p>
                  </div>
               </div>
               <p className="text-[11px] text-gray-500 font-bold uppercase leading-relaxed mb-8 border-l-2 border-primary/30 pl-4">
                 This documentation has been peer-reviewed for oncology advocacy standards and radiotherapy precision guidelines.
               </p>
               <Link to="/about" className="text-primary font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2 group/link">
                 Our Standards <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
               </Link>
            </div>

            <div className="relative p-1 rounded-xl bg-primary shadow-2xl">
               <div className="bg-white p-10 rounded-[12px] text-center overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
                  <Heart size={40} className="text-primary mx-auto mb-6 animate-pulse" />
                  <h4 className="font-black text-gray-900 uppercase tracking-tighter text-xl mb-4">Direct Solidarity</h4>
                  <p className="text-[11px] font-bold text-gray-400 uppercase leading-relaxed mb-10 italic">Your contributions fuel the radical disruption of radiotherapy luxury barriers.</p>
                  <Link to="/donate" className="block w-full bg-primary text-white py-5 rounded-sm font-black uppercase text-[11px] tracking-widest shadow-xl hover:bg-gray-900 transition-all">Support Now</Link>
               </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 3. DYNAMIC RECOMMENDED SECTION */}
      {recommended.length > 0 && (
        <footer className="mt-40 border-t border-gray-100 bg-[#fcfcfc] py-24">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
              <div className="max-w-xl text-center md:text-left">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="h-px w-10 bg-primary"></span>
                  <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">Contextual Insights</p>
                </div>
                <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Recommended <span className="text-primary italic">Signals.</span></h2>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setRecPage(p => Math.max(1, p - 1))}
                  disabled={recPage === 1}
                  className="w-12 h-12 border-2 border-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-30"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Page {recPage} of {totalRecPages}</div>
                <button 
                  onClick={() => setRecPage(p => Math.min(totalRecPages, p + 1))}
                  disabled={recPage === totalRecPages}
                  className="w-12 h-12 border-2 border-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-30"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {currentRecommended.map((item) => (
                <Link key={item.id} to={`/post/${item.slug}`} className="group block">
                  <div className="relative border-2 border-primary/5 p-1 rounded-md bg-white mb-6 group-hover:border-primary transition-all shadow-sm">
                    <div className="aspect-[16/11] overflow-hidden rounded-sm bg-gray-100">
                      <img 
                        src={item.main_image} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-secondary font-black text-[9px] uppercase tracking-widest">{item.category_name}</span>
                    <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase">{formatDate(item.created_at)}</span>
                  </div>
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </footer>
      )}
    </article>
  );
};

export default PostDetail;

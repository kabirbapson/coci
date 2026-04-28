
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, ExternalLink } from 'lucide-react';
import { useNewsData } from '../App';

const NewsSection: React.FC = () => {
  const dynamicNews = useNewsData();

  const newsItems = dynamicNews.length > 0 ? dynamicNews : [];
  const featuredNews = newsItems[0];
  const sideNews = newsItems.slice(1);

  if (newsItems.length === 0) {
    return null;
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateString;
    }
  };

  return (
    <section className="py-12 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        <div className="relative p-5 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-white">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="h-px w-10 bg-primary"></span>
                  <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">Latest Journal</p>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-[1.1]">
                  News and Events
                </h2>
              </div>
              <Link 
                to="/awareness" 
                className="group flex items-center gap-2 text-gray-900 font-black uppercase text-xs tracking-widest"
              >
                Visit Journal
                <span className="w-10 h-10 rounded-full border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <ExternalLink size={16} />
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Featured News */}
              <div className="lg:col-span-6 group/main">
                <Link to={`/post/${featuredNews?.slug}`} className="block">
                  <div className="relative border-4 border-primary p-2 rounded-md bg-white">
                    <div className="relative aspect-square overflow-hidden rounded-sm shadow-lg">
                      <img 
                        src={featuredNews?.main_image} 
                        alt={featuredNews?.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover/main:scale-105"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/1200x1200?text=News+Image'; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                        <div className="flex items-center gap-3 text-white/80 text-xs font-bold uppercase tracking-widest mb-3">
                          <Calendar size={14} className="text-primary" />
                          {formatDate(featuredNews?.created_at)} • {featuredNews?.category_name}
                        </div>
                        <h3 className="text-xl md:text-3xl font-black text-white leading-tight group-hover/main:text-primary transition-colors line-clamp-2">
                          {featuredNews?.title}
                        </h3>
                      </div>
                      <div className="absolute top-0 left-0 bg-primary text-white px-5 py-2 font-black text-xs uppercase tracking-widest shadow-lg">
                        Featured
                      </div>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Sidebar News */}
              <div className="lg:col-span-6 space-y-6">
                {sideNews.map((item, i) => (
                  <Link key={i} to={`/post/${item.slug}`} className="flex gap-6 group cursor-pointer p-4 border border-transparent hover:border-gray-100 hover:bg-gray-50/50 rounded-md transition-all">
                    <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 relative">
                      <div className="absolute inset-0 border-2 border-primary/20 -m-1 rounded-md group-hover:border-primary transition-colors"></div>
                      <img 
                        src={item.main_image} 
                        alt={item.title} 
                        className="w-full h-full object-cover rounded shadow-md" 
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=News'; }}
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-secondary font-black text-[9px] uppercase tracking-widest">{item.category_name}</span>
                        <span className="text-gray-300 text-xs">•</span>
                        <span className="text-gray-400 text-[9px] font-bold uppercase">{formatDate(item.created_at)}</span>
                      </div>
                      <h4 className="text-sm md:text-base font-black text-gray-900 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      <div className="mt-2 flex items-center gap-2 text-primary font-black text-[9px] uppercase transition-opacity">
                        Read More <ArrowRight size={10} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-sm pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-sm pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

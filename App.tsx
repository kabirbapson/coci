
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { fetchSiteDetails, fetchSliders, fetchNewsHome, getMediaUrl } from './api';
import { SiteDetails, SliderItem, NewsItem } from './types';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import COFFC from './pages/COFFC';
import Awareness from './pages/Awareness';
import Initiatives from './pages/Initiatives';
import Campaigns from './pages/Campaigns';
import CampaignDetail from './pages/CampaignDetail';
import UHealth from './pages/UHealth';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Donate from './pages/Donate';
import PostDetail from './pages/PostDetail';
import Team from './pages/Team';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Context for global site data
const SiteContext = createContext<SiteDetails | null>(null);
const SliderContext = createContext<SliderItem[]>([]);
const NewsContext = createContext<NewsItem[]>([]);

export const useSiteData = () => useContext(SiteContext);
export const useSliderData = () => useContext(SliderContext);
export const useNewsData = () => useContext(NewsContext);

// ScrollToTop utility that triggers on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [siteData, setSiteData] = useState<SiteDetails | null>(null);
  const [sliders, setSliders] = useState<SliderItem[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [details, sliderData, newsData] = await Promise.all([
          fetchSiteDetails(),
          fetchSliders(),
          fetchNewsHome()
        ]);

        if (details) {
          setSiteData(details);
          document.documentElement.style.setProperty('--primary', details.system_primary_color);
          document.documentElement.style.setProperty('--secondary', details.system_secondary_color);
          
          // Set favicon
          if (details.favicon) {
            const favicon = document.getElementById('favicon') as HTMLLinkElement;
            if (favicon) {
              favicon.href = getMediaUrl(details.favicon);
            }
          }
        }
        
        if (sliderData) {
          setSliders(sliderData);
        }

        if (newsData) {
          setNews(newsData);
        }
      } catch (error) {
        console.error('Initial data load failed:', error);
      } finally {
        setLoading(false);
      }
    };
    loadInitialData();
  }, []);

  return (
    <SiteContext.Provider value={siteData}>
      <SliderContext.Provider value={sliders}>
        <NewsContext.Provider value={news}>
          <Router>
            <ScrollToTop />
            {loading ? (
              <div className="flex items-center justify-center h-screen bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#bd06a4]"></div>
              </div>
            ) : (
              <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow pt-20">
                  <Routes>
                    <Route index element={<Home />} />
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/coffc" element={<COFFC />} />
                    <Route path="/awareness" element={<Awareness />} />
                    <Route path="/initiatives" element={<Initiatives />} />
                    <Route path="/campaigns" element={<Campaigns />} />
                    <Route path="/uhealth" element={<UHealth />} />
                    <Route path="/campaign/:id" element={<CampaignDetail />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/donate" element={<Donate />} />
                    <Route path="/post/:slug" element={<PostDetail />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-and-conditions" element={<TermsConditions />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            )}
          </Router>
        </NewsContext.Provider>
      </SliderContext.Provider>
    </SiteContext.Provider>
  );
};

export default App;

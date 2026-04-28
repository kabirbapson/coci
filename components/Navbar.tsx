import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { useSiteData } from "../App";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const siteData = useSiteData();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "News and Media", path: "/awareness" },
    { name: "Campaigns", path: "/campaigns" },
    { name: "UHealth", path: "/uhealth" },
    { name: "Team", path: "/team" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/95 shadow-xl py-3 backdrop-blur-md" : "bg-transparent py-6"}`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center">
          {/* Logo Section - Removed border outline */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-1.5 transition-all duration-500 transform group-hover:rotate-3">
              <img
                src={
                  siteData?.light_logo ||
                  "https://arisaladata.com.ng/api/assets/images/light_logo.png"
                }
                alt="Logo"
                className="h-9 w-auto object-contain transition-all"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-6">
            <div
              className={`flex items-center p-1 border-2 border-primary rounded-[10px] transition-all duration-500 text-primary ${scrolled ? "bg-white/50" : "bg-white/10 backdrop-blur-md"}`}
            >
              {navLinks.map((link, idx) => {
                const isActive =
                  link.path === "/"
                    ? location.pathname === "/" || location.pathname === ""
                    : location.pathname === link.path ||
                      location.pathname.startsWith(link.path + "/");

                return (
                  <Link
                    key={idx}
                    to={link.path}
                    className={`px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 rounded-[6px] relative group/item
                      ${
                        isActive
                          ? "bg-primary text-white shadow-lg"
                          : "hover:bg-primary/5 text-primary"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <Link
              to="/donate"
              className="bg-primary text-white px-8 py-3.5 rounded-sm text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-gray-900 transition-all shadow-xl active:scale-95"
            >
              <Heart size={14} fill="currentColor" />
              Donate Now
            </Link>
          </div>

          {/* Mobile header controls */}
          <div className="xl:hidden flex items-center gap-4">
            <Link
              to="/donate"
              className={`p-2.5 border rounded-sm transition-colors flex items-center ${scrolled ? "text-primary border-primary/20" : "text-primary border-primary/30 bg-white/10 backdrop-blur-sm"}`}
              aria-label="Donate"
            >
              <Heart size={20} fill="currentColor" className="text-primary" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none p-2 border rounded-sm transition-all ${scrolled ? "text-gray-900 border-gray-100" : "text-primary border-primary/30 bg-white/10 backdrop-blur-sm"}`}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div
        className={`xl:hidden absolute w-full bg-white shadow-2xl transition-all duration-500 ease-in-out border-t border-gray-100 overflow-hidden ${isOpen ? "max-h-screen opacity-100 py-10" : "max-h-0 opacity-0"}`}
      >
        <div className="px-6 flex flex-col gap-1">
          {navLinks.map((link, idx) => {
            const isActive =
              link.path === "/"
                ? location.pathname === "/" || location.pathname === ""
                : location.pathname === link.path ||
                  location.pathname.startsWith(link.path + "/");

            return (
              <Link
                key={idx}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`group flex justify-between items-center py-4 px-4 rounded-sm transition-all ${isActive ? "bg-primary/5 text-primary" : "text-gray-900 hover:bg-gray-50"}`}
              >
                <span className="text-xs font-black uppercase tracking-widest">
                  {link.name}
                </span>
                <div
                  className={`w-2 h-2 rounded-full transition-all ${isActive ? "bg-primary scale-125" : "bg-gray-200 group-hover:bg-primary/30"}`}
                ></div>
              </Link>
            );
          })}
          <div className="mt-8 px-4">
            <Link
              to="/donate"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-3 bg-primary text-white py-5 rounded-sm text-xs font-black uppercase tracking-[0.2em] shadow-xl active:scale-95"
            >
              <Heart size={16} fill="currentColor" />
              Donate Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

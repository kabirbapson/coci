import React, { useState, useEffect } from "react";
import { useSiteData } from "../App";
import {
  Award,
  Shield,
  Users,
  Clock,
  ArrowRight,
  CheckCircle,
  Quote,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { fetchAboutData, getMediaUrl } from "../api";
import { AboutData } from "../types";

const About: React.FC = () => {
  const siteData = useSiteData();
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchAboutData();
        setAboutData(data);
      } catch (err) {
        console.error("About page data fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-white gap-4">
        <Loader2 size={40} className="text-primary animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
          Loading Intelligence...
        </p>
      </div>
    );
  }

  if (!aboutData) return null;

  return (
    <div className="animate-fade-in bg-white pt-10">
      {/* Header Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-10 md:p-20 border-4 border-primary rounded-xl bg-gray-900 text-white overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="relative z-10 max-w-4xl">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-secondary"></span>
                <p className="text-secondary font-black uppercase text-xs tracking-[0.3em]">
                  Institutional Profile
                </p>
              </div>
              <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.05]">
                {aboutData.about_heading.split(" ").map((word, i, arr) => (
                  <span key={i}>
                    {i === arr.length - 1 ? (
                      <span className="text-primary underline decoration-white/20 decoration-8 underline-offset-8">
                        {word}
                      </span>
                    ) : (
                      word + " "
                    )}
                  </span>
                ))}
              </h1>
              <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed italic border-l-4 border-secondary pl-8">
                "{aboutData.about_description}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & History Section */}
      <section className="py-12 bg-white" id="history">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden group shadow-sm bg-gray-50/30">
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
              <div className="lg:w-1/2 w-full relative">
                <div className="relative border-4 border-primary p-2 rounded-md bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
                    <img
                      src={getMediaUrl(aboutData.founder_image)}
                      alt={aboutData.founder_name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200";
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-primary/90 backdrop-blur-md p-6 text-white">
                      <h4 className="font-black text-xl uppercase tracking-tighter">
                        {aboutData.founder_name}
                      </h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                        Founder & Impact Lead
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-secondary p-4 rounded-md shadow-xl hidden md:block rotate-3">
                  <Quote className="text-white" size={32} />
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="h-px w-8 bg-primary"></span>
                  <p className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">
                    Our Stewardship
                  </p>
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
                  Founded on Expertise.{" "}
                  <span className="text-primary">Fueled by Compassion.</span>
                </h2>
                <div className="space-y-6 text-gray-600 font-medium leading-relaxed">
                  <div className="space-y-4">
                    {aboutData.founder_description
                      ?.split("\n")
                      .map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                  </div>
                  <p>
                    Through radical disruption of traditional barriers, we are
                    bridging the gap between conversations and life-saving
                    implementations in oncology care.
                  </p>
                  <p>
                    What began as a localized awareness drive has transformed
                    into a national movement, empowering communities across
                    Nigeria.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-6">
                  <div className="p-4 bg-white border border-primary/10 rounded shadow-sm">
                    <h5 className="font-black text-primary text-2xl mb-1">
                      {aboutData.founded_year}
                    </h5>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">
                      Year Founded
                    </p>
                  </div>
                  <div className="p-4 bg-white border border-primary/10 rounded shadow-sm">
                    <h5 className="font-black text-secondary text-2xl mb-1">
                      {new Date().getFullYear() -
                        parseInt(aboutData.founded_year)}
                      +
                    </h5>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">
                      Years of Impact
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values Blocks */}
      <section className="py-12 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="text-primary" size={32} />,
                title: "Integrity",
                desc: "Absolute transparency in clinical news and financial stewardship for our donors and partners.",
              },
              {
                icon: <Clock className="text-secondary" size={32} />,
                title: "Urgency",
                desc: "Every second counts. We prioritize early detection and precision oncology for every Nigerian patient.",
              },
              {
                icon: <Users className="text-primary" size={32} />,
                title: "Equity",
                desc: "Ensuring that quality cancer care is a fundamental right, not a luxury, across all regional dialects.",
              },
            ].map((val, i) => (
              <div
                key={i}
                className="relative p-10 border-2 border-primary/10 rounded-xl bg-white hover:border-primary transition-all group shadow-sm"
              >
                <div className="mb-6">{val.icon}</div>
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-4">
                  {val.title}
                </h3>
                <p className="text-sm text-gray-500 font-bold leading-relaxed">
                  {val.desc}
                </p>
                <div className="absolute bottom-0 right-0 w-12 h-12 bg-primary/5 rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Charter Section */}
      <section className="py-12 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative p-6 md:p-16 border-2 border-primary/20 rounded-xl overflow-hidden bg-gray-900 text-white">
            <div className="max-w-3xl mb-16">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-primary"></span>
                <p className="text-primary font-black uppercase text-xs tracking-[0.2em]">
                  Our Purpose
                </p>
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-[1.1]">
                A World Without{" "}
                <span className="text-secondary">Barriers.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-8">
                <div className="border-l-4 border-primary pl-8">
                  <h4 className="text-2xl font-black uppercase text-white mb-4">
                    The Vision
                  </h4>
                  <p className="text-gray-400 font-medium text-lg leading-relaxed italic">
                    "
                    {siteData?.vision ||
                      "To live in a world where access to quality cancer care and educative resources are universal and equitable."}
                    "
                  </p>
                </div>
                <div className="space-y-4 pt-6">
                  {[
                    "Building regional specific networks",
                    "Advocating for radiotherapy access",
                    "Eliminating cervical cancer via WHO strategy",
                    "Empowering nomadic pastoralists",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-white/60"
                    >
                      <CheckCircle className="text-secondary" size={16} />{" "}
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-white/10 group">
                <img
                  src={getMediaUrl(aboutData.about_image)}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                  alt="Charter Visual"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800";
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Link
                    to="/gallery"
                    className="bg-white text-gray-900 p-4 rounded-sm shadow-2xl hover:bg-primary hover:text-white transition-all"
                  >
                    <ArrowRight size={32} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h3 className="text-2xl font-black uppercase tracking-tighter mb-8">
            Ready to be part of the change?
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              to="/contact"
              className="bg-primary text-white px-10 py-5 rounded-sm font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-gray-900 transition-all"
            >
              Join Our Collective
            </Link>
            <Link
              to="/donate"
              className="bg-gray-900 text-white px-10 py-5 rounded-sm font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-primary transition-all"
            >
              Support the Mission
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

import React from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Award,
  Users,
  Building,
  Wrench,
  Shield,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  Clock,
  Factory,
  Sparkles,
  Target,
  TrendingUp,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal, { bidirectionalViewport, SCROLL_EASE } from "../Component/ScrollReveal";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";
import KatarHome from "../Component/KatarHome";
import StoryComponent from "../Component/StoryComponent";
import TeamChart from "../Component/TeamChart";

export default function OurStoryPage() {
  const milestones = [
    {
      year: "1991",
      subtitle: "Foundation",
      title: "Established in Industrial Area, Doha, Qatar",
      desc: "Al Suwaidi Technical Center was established in 1991 as a technical engineering workshop focused on fabrication, repair works, and practical engineering solutions for industrial needs.",
      icon: Calendar,
    },
    {
      year: "2000",
      subtitle: "Expansion",
      title: "Growth into Steel Fabrication & Industrial Works",
      desc: "Expanded operations to include structural steel fabrication, industrial engineering works, and vehicle-related services supporting growing infrastructure and construction projects.",
      icon: Factory,
    },
    {
      year: "2010",
      subtitle: "Growth Phase",
      title: "Major Industrial & Construction Projects",
      desc: "Achieved significant growth by supporting large-scale industrial, construction, logistics, and fleet operations, strengthening technical capacity and workforce.",
      icon: TrendingUp,
    },
    {
      year: "2015",
      subtitle: "System Implementation",
      title: "Quality & Safety Systems Introduced",
      desc: "Implemented structured quality management procedures, safety protocols, and standardized operational processes to improve consistency, reliability, and compliance.",
      icon: Shield,
    },
    {
      year: "2022",
      subtitle: "ISO Certification",
      title: "Quality Management Excellence",
      desc: "Achieved ISO 9001:2015 certification, reinforcing commitment to quality control, process improvement, and customer satisfaction.",
      icon: Star,
    },
    {
      year: "2024",
      subtitle: "Present Day",
      title: "Established Industry Leader",
      desc: "Operating as a comprehensive industrial engineering and technical services provider, supported by an experienced leadership team, skilled professionals, and a well-equipped facility serving multiple industries.",
      icon: Award,
    },
  ];

  return (
    <div
      className="bg-gradient-to-b from-slate-50 to-white text-slate-800"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* HERO SECTION */}
      <KatarHome />
      <header className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <Calendar size={14} className="text-orange-200" />
              ESTABLISHED IN 1991
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              OUR STORY
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-100 to-white mt-1.5">
                ESTABLISHED IN 1991
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              32+ Years of Excellence - From a Small Workshop to a Trusted
              Industrial Engineering Partner
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-sm sm:text-base text-white/90 max-w-4xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Al Suwaidi Technical Center was established in 1991 in Doha,
              Qatar, as a technical engineering workshop built on the principles
              of quality workmanship, reliability, and practical engineering
              solutions. At a time when industrial and infrastructure
              development was gaining momentum, the company set out with a clear
              purpose — to support growing operational needs through dependable
              fabrication, repair, and engineering services. From its earliest
              days, Al Suwaidi Technical Center focused on understanding
              real-world challenges faced by industrial operators, contractors,
              and fleet owners. This hands-on understanding of operational
              requirements shaped the company's approach and laid the foundation
              for more than three decades of steady growth.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3 justify-center"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none bg-white text-orange-600 font-semibold text-sm shadow-lg hover:bg-orange-50 transition-all"
              >
                <Phone size={15} />
                <span>Contact Us Today</span>
              </Link>

              <a
                href="#story"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-semibold text-sm hover:bg-white/20 transition-all"
              >
                <span>Our Journey</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>
          </div>
        </div>
        <ServiceSooller />
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main id="story">
        <StoryComponent />
      </main>

      <GetDemoSection />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12 space-y-12 overflow-x-clip">
        {/* Journey Timeline */}
        <section id="journey">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-10"
          >
            <span className="inline-block mb-3 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider">
              JOURNEY TILL NOW AND BEYOND
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              32 Years of{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Excellence
              </span>
            </h2>
            <p className="text-gray-600 text-sm md:text-base font-normal">
              From a small workshop to Qatar's leading industrial engineering
              centre
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            {/* vertical connecting line behind the center icons (visible on lg and above) */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-6 bottom-6 w-0.5 bg-gradient-to-b from-orange-400 via-amber-400 to-red-500" />

            <div className="space-y-8 md:space-y-10">
              {milestones
                .reduce((pairs, milestone, index) => {
                  if (index % 2 === 0) {
                    pairs.push([milestone, milestones[index + 1]]);
                  }
                  return pairs;
                }, [])
                .map((pair, idx) => {
                  const left = pair[0];
                  const right = pair[1];
                  return (
                    <div
                      key={idx}
                      className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center relative"
                    >
                      {/* LEFT CARD */}
                      <div className="col-span-1">
                        {left && (
                          <motion.div
                            initial={{ opacity: 0, x: -32 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={bidirectionalViewport}
                            transition={{ duration: 0.55, ease: SCROLL_EASE }}
                            style={{ willChange: "transform, opacity" }}
                            className="relative bg-white border border-gray-200/80 hover:border-orange-300 rounded-[5px] overflow-hidden p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300"
                          >
                            <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                            <div className="flex items-center gap-3.5 mb-3">
                              <div className="w-11 h-11 rounded-none bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-md shrink-0">
                                <left.icon size={20} />
                              </div>
                              <div>
                                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                                  {left.subtitle}
                                </div>
                                <div className="text-lg font-bold text-orange-600">
                                  {left.year}
                                </div>
                              </div>
                            </div>

                            <h3 className="text-base font-semibold text-gray-900 mb-1.5">
                              {left.title}
                            </h3>
                            <p className="text-sm text-gray-600 leading-relaxed font-normal">{left.desc}</p>
                          </motion.div>
                        )}
                      </div>

                      {/* CENTER ICON */}
                      <div className="hidden lg:flex col-span-1 justify-center items-center z-20">
                        <div className="w-14 h-14 rounded-none bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-lg ring-4 ring-white">
                          {right ? <right.icon size={22} /> : left && <left.icon size={22} />}
                        </div>
                      </div>

                      {/* RIGHT CARD */}
                      <div className="col-span-1">
                        {right && (
                          <motion.div
                            initial={{ opacity: 0, x: 32 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={bidirectionalViewport}
                            transition={{ duration: 0.55, delay: 0.04, ease: SCROLL_EASE }}
                            style={{ willChange: "transform, opacity" }}
                            className="relative bg-white border border-gray-200/80 hover:border-orange-300 rounded-[5px] overflow-hidden p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300"
                          >
                            <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                            <div className="flex items-center gap-3.5 mb-3">
                              <div className="w-11 h-11 rounded-none bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-md shrink-0">
                                <right.icon size={20} />
                              </div>
                              <div>
                                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                                  {right.subtitle}
                                </div>
                                <div className="text-lg font-bold text-orange-600">
                                  {right.year}
                                </div>
                              </div>
                            </div>

                            <h3 className="text-base font-semibold text-gray-900 mb-1.5">
                              {right.title}
                            </h3>
                            <p className="text-sm text-gray-600 leading-relaxed font-normal">{right.desc}</p>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Industries Served */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            style={{ willChange: "transform, opacity" }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Industries{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                We Serve
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Factory,
                title: "Manufacturing & Industrial Facilities",
                desc: "Supporting industrial operations with precision engineering",
              },
              {
                icon: Building,
                title: "Construction & Infrastructure Projects",
                desc: "Structural solutions for construction industry",
              },
              {
                icon: Target,
                title: "Logistics & Transportation Fleets",
                desc: "Vehicle solutions for transportation sector",
              },
              {
                icon: Shield,
                title: "Municipal & Utility Services",
                desc: "Essential services for public utilities",
              },
            ].map((industry, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ delay: (idx % 2) * 0.04, duration: 0.55, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative bg-white rounded-[5px] overflow-hidden p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 transition-[border-color,box-shadow] duration-300 text-center"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-none flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-105 transition-transform">
                  <industry.icon size={22} />
                </div>
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-orange-600 transition-colors mb-2">
                  {industry.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

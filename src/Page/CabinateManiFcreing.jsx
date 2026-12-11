import React from "react";
import { Link } from "react-router-dom";
import {
  Settings,
  Shield,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  Clock,
  Award,
  Factory,
  Package,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "../Component/ScrollReveal";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";
import ServiceCabinetCards from "../Component/CabinateType";

const stats = [
  { value: "ISO 9001:2015", label: "Quality Certified", icon: Award },
  { value: "100%", label: "Quality-Driven", icon: CheckCircle },
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "98%", label: "Client Satisfaction", icon: CheckCircle },
];

export default function CabinetsManufacturingPage() {
  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* HERO SECTION */}
      <header className="relative overflow-hidden mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        <div className="absolute inset-0 bg-black/15" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <Award size={14} className="text-orange-200" />
              ISO 9001:2015 CERTIFIED MANUFACTURING
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              CABINETS
              <span className="block text-orange-200 mt-1">MANUFACTURING</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              KAHRAMAA-Approved Water &amp; Electric Service Cabinets
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              We manufacture utility-approved aluminium cabinets designed to
              meet KAHRAMAA standards for water and electrical service
              connections. Our cabinets are trusted across residential,
              commercial, infrastructure, and government projects for their
              durability, precision, and compliance.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-3.5 justify-center mb-10"
            >
              <Link
                to="/get-quote"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none bg-white text-orange-600 font-bold text-sm sm:text-base shadow-lg hover:bg-orange-50 transition-all"
              >
                <Phone size={18} />
                <span>Request Manufacturing Quote</span>
              </Link>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all"
              >
                <span>VIEW SERVICES</span>
                <ArrowRight size={18} />
              </a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 max-w-4xl mx-auto"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md rounded-[5px] p-4 sm:p-5 border border-white/20 hover:bg-white/15 transition-all text-center"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-none bg-white/20 flex items-center justify-center">
                      <stat.icon className="text-orange-100" size={20} />
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-white/85 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        <ServiceSooller />
      </header>

      {/* KAHRAMAA APPROVAL & COMPLIANCE */}
      <section id="services" className="py-10 md:py-12 bg-white overflow-x-clip">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="left">
            <div className="flex justify-center mb-4">
              <img
                src="/kahramaa.png"
                alt="Kahramaa"
                className="h-20 sm:h-24 object-contain"
              />
            </div>

            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              QUALITY MANUFACTURING
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              KAHRAMAA Approval &amp; Compliance
            </h2>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            className="max-w-3xl mx-auto bg-slate-50 rounded-[5px] border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.05)] p-6 sm:p-8 text-left"
          >
            <ul className="grid sm:grid-cols-2 gap-4 text-slate-700 text-sm sm:text-base">
              {[
                "KAHRAMAA-Approved Designs",
                "Manufactured strictly as per KAHRAMAA specifications",
                "Accepted for official water meter and electrical service installations",
                "Suitable for government, municipal, and EPC projects",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle
                    size={18}
                    className="text-orange-600 shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* CABINET PRODUCT CATALOGUE */}
      <ServiceCabinetCards />

      {/* MANUFACTURING CAPABILITIES */}
      <section className="py-10 md:py-12 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="text-center mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              Capabilities
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 tracking-tight">
              Our Manufacturing Capabilities
            </h3>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Advanced manufacturing processes and quality control
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Factory,
                title: "Sheet Metal Fabrication",
                desc: "Precision cutting, bending, and welding",
              },
              {
                icon: Sparkles,
                title: "Surface Treatment",
                desc: "Powder coating and finishing",
              },
              {
                icon: Shield,
                title: "Quality Control",
                desc: "Stringent quality checks at every stage",
              },
              {
                icon: Package,
                title: "Assembly & Testing",
                desc: "Final assembly and functional testing",
              },
            ].map((capability, idx) => (
              <ScrollReveal
                key={capability.title}
                index={idx}
                delay={(idx % 4) * 0.06}
                className="bg-slate-50 rounded-[5px] border border-slate-200 hover:border-orange-400 p-6 shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_28px_rgba(234,88,12,0.1)] transition-all"
              >
                <div className="w-11 h-11 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center mb-4">
                  <capability.icon className="text-orange-600" size={22} />
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-1.5">
                  {capability.title}
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {capability.desc}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <GetDemoSection />

      {/* WHY CHOOSE US + QUALITY STANDARDS + CONTACT INFO */}
      <section className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Why Choose Us & Quality Standards */}
          <div className="bg-white rounded-[5px] p-6 sm:p-8 border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <ScrollReveal direction="left">
                <h3 className="text-2xl font-bold text-slate-900 mb-5">
                  Why Choose Our Cabinets?
                </h3>

                <div className="space-y-3">
                  {[
                    {
                      icon: Award,
                      title: "ISO 9001:2015 Certified",
                      desc: "Quality management system certified",
                    },
                    {
                      icon: Shield,
                      title: "Durable Materials",
                      desc: "High-quality galvanized and stainless steel",
                    },
                    {
                      icon: Settings,
                      title: "Custom Designs",
                      desc: "Customizable to your specific requirements",
                    },
                    {
                      icon: Clock,
                      title: "Timely Delivery",
                      desc: "Reliable manufacturing and delivery schedule",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 p-3 rounded-[5px] border border-slate-100 bg-slate-50/70"
                    >
                      <div className="w-10 h-10 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                        <item.icon className="text-orange-600" size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                          {item.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                className="bg-gradient-to-br from-orange-600 to-red-600 rounded-[5px] p-6 sm:p-8 text-white shadow-md"
              >
                <div className="mb-5">
                  <h4 className="text-xl sm:text-2xl font-bold mb-2">
                    Quality Standards
                  </h4>
                  <p className="text-orange-100 text-xs sm:text-sm">
                    Our manufacturing follows strict quality standards
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    "ISO 9001:2015 Certified",
                    "Material Quality Testing",
                    "Precision Manufacturing",
                    "Surface Finish Standards",
                    "Functional Testing",
                    "Documentation & Traceability",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle
                        size={16}
                        className="text-orange-200 shrink-0"
                      />
                      <span className="text-sm sm:text-base">{item}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Manufacturing Enquiry */}
            <ScrollReveal
              index={0}
              className="bg-white p-5 rounded-[5px] border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Phone className="text-orange-600" size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Manufacturing Enquiry
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    +974 4460 1087
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Email */}
            <ScrollReveal
              index={1}
              delay={0.06}
              className="bg-white p-5 rounded-[5px] border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Mail className="text-orange-600" size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900">Email</h4>
                  <p className="text-xs text-slate-600 mt-1 break-all leading-relaxed">
                    sales@alsuwaiditechnical.com
                    <br />
                    info@alsuwaiditechnical.com
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Working Hours */}
            <ScrollReveal
              index={2}
              delay={0.12}
              className="bg-white p-5 rounded-[5px] border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Clock className="text-orange-600" size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Working Hours
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Sun - Thu
                    <br />
                    7:00 am - 12:00 pm
                    <br />
                    2:30 pm - 6:00 pm
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Ramadan Timing */}
            <ScrollReveal
              index={3}
              delay={0.18}
              className="bg-white p-5 rounded-[5px] border border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Clock className="text-orange-600" size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-orange-600">
                    Ramadan Timing
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    7:00 am - 12:00 pm
                    <br />
                    8:00 pm - 10:00 pm
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

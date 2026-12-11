import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ScrollReveal, {
  bidirectionalViewport,
  SCROLL_EASE,
} from "../Component/ScrollReveal";
import { FaCog, FaTools, FaWrench, FaIndustry } from "react-icons/fa";
import {
  Phone,
  ArrowRight,
  Clock,
  Award,
  CheckCircle,
} from "lucide-react";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";

const stats = [
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "100%", label: "Quality-Driven", icon: CheckCircle },
  { value: "98%", label: "Client Satisfaction", icon: CheckCircle },
  { value: "ISO 9001:2015", label: "Certified Quality", icon: Award },
];

const hydraulicServices = [
  {
    title: "Hydraulic Cylinder Services",
    description:
      "Hydraulic cylinders operate under high pressure and continuous loading. Precision boring and honing restore internal surface finish and dimensional accuracy to ensure smooth operation and effective sealing.",
    capabilities: "Hydraulic cylinder boring & honing.",
    benefits: [
      "Smooth cylinder movement",
      "Improved sealing performance",
      "Extended cylinder service life",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Hydraulic Cylinder Services.png",
    icon: FaCog,
  },
  {
    title: "Piston Rod Grinding & Chroming Services",
    description:
      "Piston rods are exposed to wear, corrosion, and surface damage. Grinding and chroming services restore surface finish, straightness, and hardness for reliable hydraulic performance.",
    capabilities: "Piston rod grinding & chroming.",
    benefits: [
      "Reduced seal wear",
      "Improved corrosion resistance",
      "Longer rod service life",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Piston Rod Grinding & Chroming Services.png",
    icon: FaTools,
  },
  {
    title: "Hydraulic Seals & Rod Services",
    description:
      "Hydraulic seals and rods are essential for leak-free operation and pressure retention. Precision surface preparation and fitment support ensure dependable system performance.",
    capabilities: "Hydraulic seals & rods preparation and fitment support.",
    benefits: [
      "Leak-free hydraulic operation",
      "Improved system efficiency",
      "Reduced maintenance issues",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Hydraulic Seals & Rod Services.png",
    icon: FaWrench,
  },
  {
    title: "Valve Block & Manifold Services",
    description:
      "Valve blocks and manifolds control hydraulic flow and pressure distribution. Precision machining restores flatness, port accuracy, and sealing integrity.",
    capabilities: "Machining and restoration of valve blocks & manifolds.",
    benefits: [
      "Accurate flow control",
      "Reduced internal leakage",
      "Consistent system response",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Valve Block & Manifold Services.png",
    icon: FaCog,
  },
  {
    title: "Hydraulic Pump Part Services",
    description:
      "Hydraulic pump components must maintain tight tolerances for stable output. Machining support restores worn or damaged pump parts to reliable operating condition.",
    capabilities: "Machining and correction of hydraulic pump parts.",
    benefits: [
      "Stable pump performance",
      "Reduced pressure loss",
      "Improved operational reliability",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Hydraulic Pump Part Services.png",
    icon: FaIndustry,
  },
  {
    title: "Actuator & Control Cylinder Services",
    description:
      "Actuators and control cylinders enable precise motion control in hydraulic systems. Machining and refurbishment services restore accuracy and responsiveness.",
    capabilities:
      "Machining and refurbishment of actuators & control cylinders.",
    benefits: [
      "Precise motion control",
      "Smooth system operation",
      "Improved response accuracy",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Actuator & Control Cylinder Services.png",
    icon: FaTools,
  },
];

const pumpServices = [
  {
    title: "Cargo Pump Services (Centrifugal, Screw & Hydraulic)",
    description:
      "Cargo pumps are essential for fluid transfer operations. Precision machining restores internal clearances and operational efficiency.",
    capabilities: "Machining and repair of cargo pump components.",
    benefits: [
      "Efficient fluid transfer",
      "Reduced pump downtime",
      "Improved pumping reliability",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Cargo Pump Services (Centrifugal, Screw & Hydraulic).png",
    icon: FaIndustry,
  },
  {
    title: "Ballast Pump & Valve Services",
    description:
      "Ballast systems are critical for vessel stability and safety. Machining services restore pump and valve components for controlled ballast operations.",
    capabilities: "Machining and refurbishment of ballast pumps & valves.",
    benefits: [
      "Reliable ballast control",
      "Improved vessel stability",
      "Safe operational performance",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Ballast Pump & Valve Services.png",
    icon: FaCog,
  },
  {
    title: "Pump Impeller & Casing Services",
    description:
      "Pump impellers and casings directly affect flow efficiency and pressure performance. Precision machining restores profiles, clearances, and alignment.",
    capabilities: "Machining and restoration of pump impellers & casings.",
    benefits: [
      "Improved pump efficiency",
      "Reduced vibration and wear",
      "Extended component life",
    ],
    image:
      "/HYDRAULIC, PUMP & FLUID SYSTEM ENGINEERING SERVICES/file_zip/Pump Impeller & Casing Services.png",
    icon: FaWrench,
  },
];

const processSteps = [
  {
    step: "01",
    title: "System Assessment",
    desc: "Detailed inspection and analysis of hydraulic system components and performance.",
  },
  {
    step: "02",
    title: "Precision Machining",
    desc: "Advanced machining and restoration using hydraulic-grade specifications.",
  },
  {
    step: "03",
    title: "Assembly & Testing",
    desc: "Professional assembly with pressure testing and performance verification.",
  },
  {
    step: "04",
    title: "Quality Assurance",
    desc: "Comprehensive testing and quality control before system delivery.",
  },
];

const renderServiceArticle = (service, index, reversed, labelPrefix) => {
  const Icon = service.icon;
  return (
    <motion.article
      key={service.title}
      initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={bidirectionalViewport}
      transition={{ duration: 0.55, delay: (index % 4) * 0.02, ease: SCROLL_EASE }}
      style={{ willChange: "transform, opacity" }}
      className="relative overflow-hidden bg-white rounded-[5px] border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] duration-300 group"
    >
      <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-red-600" />
      <div
        className={`flex flex-col lg:flex-row items-stretch ${
          reversed ? "lg:flex-row-reverse" : ""
        }`}
      >
        <div className="flex-1 lg:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
              <Icon size={18} />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {labelPrefix} {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug">
            {service.title}
          </h3>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
            {service.description}
          </p>

          <div className="mb-5 p-3 bg-slate-50 border-l-2 border-orange-500 text-xs sm:text-sm text-slate-700">
            <strong className="text-slate-900">Capabilities: </strong>
            {service.capabilities}
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">
              What You&apos;ll Get:
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-50/70 text-slate-800 text-xs sm:text-sm font-medium rounded-none border border-orange-200"
                >
                  <CheckCircle
                    size={14}
                    className="text-orange-600 shrink-0"
                  />
                  <span>{benefit}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 lg:w-1/2 bg-slate-100 overflow-hidden relative min-h-[260px] lg:min-h-[340px]">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </motion.article>
  );
};

export default function HydraulicServices() {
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
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <FaCog size={14} className="text-orange-200" />
              HYDRAULIC, PUMP &amp; FLUID SYSTEM ENGINEERING
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              HYDRAULIC, PUMP &amp; FLUID
              <span className="block text-orange-200 mt-1">
                SYSTEM ENGINEERING
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Precision Hydraulic &amp; Fluid System Solutions
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Hydraulic and fluid systems are critical for power transmission,
              motion control, and vessel stability across marine, shipyard, and
              heavy equipment operations. Precision machining and component
              restoration services ensure reliable pressure control, smooth
              fluid flow, and long-term system performance under demanding
              operating conditions.
            </motion.p>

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
                <span>Request Hydraulic Services Quote</span>
              </Link>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all"
              >
                <span>View Hydraulic Services</span>
                <ArrowRight size={18} />
              </a>
            </motion.div>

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

      {/* MAIN SERVICES SECTION */}
      <main className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Hydraulic System Services */}
          <section id="services">
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Hydraulic Systems
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                HYDRAULIC SYSTEM{" "}
                <span className="text-orange-600">SERVICES</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Power transmission and motion control systems engineering
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              {hydraulicServices.map((service, index) =>
                renderServiceArticle(
                  service,
                  index,
                  index % 2 === 1,
                  "Hydraulic"
                )
              )}
            </div>
          </section>

          {/* Pump System Services */}
          <section>
            <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Pump Systems
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                PUMP SYSTEM <span className="text-orange-600">SERVICES</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Fluid transfer and circulation systems engineering
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              {pumpServices.map((service, index) =>
                renderServiceArticle(
                  service,
                  index,
                  (index + hydraulicServices.length) % 2 === 1,
                  "Pump System"
                )
              )}
            </div>
          </section>
        </div>
      </main>

      <GetDemoSection />

      {/* PROCESS SECTION */}
      <section className="py-10 md:py-12 bg-white border-t border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="text-center mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              OUR PROCESS
            </span>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
              Our{" "}
              <span className="text-orange-600">Hydraulic Engineering</span>{" "}
              Process
            </h3>

            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Precision engineering approach for hydraulic and fluid system
              components
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((process, idx) => (
              <ScrollReveal
                key={process.step}
                index={idx}
                delay={(idx % 4) * 0.06}
                className="bg-slate-50 rounded-[5px] p-6 border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_28px_rgba(234,88,12,0.1)] transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 shrink-0 rounded-none bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                    {process.step}
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    {process.title}
                  </h4>
                </div>

                <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                  {process.desc}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

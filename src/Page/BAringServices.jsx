import React from "react";
import { Link } from "react-router-dom";
import {
  Settings,
  Wrench,
  Cog,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  Clock,
  Award,
  Gauge,
  Factory,
  Package,
  RotateCw,
  Circle,
  Hexagon,
  GitPullRequest,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal, {
  bidirectionalViewport,
  SCROLL_EASE,
} from "../Component/ScrollReveal";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";

const bearingServices = [
  {
    title: "Axle Bearing Removing & Fixing",
    desc: "Safe and precise axle bearing removal and installation to restore smooth wheel rotation and load handling capability. Axle bearing removal and fixing involves replacing worn or damaged bearings that support axle rotation and load distribution.",
    image: "/Baring/Axle Bearing Removing & Fixing.png",
    features: [
      "Correct axle alignment",
      "Smooth wheel rotation",
      "Reduced bearing wear and noise",
      "Safe removal process",
    ],
    specs: [
      "Types: Tapered/Roller",
      "Sizes: 20-150mm",
      "Tools: Hydraulic press",
    ],
    icon: RotateCw,
  },
  {
    title: "Hub Bearing Fitting",
    desc: "Accurate hub bearing installation using proper tools and techniques to maintain wheel stability and safety. Hub bearing fitting ensures proper mounting of bearings within the wheel hub for smooth and stable vehicle movement.",
    image: "/hub bearing.png",
    features: [
      "Stable wheel movement",
      "Reduced vibration",
      "Improved driving safety",
      "Proper mounting",
    ],
    specs: [
      "Types: Press-in/Bolt-on",
      "Vehicles: All types",
      "Warranty: 1 year",
    ],
    icon: Circle,
  },
  {
    title: "Lower & Upper Arm Bush Fitting",
    desc: "Professional lower and upper arm bush fitting to restore suspension flexibility and comfort. Bush fitting involves replacing suspension bushes that absorb shocks and allow controlled movement of suspension arms.",
    image: "/Baring/Lower & Upper Arm Bush Fitting.png",
    features: [
      "Improved suspension response",
      "Reduced vibration and noise",
      "Enhanced vehicle control",
      "Shock absorption",
    ],
    specs: [
      "Materials: Rubber/Polyurethane",
      "Sizes: Standard/Custom",
      "Tools: Hydraulic press",
    ],
    icon: GitPullRequest,
  },
  {
    title: "Steering Kit Fitting",
    desc: "Accurate steering kit installation to ensure responsive and reliable steering performance. Steering kit fitting restores proper steering geometry and control by replacing worn steering components.",
    image: "/Baring/Steering Kit Fitting.png",
    features: [
      "Precise steering control",
      "Reduced steering play",
      "Improved driving stability",
      "Geometry restoration",
    ],
    specs: [
      "Kit types: Complete/Partial",
      "Vehicles: All makes",
      "Alignment: Computerized",
    ],
    icon: Wrench,
  },
  {
    title: "King Pin Removing & Fitting",
    desc: "Careful king pin removal and fitting to maintain steering alignment and load handling. King pin fitting restores the pivot point of steering knuckles in heavy vehicles.",
    image: "/kingpin.png",
    features: [
      "Smooth steering movement",
      "Proper load distribution",
      "Extended steering component life",
      "Pivot point restoration",
    ],
    specs: [
      "Types: Tapered/Straight",
      "Sizes: Various",
      "Materials: Hardened steel",
    ],
    icon: Hexagon,
  },
  {
    title: "Door Hinge Making & Fitting",
    desc: "Custom door hinge fabrication and installation for commercial vehicle bodies and cabins. Door hinge making and fitting involves fabricating and installing hinges for smooth door operation.",
    image: "/hinge.png",
    features: [
      "Smooth door operation",
      "Strong and durable hinges",
      "Accurate door alignment",
      "Custom fabrication",
    ],
    specs: [
      "Materials: Steel/Brass",
      "Types: Butt/Piano",
      "Finishing: Paint/Plating",
    ],
    icon: Package,
  },
  {
    title: "Gear Removing & Refitting",
    desc: "Precise gear removal and reinstallation for mechanical systems and driveline components. Gear removing and refitting restores proper gear positioning and mechanical alignment.",
    image: "/Baring/Gear Removing & Refitting.png",
    features: [
      "Correct gear alignment",
      "Smooth mechanical operation",
      "Reduced component stress",
      "Precision installation",
    ],
    specs: [
      "Gear types: Spur/Helical",
      "Vehicles: All types",
      "Tools: Specialized",
    ],
    icon: Cog,
  },
];

const extendedScopeServices = [
  {
    title: "Precision Bearing Housing Services",
    desc: "Precision bearing housings play a critical role in maintaining correct bearing alignment, load distribution, and rotational accuracy. Machining and correction services restore dimensional integrity and seating accuracy for reliable bearing performance.",
    image: "/Precision Bearing Housing Services.png",
    features: [
      "Accurate bearing fitment",
      "Reduced vibration and premature bearing failure",
      "Extended bearing and housing service life",
      "Machining and correction",
    ],
    specs: [
      "Capabilities: Machining and correction",
      "Services: Bearing seat restoration",
      "Quality: Tolerance correction",
    ],
    icon: Settings,
  },
  {
    title: "Stern Tube Bearing Services",
    desc: "Stern tube bearings support propeller shafts and are essential for smooth marine propulsion. Precision machining and fitment services restore alignment and bearing performance under continuous marine loading.",
    image: "/Stern Tube Bearing Services.png",
    features: [
      "Smooth shaft rotation",
      "Reduced seal and bearing wear",
      "Improved reliability of stern tube assemblies",
      "Marine propulsion support",
    ],
    specs: [
      "Services: Stern tube bearing machining",
      "Quality: Bearing housing correction",
      "Support: Alignment support",
    ],
    icon: Factory,
  },
  {
    title: "Shaft Alignment Services",
    desc: "Correct shaft alignment is essential for minimizing vibration, wear, and power loss in rotating systems. Alignment services ensure shafts operate within specified tolerances for safe and efficient operation.",
    image: "/Shaft Alignment Services.png",
    features: [
      "Reduced vibration and mechanical stress",
      "Improved power transmission efficiency",
      "Longer service life of shafts, bearings, and couplings",
      "Precision alignment",
    ],
    specs: [
      "Services: Shaft alignment correction",
      "Measurement: Runout measurement",
      "Verification: Alignment verification",
    ],
    icon: Gauge,
  },
];

const stats = [
  { value: "100%", label: "Quality-Driven", icon: CheckCircle },
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "98%", label: "Customer Satisfaction", icon: CheckCircle },
  { value: "ISO 9001:2015", label: "Quality Service", icon: Award },
];

const renderServiceArticle = (service, index, labelPrefix) => (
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
        index % 2 === 1 ? "lg:flex-row-reverse" : ""
      }`}
    >
      {/* Text Side */}
      <div className="flex-1 lg:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
            <service.icon size={20} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {labelPrefix} {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug">
          {service.title}
        </h3>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
          {service.desc}
        </p>

        {service.specs && (
          <div className="flex flex-wrap gap-2 mb-5">
            {service.specs.map((spec) => (
              <span
                key={spec}
                className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-none border border-slate-200"
              >
                {spec}
              </span>
            ))}
          </div>
        )}

        <div>
          <h4 className="font-bold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">
            What You&apos;ll Get:
          </h4>
          <div className="flex flex-wrap gap-2">
            {service.features.map((feature, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-50/70 text-slate-800 text-xs sm:text-sm font-medium rounded-none border border-orange-200"
              >
                <CheckCircle size={14} className="text-orange-600 shrink-0" />
                <span>{feature}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Image Side */}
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

export default function BearingsRemovalFittingPage() {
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
              <Circle size={14} className="text-orange-200" />
              BEARING, SHAFT &amp; PRECISION FITMENT SERVICES
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              BEARING, SHAFT &amp;
              <span className="block text-orange-200 mt-1">
                PRECISION FITMENT SERVICES
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              All Types of Bearing &amp; Suspension Works - Safe Installation
              &amp; Precision Alignment Solutions
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Al Suwaidi Technical Centre provides specialized bearing, shaft,
              and precision fitment services focused on accurate installation,
              alignment, and restoration of critical rotating and load-bearing
              components. These services ensure correct load distribution, smooth
              rotation, and long-term mechanical reliability across automotive,
              marine, and heavy equipment applications.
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
                <span>Request Service Quote</span>
              </Link>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all"
              >
                <span>View Our Services</span>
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

      {/* ===== CORE BEARING & SUSPENSION SERVICES ===== */}
      <main className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <section id="services">
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Bearing &amp; Suspension
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Bearing Removal &amp; Precision Fitment
              </h2>
            </ScrollReveal>

            <div className="space-y-6">
              {bearingServices.map((service, index) =>
                renderServiceArticle(service, index, "Service")
              )}
            </div>
          </section>

          {/* ================= EXTENDED SCOPE SECTION ================= */}
          <section>
            <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                EXTENDED SCOPE
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Housing, Stern Tube &amp; Shaft Alignment
              </h2>
            </ScrollReveal>

            <div className="space-y-6">
              {extendedScopeServices.map((service, index) =>
                renderServiceArticle(service, index, "Extended Scope")
              )}
            </div>
          </section>

          {/* ================= OUTPUTS SECTION ================= */}
          <section>
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                OUTPUTS
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
                Our Professional{" "}
                <span className="text-orange-600">Service Results</span>
              </h3>
              <p className="text-slate-600 text-sm sm:text-base">
                Our professional bearing services deliver these key results
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  icon: RotateCw,
                  title: "Properly aligned bearing systems",
                  desc: "Precise alignment for optimal performance and extended component life",
                },
                {
                  icon: Circle,
                  title: "Restored steering and suspension performance",
                  desc: "Complete system restoration and optimization for smooth operation",
                },
                {
                  icon: Wrench,
                  title: "Reduced wear and component failure",
                  desc: "Extended component life and reliability through professional service",
                },
              ].map((output, idx) => (
                <ScrollReveal
                  key={output.title}
                  index={idx}
                  delay={(idx % 3) * 0.06}
                  className="bg-white rounded-[5px] border border-slate-200 hover:border-orange-400 p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_28px_rgba(234,88,12,0.1)] transition-all"
                >
                  <div className="w-12 h-12 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center mb-4">
                    <output.icon className="text-orange-600" size={22} />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-2">
                    {output.title}
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {output.desc}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </div>
      </main>

      <GetDemoSection />

      {/* ===== PROCESS FLOW ===== */}
      <section className="py-10 md:py-12 bg-white border-t border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right" className="text-center mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              OUR SERVICE PROCESS
            </span>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
              Our <span className="text-orange-600">Bearing Service</span>{" "}
              Process
            </h3>

            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Using proper tools, skilled technicians, and controlled fitting
              procedures
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Inspection & Diagnosis",
                desc: "Thorough inspection of bearings and related components to identify issues.",
              },
              {
                step: "02",
                title: "Safe Removal Process",
                desc: "Professional removal using specialized tools without damaging components.",
              },
              {
                step: "03",
                title: "Precision Installation",
                desc: "Accurate fitting with proper alignment and torque specifications.",
              },
              {
                step: "04",
                title: "Quality Testing",
                desc: "Final testing and quality check to ensure optimal performance.",
              },
            ].map((process, idx) => (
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

      {/* ===== CONTACT INFO STRIP ===== */}
      <section className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Emergency */}
            <ScrollReveal
              index={0}
              className="bg-white border border-slate-200 rounded-[5px] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Phone className="text-orange-600" size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Emergency Service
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
              className="bg-white border border-slate-200 rounded-[5px] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Mail className="text-orange-600" size={18} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900">
                    Email Address
                  </h4>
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
              className="bg-white border border-slate-200 rounded-[5px] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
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

            {/* Ramadan */}
            <ScrollReveal
              index={3}
              delay={0.18}
              className="bg-white border border-orange-300 rounded-[5px] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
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

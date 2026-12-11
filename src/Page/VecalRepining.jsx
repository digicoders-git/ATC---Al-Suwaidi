import React from "react";
import { Link } from "react-router-dom";
import {
  Settings,
  Wrench,
  Cog,
  CheckCircle,
  ArrowRight,
  Phone,
  Clock,
  Award,
  Sparkles,
  Factory,
  RotateCw,
  Circle,
  GitPullRequest,
  Gauge,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal, {
  bidirectionalViewport,
  SCROLL_EASE,
} from "../Component/ScrollReveal";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";

const wheelServices = [
  {
    title: "Disc Facing & Resurfacing",
    desc: "Professional disc machining improves braking efficiency and driving comfort. Disc facing and resurfacing restores the brake disc surface to eliminate vibrations and ensure uniform contact with brake pads.",
    image: "/VecalWhell/Disc Facing & Resurfacing.png",
    features: [
      "Precision disc machining",
      "Vibration elimination",
      "Surface finishing",
      "Brake disc thickness inspection",
    ],
    specs: [
      "Tolerance: ±0.005 mm",
      "Minimum Thickness: As per OEM specification",
      "Equipment: On-car brake lathe",
    ],
    specHeading: "Technical Details",
    featureHeading: "Service Features",
    icon: Circle,
  },
  {
    title: "Drum Facing & Resurfacing",
    desc: "Accurate drum machining prevents brake pull and improves braking consistency. Drum facing resurfaces brake drums to correct uneven wear and restore effective braking performance.",
    image: "/VecalWhell/Drum Facing & Resurfacing.png",
    features: [
      "Drum turning",
      "Surface finishing",
      "Diameter inspection",
      "Runout correction",
    ],
    specs: [
      "Maximum Diameter: 400 mm",
      "Tolerance: ±0.01 mm",
      "Finish: Smooth cross-hatch pattern",
    ],
    specHeading: "Technical Details",
    featureHeading: "Service Features",
    icon: RotateCw,
  },
  {
    title: "Flywheel Facing & Resurfacing",
    desc: "This service extends clutch life and improves drivability. Flywheel facing resurfaces the flywheel to ensure smooth clutch engagement and eliminate judder.",
    image: "/VecalWhell/Flywheel Facing & Resurfacing.png",
    features: [
      "Flywheel surface machining",
      "Step height inspection",
      "Heat damage correction",
      "Dynamic balancing",
    ],
    specs: [
      "Types: Single-mass & dual-mass flywheels",
      "Step Height: 0.3 – 0.8 mm",
      "Equipment: CNC flywheel lathe",
    ],
    specHeading: "Technical Details",
    featureHeading: "Service Features",
    icon: Settings,
  },
  {
    title: "Wheel Straightening & Balancing",
    desc: "Wheel straightening corrects bends and distortions in alloy and steel wheels, followed by dynamic balancing for vibration-free driving.",
    image: "/VecalWhell/Wheel Straightening & Balancing.png",
    features: [
      "Bend correction",
      "Crack inspection & repair",
      "Dynamic wheel balancing",
      "Runout correction",
    ],
    specs: [
      "Wheel Types: Alloy & steel",
      "Maximum Size: Up to 24 inches",
      "Balancing: Computerized dynamic balancing",
    ],
    specHeading: "Technical Details",
    featureHeading: "Service Features",
    icon: Wrench,
  },
  {
    title: "Rim Welding & Machining",
    desc: "This process restores rim strength and balance. Rim welding and machining repairs cracks, bead seat damage, and structural issues in wheel rims.",
    image: "/VecalWhell/Rim Welding & Machining.png",
    features: [
      "Crack welding",
      "Bead seat repair",
      "Custom rim machining",
      "Surface finishing",
    ],
    specs: [
      "Welding Methods: TIG / MIG",
      "Materials: Aluminium & steel",
      "Machining: CNC / Lathe",
    ],
    specHeading: "Technical Details",
    featureHeading: "Service Features",
    icon: Cog,
  },
  {
    title: "Wheel Alignment Services",
    desc: "Accurate alignment improves tire life and vehicle stability. Wheel alignment adjusts camber, caster, and toe angles to ensure proper tire contact and handling.",
    image: "/VecalWhell/Wheel Alignment Services.png",
    features: [
      "Computerized wheel alignment",
      "Camber adjustment",
      "Caster adjustment",
      "Toe correction",
    ],
    specs: [
      "Equipment: 3D wheel alignment system",
      "Accuracy: ±0.1°",
      "Vehicle Types: All vehicles",
    ],
    specHeading: "Technical Details",
    featureHeading: "Service Features",
    icon: GitPullRequest,
  },
  {
    title: "Custom Wheel Modifications",
    desc: "Suitable for special vehicles and customized builds. Custom wheel modification enhances appearance and performance through specialized machining and finishing.",
    image: "/VecalWhell/Custom Wheel Modifications.png",
    features: [
      "Powder coating & color changes",
      "Diamond cutting",
      "Wheel widening",
      "Polishing",
    ],
    specs: [
      "Finishes: Powder coating, plating",
      "Sizes: Custom specifications",
      "Materials: Multiple wheel materials",
    ],
    specHeading: "Technical Details",
    featureHeading: "Service Features",
    icon: Sparkles,
  },
];

const rotatingComponentServices = [
  {
    title: "Industrial Rotating Component Services",
    desc: "Industrial rotating components require precise machining and balance correction to maintain operational efficiency and mechanical integrity.",
    image:
      "/WHEEL & ROTATING COMPONENT REPAIR SERVICES/file_zip/Industrial Rotating Component Services.png",
    features: [
      "Smooth and stable rotation",
      "Reduced vibration and mechanical stress",
      "Improved operational reliability",
    ],
    specs: ["Machining and correction of industrial rotating components"],
    specHeading: "Capabilities",
    featureHeading: "What You'll Get",
    icon: Factory,
  },
  {
    title: "Propeller Repair, Re-Profiling & Balancing Services",
    desc: "Marine propellers directly affect propulsion efficiency and fuel consumption. Repair, re-profiling, and balancing services restore blade geometry and dynamic balance.",
    image:
      "/WHEEL & ROTATING COMPONENT REPAIR SERVICES/file_zip/Propeller Repair, Re-Profiling & Balancing Services.png",
    features: [
      "Improved propulsion efficiency",
      "Reduced vibration and noise",
      "Extended propeller and bearing life",
    ],
    specs: ["Propeller repair, blade re-profiling, and dynamic balancing"],
    specHeading: "Capabilities",
    featureHeading: "What You'll Get",
    icon: RotateCw,
  },
  {
    title: "Turbine Shaft Services",
    desc: "Turbine shafts operate at high speeds and require precise alignment and surface accuracy. Machining services correct wear, runout, and dimensional deviations.",
    image:
      "/WHEEL & ROTATING COMPONENT REPAIR SERVICES/file_zip/Turbine Shaft Services.png",
    features: [
      "Accurate shaft alignment",
      "Stable high-speed operation",
      "Reduced wear on associated components",
    ],
    specs: ["Precision machining and straightening of turbine shafts"],
    specHeading: "Capabilities",
    featureHeading: "What You'll Get",
    icon: Zap,
  },
  {
    title: "Coupling & Flange Services",
    desc: "Couplings and flanges are critical for torque transmission between rotating systems. Precision machining restores fitment accuracy and alignment.",
    image:
      "/WHEEL & ROTATING COMPONENT REPAIR SERVICES/file_zip/Coupling & Flange Services.png",
    features: [
      "Smooth power transmission",
      "Reduced misalignment-related failures",
      "Improved system reliability",
    ],
    specs: ["Machining and refurbishment of couplings and flanges"],
    specHeading: "Capabilities",
    featureHeading: "What You'll Get",
    icon: Cog,
  },
  {
    title: "Dynamic & Static Balancing Services",
    desc: "Unbalanced rotating parts can cause excessive vibration and component damage. Dynamic and static balancing services correct mass distribution for stable operation.",
    image:
      "/WHEEL & ROTATING COMPONENT REPAIR SERVICES/file_zip/Dynamic & Static Balancing Services.png",
    features: [
      "Reduced vibration and noise",
      "Extended bearing and component life",
      "Improved operational safety",
    ],
    specs: ["Dynamic and static balancing of rotating components"],
    specHeading: "Capabilities",
    featureHeading: "What You'll Get",
    icon: Gauge,
  },
];

const stats = [
  { value: "100%", label: "Quality-Driven", icon: CheckCircle },
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "98%", label: "Customer Satisfaction", icon: CheckCircle },
  { value: "ISO 9001:2015", label: "Quality Service", icon: Award },
];

const outputsList = [
  {
    icon: Circle,
    title: "Balanced and aligned wheels",
    desc: "Precision wheel balancing and alignment for smooth operation",
  },
  {
    icon: RotateCw,
    title: "Restored brake discs, drums & flywheels",
    desc: "Professional resurfacing for optimal braking performance",
  },
  {
    icon: Wrench,
    title: "Improved braking efficiency and ride quality",
    desc: "Enhanced safety and comfort through expert repairs",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Inspection & Assessment",
    desc: "Thorough inspection of wheels and brake components to identify repair needs.",
  },
  {
    step: "02",
    title: "Precision Machining",
    desc: "Professional machining using specialized equipment and techniques.",
  },
  {
    step: "03",
    title: "Surface Finishing",
    desc: "Quality surface finishing and balancing for optimal performance.",
  },
  {
    step: "04",
    title: "Quality Testing",
    desc: "Final testing and quality assurance to meet safety standards.",
  },
];

const renderServiceArticle = (service, index, labelPrefix) => {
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
          index % 2 === 1 ? "lg:flex-row-reverse" : ""
        }`}
      >
        {/* Text Side */}
        <div className="flex-1 lg:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600">
              <Icon size={20} />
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

          <div className="mb-5">
            <h4 className="font-bold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">
              {service.featureHeading}:
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.features.map((feature, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-50/70 text-slate-800 text-xs sm:text-sm font-medium rounded-none border border-orange-200"
                >
                  <CheckCircle
                    size={14}
                    className="text-orange-600 shrink-0"
                  />
                  <span>{feature}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 border-l-2 border-orange-500 space-y-1.5">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              {service.specHeading}:
            </h4>
            <div className="space-y-1">
              {service.specs.map((spec) => (
                <div
                  key={spec}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                >
                  <CheckCircle
                    size={14}
                    className="text-emerald-600 shrink-0 mt-0.5"
                  />
                  <span>{spec}</span>
                </div>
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
};

export default function VehicleWheelsRepairPage() {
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
              <Circle size={14} className="text-orange-200" />
              WHEEL &amp; ROTATING COMPONENT REPAIR SERVICES
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              WHEEL &amp; ROTATING COMPONENT
              <span className="block text-orange-200 mt-1">
                REPAIR SERVICES
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Precision Wheel &amp; Brake Machining Solutions
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Al Suwaidi Technical Centre provides specialized wheel and
              rotating component repair services designed to restore balance,
              dimensional accuracy, and smooth operational performance. The
              services focus on precision machining, surface restoration,
              straightening, and dynamic balancing to ensure reliable braking,
              vibration-free rotation, and long-term durability across
              automotive, marine, and industrial applications.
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

      {/* ===== MAIN CONTENT ===== */}
      <main className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Wheel & Brake Machining Services */}
          <section id="services">
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Wheel &amp; Brake Machining
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Wheel, Brake &amp; Alignment Services
              </h2>
            </ScrollReveal>

            <div className="space-y-6">
              {wheelServices.map((service, index) =>
                renderServiceArticle(service, index, "Wheel Service")
              )}
            </div>
          </section>

          {/* ===== ROTATING & HIGH-PRECISION COMPONENTS SECTION ===== */}
          <section>
            <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                ROTATING &amp; HIGH-PRECISION COMPONENTS
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
                Industrial{" "}
                <span className="text-orange-600">Rotating Component</span>{" "}
                Services
              </h3>
              <p className="text-slate-600 text-sm sm:text-base">
                Precision machining and balancing for industrial applications
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              {rotatingComponentServices.map((service, index) =>
                renderServiceArticle(service, index, "Rotating Component")
              )}
            </div>
          </section>

          {/* ===== OUTPUTS SECTION ===== */}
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
                Using accurate machining techniques and experienced technicians
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {outputsList.map((output, idx) => (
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

      {/* ===== MODERN 4-STEP WHEEL REPAIR PROCESS ===== */}
      <section className="py-10 md:py-12 bg-white border-t border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <ScrollReveal direction="right" className="text-center mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                OUR REPAIR PROCESS
              </span>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
                Our <span className="text-orange-600">Wheel Repair</span>{" "}
                Process
              </h3>

              <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
                Precision machining and quality control for optimal results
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

          {/* Outputs Summary Banner */}
          <ScrollReveal
            direction="left"
            className="bg-orange-50/70 rounded-[5px] p-6 sm:p-8 border border-orange-200"
          >
            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5 text-center">
              Outputs
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {outputsList.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-[5px] border border-orange-100 px-4 py-3.5 flex items-center gap-3 shadow-sm"
                >
                  <CheckCircle
                    className="text-orange-600 shrink-0"
                    size={18}
                  />
                  <span className="text-slate-800 text-sm font-medium">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

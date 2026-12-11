import React from "react";
import { Link } from "react-router-dom";
import {
  Settings,
  Wrench,
  Cog,
  Zap,
  CheckCircle,
  ArrowRight,
  Phone,
  Clock,
  Users,
  Award,
  Sparkles,
  Gauge,
  Factory,
  Layers,
  RotateCw,
  Circle,
  Square,
  Drill,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal, {
  bidirectionalViewport,
  SCROLL_EASE,
} from "../Component/ScrollReveal";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";

const servicesList = [
  {
    title: "Turning Services",
    desc: "Turning is a machining process where a rotating workpiece is shaped using a cutting tool to achieve precise cylindrical forms. Precision turning services for cylindrical components requiring accurate diameters, concentricity, and smooth surface finishes. Suitable for shafts, pins, and rotational components used in mechanical and industrial systems. Capabilities: External turning, Internal turning, Step & taper turning.",
    icon: RotateCw,
    image: "/GressMaking/Turning Services.png",
    features: [
      "Accurate cylindrical machining",
      "Smooth and consistent surface finish",
      "Tight dimensional control",
    ],
  },
  {
    title: "Facing Services",
    desc: "Facing is a machining operation used to create flat, smooth surfaces at the end of a component for proper alignment and fit. Professional facing operations to produce flat, smooth end surfaces that improve component fitment and alignment during assembly. Capabilities: End facing, Precision surface finishing, Alignment correction.",
    icon: Square,
    image: "/GressMaking/Facing Services.png",
    features: [
      "Flat and even surfaces",
      "Improved component alignment",
      "Accurate end finishing",
    ],
  },
  {
    title: "Drilling Services",
    desc: "Drilling is the process of creating round holes in a material using a rotating drill bit with controlled depth and accuracy. High-precision drilling services for creating accurate holes required for fastening, mounting, and assembly of mechanical components. Capabilities: Standard drilling, Pilot hole drilling, Controlled-depth drilling.",
    icon: Drill,
    image: "/GressMaking/Drilling Services.png",
    features: [
      "Accurate hole positioning",
      "Clean and burr-free finish",
      "Reliable assembly fit",
    ],
  },
  {
    title: "Boring Services",
    desc: "Boring is a machining process used to enlarge and refine existing holes to achieve precise diameter and alignment. Precision boring operations to enlarge and finish holes to exact tolerances, ensuring correct fitment for shafts, bearings, and bushings. Capabilities: Line boring, Precision diameter correction, Alignment boring.",
    icon: Circle,
    image: "/GressMaking/Boring Services.png",
    features: [
      "Correct and consistent hole dimensions",
      "Improved roundness and surface finish",
      "Reliable component fitment",
    ],
  },
  {
    title: "Threading Services",
    desc: "Threading is the machining of internal or external helical grooves used for fastening and mechanical connections. Internal and external threading services for mechanical fastening applications requiring accuracy and strength. Capabilities: Metric threading, Internal & external threads, Custom thread profiles.",
    icon: Settings,
    image: "/GressMaking/Threading Services.png",
    features: [
      "Accurate thread profiles",
      "Secure and reliable fastening",
      "Consistent thread quality",
    ],
  },
  {
    title: "Knurling Services",
    desc: "Knurling is a machining process that creates textured patterns on a component's surface to improve grip and handling. Professional knurling services for gears, shafts, handles, adjusters, and mechanical components to enhance grip and surface aesthetics. Capabilities: Diamond knurl, Straight knurl, Cross knurl, Custom patterns.",
    icon: Layers,
    image: "/GressMaking/Knurling Services.png",
    features: [
      "Enhanced grip surfaces",
      "Improved handling and control",
      "Durable textured finish",
    ],
  },
  {
    title: "Gear Milling Services",
    desc: "Gear milling is a machining process used to cut gear teeth with precise profiles using milling cutters. Accurate gear milling services for producing gears used in mechanical transmission systems across industrial applications. Capabilities: Spur gear milling, Helical gear milling, Custom gear profiles.",
    icon: Cog,
    image: "/GressMaking/Gear Milling Services.png",
    features: [
      "Accurate gear tooth profiles",
      "Smooth gear engagement",
      "Reliable power transmission",
    ],
  },
  {
    title: "Gear Hobbing Services",
    desc: "Gear hobbing is a continuous cutting process used to produce precise gear teeth efficiently and consistently. High-precision gear hobbing services for manufacturing gears with uniform tooth geometry and high repeatability. Capabilities: Spur gear hobbing, Helical gear hobbing, Batch & repeat production.",
    icon: Wrench,
    image: "/GressMaking/Gear Hobbing Services.png",
    features: [
      "Uniform and accurate gear teeth",
      "High production consistency",
      "Durable and reliable gears",
    ],
  },
];

const gearManufacturingServices = [
  {
    title: "Gearboxes & Reduction Gear Services",
    desc: "Gearboxes and reduction gears are critical for controlling speed and torque in power transmission systems. Precision machining and refurbishment services restore gear accuracy, alignment, and load-handling capability.",
    image:
      "/GEAR MANUFACTURING, MILLING & POWER TRANSMISSION SERVICES/file_zip/Gearboxes & Reduction Gear Services.png",
    features: [
      "Smooth and reliable power transmission",
      "Reduced noise, vibration, and wear",
      "Extended gearbox service life",
    ],
    specs: [
      "Gear inspection, gear machining, bearing seat correction, shaft alignment, dimensional restoration",
    ],
    icon: Cog,
  },
  {
    title: "Differential Gear Services",
    desc: "Differential gears enable balanced torque distribution between rotating components. Precision machining ensures correct meshing, alignment, and load distribution under varying operating conditions.",
    image:
      "/GEAR MANUFACTURING, MILLING & POWER TRANSMISSION SERVICES/file_zip/Differential Gear Services.png",
    features: [
      "Improved torque balance",
      "Reduced drivetrain stress",
      "Reliable and efficient operation",
    ],
    specs: [
      "Differential gear machining, gear tooth correction, bearing fitment support",
    ],
    icon: Settings,
  },
  {
    title: "Industrial Power Transmission Component Services",
    desc: "Industrial power transmission components require precise machining to maintain efficiency and alignment across rotating systems. Services support a wide range of industrial applications.",
    image:
      "/GEAR MANUFACTURING, MILLING & POWER TRANSMISSION SERVICES/file_zip/Industrial Power Transmission Component Services.png",
    features: [
      "Efficient and stable power transfer",
      "Reduced mechanical losses",
      "Long-term reliability of transmission systems",
    ],
    specs: [
      "Machining of shafts, couplings, flanges, and transmission components; alignment and fitment support",
    ],
    icon: Factory,
  },
];

const precisionMachiningServices = [
  {
    title: "Turning (Lathe Work) Services",
    desc: "Turning operations are used to machine cylindrical components to precise diameters and surface finishes.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Turning (Lathe Work) Services.png",
    features: [
      "Accurate component dimensions",
      "Smooth surface finish",
      "Improved fitment and rotation",
    ],
    specs: [
      "Precision turning of shafts, bushes, pins, and cylindrical components",
    ],
    icon: RotateCw,
  },
  {
    title: "Milling & Slotting Services",
    desc: "Milling and slotting are used to create flat surfaces, slots, and profiles required for accurate assembly.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Milling & Slotting Services.png",
    features: [
      "Precise component geometry",
      "Accurate assembly interfaces",
      "Reduced alignment issues",
    ],
    specs: ["Milling of flat surfaces, slots, key slots, and complex profiles"],
    icon: Square,
  },
  {
    title: "Boring & Line Boring Services",
    desc: "Boring and line boring restore internal diameters and alignment in housings and assemblies.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Boring & Line Boring Services.png",
    features: [
      "Correct bore alignment",
      "Improved bearing performance",
      "Reduced vibration and wear",
    ],
    specs: [
      "Precision boring and line boring of engine blocks, housings, and frames",
    ],
    icon: Circle,
  },
  {
    title: "Grinding Services (Shaft, Crankshaft & Surface)",
    desc: "Grinding restores critical dimensions and surface finish for high-precision components.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Grinding Services (Shaft, Crankshaft & Surface).png",
    features: [
      "High surface accuracy",
      "Reduced friction and wear",
      "Extended component life",
    ],
    specs: ["Shaft grinding, crankshaft grinding, surface grinding"],
    icon: Zap,
  },
  {
    title: "Cylinder Honing Services",
    desc: "Honing improves internal surface finish and geometry for optimal sealing and smooth movement.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Cylinder Honing Services.png",
    features: [
      "Improved sealing performance",
      "Smooth piston movement",
      "Enhanced operational efficiency",
    ],
    specs: ["Cylinder honing for engines and hydraulic cylinders"],
    icon: Drill,
  },
  {
    title: "Thread Cutting Services (Metric & Imperial)",
    desc: "Thread cutting services create or restore threaded features required for secure assembly.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Thread Cutting Services (Metric & Imperial).png",
    features: [
      "Accurate thread profiles",
      "Secure and reliable fastening",
      "Reduced assembly issues",
    ],
    specs: [
      "Internal and external thread cutting in metric and imperial standards",
    ],
    icon: Settings,
  },
  {
    title: "Keyway Cutting Services",
    desc: "Keyways enable torque transmission between shafts and mounted components.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Keyway Cutting Services.png",
    features: [
      "Reliable torque transfer",
      "Accurate component locking",
      "Reduced slippage",
    ],
    specs: ["Precision keyway cutting for shafts, hubs, and couplings"],
    icon: Layers,
  },
  {
    title: "Welding & Build-Up Machining Services",
    desc: "Welding and build-up machining restore worn or damaged components to original dimensions.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Welding & Build-Up Machining Services.png",
    features: [
      "Restored component geometry",
      "Extended service life",
      "Cost-effective repairs",
    ],
    specs: ["Wear surface build-up welding followed by precision machining"],
    icon: Wrench,
  },
  {
    title: "Alignment & Tolerance Correction Services",
    desc: "Alignment and tolerance correction ensure components operate within specified limits.",
    image:
      "/PRECISION MACHINING & MACHINE SHOP SERVICES/file_zip/Alignment & Tolerance Correction Services.png",
    features: [
      "Smooth and stable operation",
      "Reduced vibration and stress",
      "Improved overall reliability",
    ],
    specs: [
      "Alignment verification, tolerance correction, dimensional restoration",
    ],
    icon: Gauge,
  },
];

const stats = [
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "100%", label: "Quality-Driven", icon: CheckCircle },
  { value: "80+", label: "Expert Machinists", icon: Users },
  { value: "ISO 9001:2015", label: "Certified Quality", icon: Award },
];

const gearOverviewItems = [
  "Gear Milling & Gear Hobbing",
  "Turning, Facing, Boring & Threading",
  "Knurling",
  "Gearboxes & Reduction Gears",
  "Differential Gears",
  "Deck Machinery Gears",
  "Industrial Power Transmission Components",
];

const machiningOverviewItems = [
  "Turning & Lathe Machining",
  "Milling & Slotting",
  "Boring & Line Boring",
  "Shaft, Crankshaft & Surface Grinding",
  "Cylinder Honing",
  "Thread & Keyway Cutting",
  "Welding & Build-Up Machining",
  "Alignment & Tolerance Correction",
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

          {service.specs && (
            <div className="mb-5 p-3 bg-slate-50 border-l-2 border-orange-500 space-y-1">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                Capabilities:
              </h4>
              {service.specs.map((spec) => (
                <p
                  key={spec}
                  className="text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  {spec}
                </p>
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
                  <CheckCircle
                    size={14}
                    className="text-orange-600 shrink-0"
                  />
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
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </motion.article>
  );
};

export default function GearsMakingMillingPage() {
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
              <Sparkles size={14} className="text-orange-200" />
              PRECISION MACHINING, GEAR MANUFACTURING &amp; POWER TRANSMISSION
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              PRECISION MACHINING, GEAR MANUFACTURING &amp;
              <span className="block text-orange-200 mt-1">
                POWER TRANSMISSION SERVICES
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Precision Machining Solutions
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Precision machining and power transmission services support the
              repair, reconditioning, and manufacture of critical mechanical
              components requiring tight tolerances, accurate alignment, and
              reliable torque transfer. Advanced machine shop and gear
              manufacturing capabilities ensure dimensional accuracy, surface
              integrity, and long-term mechanical reliability across automotive,
              marine, industrial, and heavy equipment applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-3.5 justify-center mb-10"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none bg-white text-orange-600 font-bold text-sm sm:text-base shadow-lg hover:bg-orange-50 transition-all"
              >
                <Phone size={18} />
                <span>To Know More, Contact Us</span>
              </Link>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all"
              >
                <span>VIEW SERVICES</span>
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

      {/* ===== SERVICES OVERVIEW SECTION ===== */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* GEAR MANUFACTURING OVERVIEW CARD */}
            <ScrollReveal
              direction="left"
              className="bg-slate-50 rounded-[5px] border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col"
            >
              <div className="flex items-start gap-4 mb-5 pb-4 border-b border-slate-200">
                <div className="w-12 h-12 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Cog className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">
                    GEAR MANUFACTURING, MILLING &amp; POWER TRANSMISSION SERVICES
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Precision gear production and machining for smooth, reliable
                    power transfer
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {gearOverviewItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 bg-white p-2.5 border border-slate-200 rounded-none"
                  >
                    <CheckCircle
                      className="text-orange-600 shrink-0 mt-0.5"
                      size={16}
                    />
                    <span className="text-xs sm:text-sm text-slate-700 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* PRECISION MACHINING OVERVIEW CARD */}
            <ScrollReveal
              direction="right"
              className="bg-slate-50 rounded-[5px] border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.06)] p-6 sm:p-8 flex flex-col"
            >
              <div className="flex items-start gap-4 mb-5 pb-4 border-b border-slate-200">
                <div className="w-12 h-12 shrink-0 rounded-none bg-orange-50 border border-orange-200 flex items-center justify-center">
                  <Factory className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">
                    PRECISION MACHINING &amp; MACHINE SHOP SERVICES
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Restoring accuracy, alignment, and surface integrity of
                    critical components
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {machiningOverviewItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 bg-white p-2.5 border border-slate-200 rounded-none"
                  >
                    <CheckCircle
                      className="text-orange-600 shrink-0 mt-0.5"
                      size={16}
                    />
                    <span className="text-xs sm:text-sm text-slate-700 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== MAIN SERVICE CARDS ===== */}
      <main className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Core Operations */}
          <section id="services">
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Core Gear &amp; Machining Operations
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Gear Cutting &amp; Machining Services
              </h2>
            </ScrollReveal>
            <div className="space-y-6">
              {servicesList.map((service, index) =>
                renderServiceArticle(service, index, "Operation")
              )}
            </div>
          </section>

          {/* Gear Manufacturing & Power Transmission */}
          <section>
            <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Power Transmission
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Gear Manufacturing &amp; Transmission Systems
              </h2>
            </ScrollReveal>
            <div className="space-y-6">
              {gearManufacturingServices.map((service, index) =>
                renderServiceArticle(service, index, "Transmission")
              )}
            </div>
          </section>

          {/* Precision Machining & Machine Shop */}
          <section>
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Machine Shop Services
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Precision Machine Shop Operations
              </h2>
            </ScrollReveal>
            <div className="space-y-6">
              {precisionMachiningServices.map((service, index) =>
                renderServiceArticle(service, index, "Machining")
              )}
            </div>
          </section>
        </div>
      </main>

      <GetDemoSection />

      {/* ===== PROCESS, OUTPUTS & CTA ===== */}
      <section className="py-10 md:py-12 bg-white border-t border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right" className="text-center mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              OUR MACHINING PROCESS
            </span>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
              Our{" "}
              <span className="text-orange-600">Precision Machining</span>{" "}
              Process
            </h3>

            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Our machining services follow a structured workflow to ensure
              precision, quality, and consistency
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {[
              {
                step: "01",
                title: "Design & Planning",
                desc: "Technical drawings and machining process planning for optimal results.",
              },
              {
                step: "02",
                title: "Precision Machining",
                desc: "CNC machining operations with strict quality control and tolerances.",
              },
              {
                step: "03",
                title: "Quality Inspection",
                desc: "Final inspection and testing to ensure specifications are met.",
              },
            ].map((process, idx) => (
              <ScrollReveal
                key={process.step}
                index={idx}
                delay={(idx % 3) * 0.06}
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

          {/* Output Section */}
          <ScrollReveal
            direction="left"
            className="bg-orange-50/70 rounded-[5px] p-6 sm:p-8 border border-orange-200 mb-10"
          >
            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5 text-center">
              Output
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "Precision-machined gears",
                "Machined shafts",
                "Custom precision machined components",
              ].map((output) => (
                <div
                  key={output}
                  className="bg-white rounded-[5px] border border-orange-100 px-4 py-3.5 flex items-center gap-3 shadow-sm"
                >
                  <CheckCircle className="text-orange-600 shrink-0" size={18} />
                  <span className="text-slate-800 text-sm font-medium">
                    {output}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* CTA Section */}
          <ScrollReveal
            direction="right"
            className="bg-slate-900 rounded-[5px] overflow-hidden p-6 sm:p-10 text-center text-white border-t-4 border-orange-500"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-2.5">
              To Know More, Contact Us
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mb-6 max-w-2xl mx-auto">
              Get professional gear making and milling services with guaranteed
              precision and quality
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-7 py-3 rounded-none font-semibold text-sm sm:text-base shadow-lg transition-all"
            >
              <span>Contact Us Now</span>
              <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

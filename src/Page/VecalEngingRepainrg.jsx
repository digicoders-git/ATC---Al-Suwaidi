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
  Users,
  Award,
  Sparkles,
  RotateCcw,
  Layers,
  TestTube,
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
    title: "Crankshaft Grinding",
    desc: "Crankshaft grinding is performed using precision machining techniques to restore correct journal size, alignment, and surface finish. This process is essential to maintain smooth rotation and protect bearings from premature wear. Each crankshaft is measured and ground within specified tolerances to ensure long-term reliability under continuous operation.",
    icon: RotateCcw,
    image: "/Crankshaft Grinding.png",
    features: [
      "Restored crankshaft geometry and balance",
      "Reduced vibration and bearing stress",
      "Smooth engine rotation and improved durability",
    ],
  },
  {
    title: "Block Boring",
    desc: "We carry out high-accuracy block boring to correct cylinder wear, taper, and distortion caused by prolonged engine use. This restores proper piston clearance and ensures optimal compression levels. Block boring is executed with strict dimensional control to support reliable piston and ring operation.",
    icon: Settings,
    image: "/Block Boring.png",
    features: [
      "Corrected cylinder dimensions",
      "Improved compression and combustion efficiency",
      "Extended engine service life",
    ],
  },
  {
    title: "Cylinder Liner Fitting",
    desc: "Cylinder liner fitting is performed to rebuild worn or damaged cylinders, restoring internal sealing and reducing oil consumption. Liners are fitted with precision to ensure correct alignment and heat transfer. This service is particularly effective for engines operating under heavy load or high temperatures.",
    icon: Layers,
    image: "/Cylinder Liner Fitting.png",
    features: [
      "Proper sealing and reduced blow-by",
      "Lower oil consumption",
      "Reliable cylinder performance under load",
    ],
  },
  {
    title: "Head Pressure Checking",
    desc: "Cylinder heads undergo pressure testing to identify cracks, leaks, or structural weaknesses that can lead to coolant loss, overheating, or engine failure. This step is critical for ensuring head integrity before reassembly.",
    icon: TestTube,
    image: "/Head Pressure Checking.png",
    features: [
      "Leak-free cylinder heads",
      "Reliable cooling system operation",
      "Prevention of major engine damage",
    ],
  },
  {
    title: "Head Tappet Setting",
    desc: "Accurate tappet setting and valve clearance adjustment ensures correct valve timing and smooth engine operation. Proper tappet setting reduces noise, wear, and stress on valve train components. This service enhances overall engine efficiency and stability.",
    icon: Settings,
    image: "/Head Tappet Setting.png",
    features: [
      "Smooth and quiet valve operation",
      "Improved engine timing accuracy",
      "Stable and efficient engine performance",
    ],
  },
  {
    title: "Piston Ring Fitting",
    desc: "We replace and fit piston rings to restore combustion efficiency and minimize power loss. Correct ring fitting ensures proper sealing between the piston and cylinder wall, improving engine output and fuel economy. Each ring set is installed with attention to clearance and alignment for optimal performance.",
    icon: Cog,
    image: "/Piston Ring Fitting.png",
    features: [
      "Improved compression and power delivery",
      "Reduced oil burning and emissions",
      "Better fuel efficiency",
    ],
  },
  {
    title: "Engine Assembly & Reassembly",
    desc: "After machining and component restoration, engines are carefully assembled using correct torque values, clearances, and alignment procedures. Each assembly step follows controlled engineering practices. This ensures long-term reliability and consistent performance.",
    icon: Wrench,
    image: "/Engine Assembly & Reassembly.png",
    features: [
      "Accurate component fitment",
      "Reduced mechanical stress",
      "Reliable, long-lasting engine operation",
    ],
  },
  {
    title: "Final Testing & Performance Verification",
    desc: "Before delivery, engines undergo functional testing and performance verification to confirm smooth operation, correct alignment, and reliability under operating conditions. Testing ensures the engine is ready for installation and service.",
    icon: TestTube,
    image: "/Final Testing & Performance Verification.png",
    features: [
      "Verified performance and reliability",
      "Reduced risk of post-installation issues",
      "Installation-ready engine",
    ],
  },
  {
    title: "Cylinder Head Facing Services",
    desc: "Cylinder head facing restores flatness and sealing surfaces required for proper compression and efficient engine operation.",
    icon: Settings,
    image:
      "/ENGINE RECONDITIONING & DRIVETRAIN SERVICES/file_zip/Cylinder Head Facing Services.png",
    capabilities:
      "Precision head facing, surface finish correction, dimensional accuracy restoration.",
    features: [
      "Proper head-to-block sealing",
      "Improved compression efficiency",
      "Reduced risk of gasket failure",
    ],
  },
  {
    title: "Cylinder Head Valve Grinding Services",
    desc: "Valve grinding ensures accurate seating of intake and exhaust valves for optimal airflow and combustion efficiency.",
    icon: Cog,
    image:
      "/ENGINE RECONDITIONING & DRIVETRAIN SERVICES/file_zip/Cylinder Head Valve Grinding Services.png",
    capabilities:
      "Valve grinding, valve seat correction, sealing surface restoration.",
    features: [
      "Improved engine breathing",
      "Reduced compression loss",
      "Enhanced engine performance",
    ],
  },
  {
    title: "Transmission Repair & Reconditioning Services",
    desc: "Transmissions transfer engine power to the drivetrain and require precise alignment and component integrity. Repair and reconditioning services restore smooth gear shifting and reliable power delivery.",
    icon: Wrench,
    image:
      "/ENGINE RECONDITIONING & DRIVETRAIN SERVICES/file_zip/Transmission Repair & Reconditioning Services.png",
    capabilities:
      "Transmission inspection, component machining, bearing fitment support, alignment correction.",
    features: [
      "Smooth and reliable gear shifting",
      "Reduced drivetrain vibration",
      "Extended transmission service life",
    ],
  },
  {
    title: "Differential Housing & Axle Services",
    desc: "Differential housings and axles distribute torque and support load-bearing functions. Precision machining and refurbishment restore alignment and structural integrity.",
    icon: Settings,
    image:
      "/ENGINE RECONDITIONING & DRIVETRAIN SERVICES/file_zip/Differential Housing & Axle Services.png",
    capabilities:
      "Machining of differential housings, axle refurbishment, bearing seat correction.",
    features: [
      "Balanced torque distribution",
      "Reduced mechanical stress",
      "Extended drivetrain service life",
    ],
  },
];

const stats = [
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "100%", label: "Quality-Driven", icon: CheckCircle },
  { value: "80+", label: "Expert Technicians", icon: Users },
  { value: "ISO 9001:2015", label: "Certified Quality", icon: Award },
];

export default function VehicleEngineRepairPage() {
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
              <Sparkles size={14} className="text-orange-200" />
              ADVANCED ENGINE RECONDITIONING &amp; DRIVETRAIN SERVICES
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              ENGINE RECONDITIONING &amp;
              <span className="block text-orange-200 mt-1">
                DRIVETRAIN SERVICES
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Precision Engine Restoration Specialists
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Al Suwaidi Technical Centre delivers comprehensive engine
              reconditioning and drivetrain services designed to restore engine
              efficiency, reliability, and performance for commercial vehicles
              and industrial applications. Our approach combines detailed
              diagnosis, precision machining, and controlled assembly to ensure
              engines operate smoothly and reliably over an extended service
              life. From inspection to final testing, every engine component is
              restored to meet operational standards, performance requirements,
              and durability expectations.
            </motion.p>

            {/* Action Buttons */}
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

      {/* ===== MAIN SERVICE CARDS ===== */}
      <main className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              Machining &amp; Rebuilding
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Engine &amp; Drivetrain Services
            </h2>
          </ScrollReveal>

          <section id="services" className="space-y-6">
            {servicesList.map((service, index) => (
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
                        Service {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {service.desc}
                    </p>

                    {service.capabilities && (
                      <div className="mb-5 p-3 bg-slate-50 border-l-2 border-orange-500 text-xs sm:text-sm text-slate-700">
                        <strong className="text-slate-900">
                          Capabilities:{" "}
                        </strong>
                        {service.capabilities}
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
            ))}
          </section>
        </div>
      </main>

      <GetDemoSection />

      {/* ===== PROCESS FLOW, OUTPUTS & CTA ===== */}
      <section className="py-10 md:py-12 bg-white border-t border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right" className="text-center mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              OUR ENGINE REPAIR PROCESS
            </span>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
              Our <span className="text-orange-600">Engine Repair</span> Process
            </h3>

            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Our engine repair services follow a structured workflow to ensure
              precision, reliability, and consistency
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {[
              {
                step: "01",
                title: "Engine Inspection & Diagnosis",
                desc: "Detailed evaluation to identify wear and repair requirements.",
              },
              {
                step: "02",
                title: "Machining & Repair",
                desc: "Precision machining and corrective repairs using proven methods.",
              },
              {
                step: "03",
                title: "Assembly & Testing",
                desc: "Careful reassembly followed by testing to ensure performance and reliability.",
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

          {/* Outputs Section */}
          <ScrollReveal
            direction="left"
            className="bg-orange-50/70 rounded-[5px] p-6 sm:p-8 border border-orange-200 mb-10"
          >
            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5 text-center">
              Outputs
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "Fully reconditioned engines",
                "Serviced and machined engine blocks",
                "Performance-restored engine components",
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
              Get professional engine repair services with guaranteed quality
              and reliability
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

import React from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Layers,
  Settings,
  Phone,
  Hammer,
  Cog,
  CheckCircle,
  ArrowRight,
  Users,
  Clock,
  Award,
  Wrench,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal, {
  bidirectionalViewport,
  SCROLL_EASE,
} from "../Component/ScrollReveal";

import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";
import Stellbaseindristy from "../Component/Stellbaseindristy";

const servicesList = [
  {
    title: "Fabrication Process Planning & Engineering Design",
    desc: "We begin every project with detailed fabrication planning and engineering design to ensure accuracy, efficiency, and smooth execution before fabrication starts.",
    icon: Layers,
    image: "/Fabrication Process Planning & Engineering Design.png",
    features: [
      "Clear fabrication drawings & layouts",
      "Optimized material planning",
      "Reduced fabrication errors",
    ],
  },
  {
    title: "Sheet Metal Cutting",
    desc: "Our sheet metal cutting process delivers precise dimensions and clean edges, forming the foundation for high-quality fabrication and assembly.",
    icon: Settings,
    image: "/Sheet Metal Cutting.png",
    features: [
      "Accurate and clean cuts",
      "Consistent dimensional quality",
      "Improved assembly fitment",
    ],
  },
  {
    title: "Pipe Cutting, Bending & Rolling",
    desc: "We perform pipe cutting, bending, and rolling to achieve required shapes and angles for structural and industrial applications.",
    icon: Cog,
    image: "/pipe cutting copy.png",
    features: [
      "Uniform pipe shaping",
      "Strong, precise bends & rolls",
      "Reliable structural components",
    ],
  },
  {
    title: "Structural Steel Fabrication",
    desc: "We manufacture heavy and medium structural steel components designed for durability and long-term performance in demanding environments.",
    icon: Hammer,
    image: "/Structural Steel Fabrication copy.png",
    features: [
      "High-strength steel structures",
      "Fabrication to project specifications",
      "Reliable load-bearing components",
    ],
  },
  {
    title: "Assembly, Welding & Finishing",
    desc: "Final assembly is completed with professional welding and finishing, ensuring alignment, strength, and installation readiness.",
    icon: Sparkles,
    image: "/Assembly, Welding & Finishing.png",
    features: [
      "Strong, defect-free welds",
      "Proper alignment and finish",
      "Ready-to-install fabricated products",
    ],
  },
];

const fabricatedProducts = [
  {
    title: "Pipe Spools & Flanges",
    desc: "Custom-fabricated pipe spools and flanges manufactured to precise dimensional and alignment requirements for industrial and marine piping systems.",
    image:
      "/FABRICATION & STRUCTURAL ENGINEERING SOLUTIONS/file_zip/Pipe Spools & Flanges.png",
    capabilities: [
      "Cutting, rolling, bending & welding",
      "Flange alignment and fit-up",
      "Dimensional accuracy and pressure-ready fabrication",
    ],
    applications: "Process piping, utility lines, marine and industrial systems",
  },
  {
    title: "Custom Brackets & Foundations",
    desc: "Engineered steel brackets and foundations designed to support equipment loads, absorb vibration, and ensure structural stability.",
    image:
      "/FABRICATION & STRUCTURAL ENGINEERING SOLUTIONS/file_zip/Supports, brackets, platforms, and assemblies.png",
    capabilities: [
      "Custom design & fabrication",
      "Load-bearing structural fabrication",
      "Alignment and installation-ready construction",
    ],
    applications: "Machinery mounting, engines, pumps, structural supports",
  },
  {
    title: "Heavy Base Frames & Skids",
    desc: "Robust base frames and skids fabricated for heavy machinery and modular equipment assemblies requiring high structural strength and stability.",
    image:
      "/FABRICATION & STRUCTURAL ENGINEERING SOLUTIONS/file_zip/Heavy Base Frames & Skids.png",
    capabilities: [
      "Heavy structural steel fabrication",
      "Precision leveling and alignment",
      "Welding, finishing, and load reinforcement",
    ],
    applications: "Engines, compressors, pumps, packaged equipment",
  },
  {
    title: "Jigs, Fixtures & Lifting Lugs",
    desc: "Custom jigs, fixtures, and lifting lugs designed to support accurate manufacturing, safe handling, and efficient assembly operations.",
    image:
      "/FABRICATION & STRUCTURAL ENGINEERING SOLUTIONS/file_zip/Jigs, Fixtures & Lifting Lugs.png",
    capabilities: [
      "Precision fabrication",
      "Load-rated lifting lug design",
      "Custom fixtures for machining and assembly",
    ],
    applications:
      "Manufacturing setups, material handling, maintenance operations",
  },
];

const projects = [
  {
    title: "Supports, Brackets, Platforms, and Assemblies",
    subtitle: "Precision steel assembly solutions",
    description:
      "We manufacture strong and reliable steel supports, brackets, platforms, and assemblies with precise welding and finishing to ensure long-lasting performance and structural accuracy.",
    image: "/Supports, brackets, platforms, and assemblies.png",
    category: "Steel Fabrication",
  },
  {
    title: "Custom-Fabricated Steel Parts",
    subtitle: "Tailor-made steel components",
    description:
      "Custom-designed steel parts fabricated according to exact drawings and specifications, delivering accuracy, strength, and consistency for industrial and commercial use.",
    image: "/StellFebictaion/Custom-fabricated steel parts.png",
    category: "Custom Steel",
  },
  {
    title: "Industrial Steel Frames & Structures",
    subtitle: "Heavy-duty industrial structures",
    description:
      "Heavy-duty steel frames and industrial structures engineered to handle high loads, ideal for factories, warehouses, and large-scale industrial facilities.",
    image: "/image copy.png",
    category: "Industrial Steel",
  },
  {
    title: "Structural Steel Fabrication",
    subtitle: "Engineered for strength & safety",
    description:
      "Complete structural steel fabrication services focused on strength, safety, and durability for buildings, infrastructure, and engineering projects.",
    image: "/Structural steel components.png",
    category: "Structural Steel",
  },
];

const stats = [
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "100%", label: "Quality-Driven", icon: CheckCircle },
  { value: "80+", label: "Expert Engineers", icon: Users },
  { value: "ISO 9001:2015", label: "Certified Quality", icon: Award },
];

export default function ServicesPage() {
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
              STEEL FABRICATION &amp; ENGINEERING
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              FABRICATION &amp;
              <span className="block text-orange-200 mt-1">
                STRUCTURAL ENGINEERING SOLUTIONS
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Exploring the Basics of Steel Fabrication
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Al Suwaidi Technical Centre delivers comprehensive steel
              fabrication and engineering solutions tailored for the
              manufacturing, automobile, and construction industries. Our
              approach combines engineering planning, precision fabrication, and
              quality-controlled finishing.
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
                <span>Request Steel Fabrication Quote</span>
              </Link>

              <a
                href="#section"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all"
              >
                <span>View Steel Services</span>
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

      {/* INDUSTRIES WE SERVE */}
      <Stellbaseindristy />

      {/* ===== CORE FABRICATION SERVICES ===== */}
      <main className="py-10 md:py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              Core Fabrication Services
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Steel Fabrication Capabilities
            </h2>
          </div>

          <section id="section" className="space-y-6 overflow-x-clip">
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
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </motion.article>
            ))}
          </section>
        </div>
      </main>

      {/* ================= FABRICATED PRODUCTS DETAIL SECTION ================= */}
      <section className="py-10 md:py-12 bg-white border-t border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="text-center mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              OUR PRODUCTS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Custom Fabricated Engineering Products
            </h2>
          </ScrollReveal>

          <div className="space-y-6">
            {fabricatedProducts.map((product, index) => (
              <motion.article
                key={product.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.55, delay: (index % 4) * 0.02, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="relative overflow-hidden bg-slate-50 rounded-[5px] border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] duration-300 group"
              >
                <div
                  className={`flex flex-col lg:flex-row items-stretch ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex-1 lg:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <Wrench size={16} className="text-orange-600" />
                      <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                        Engineered Solution
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug">
                      {product.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {product.desc}
                    </p>

                    <div className="mb-5">
                      <h4 className="font-bold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">
                        Key Capabilities:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.capabilities.map((feature, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-slate-800 text-xs sm:text-sm font-medium rounded-none border border-orange-200"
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

                    <div className="pt-4 border-t border-slate-200">
                      <h4 className="font-bold text-slate-900 mb-1 text-xs uppercase tracking-wider">
                        Applications:
                      </h4>
                      <p className="text-sm text-slate-600">
                        {product.applications}
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 lg:w-1/2 bg-slate-200 overflow-hidden relative min-h-[260px] lg:min-h-[340px]">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STEEL PRODUCTS GRID ================= */}
      <section className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            style={{ willChange: "transform, opacity" }}
            className="text-center mb-8"
          >
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              OUR PRODUCTS
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
              Steel <span className="text-orange-600">Products</span>
            </h2>

            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              A showcase of our steel fabrication and construction capabilities,
              engineered with precision, strength, and industrial-grade
              excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.55, delay: (index % 4) * 0.03, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group bg-white rounded-[5px] overflow-hidden border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(234,88,12,0.12)] transition-[border-color,box-shadow] duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-none">
                    {project.category}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs font-semibold text-orange-600 mb-2">
                    {project.subtitle}
                  </p>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GetDemoSection />

      {/* ===== MODERN 4-STEP FABRICATION PROCESS ===== */}
      <section className="py-10 md:py-12 bg-white border-t border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="text-center mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              OUR PROCESS
            </span>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2.5 tracking-tight">
              Our <span className="text-orange-600">4-Step Fabrication</span>{" "}
              Process
            </h3>

            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              A systematic, quality-driven approach from concept to completion
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: "01",
                title: "Design & Planning",
                desc: "CAD modeling, engineering analysis, and detailed shop drawings.",
              },
              {
                step: "02",
                title: "Material Processing",
                desc: "Precision CNC cutting, bending, and rolling of plates & pipes.",
              },
              {
                step: "03",
                title: "Assembly & Welding",
                desc: "MIG / TIG & arc welding by certified professionals.",
              },
              {
                step: "04",
                title: "Finishing & QA",
                desc: "Sandblasting, painting, and ISO-certified quality inspection.",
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
    </div>
  );
}

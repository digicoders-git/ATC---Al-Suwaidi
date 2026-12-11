import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "../Component/ScrollReveal";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CheckCircle,
  X,
  ZoomIn,
} from "lucide-react";

const heroStats = [
  {
    value: "1,500+",
    label: "PROJECT COMPLETED",
    desc: "Delivered 1,500+ projects, turning client visions into reality with precision.",
  },
  {
    value: "5,000+",
    label: "HAPPY CUSTOMERS",
    desc: "We value feedback, delivering results that exceed expectations.",
  },
  {
    value: "10+",
    label: "YEARS EXPERIENCE",
    desc: "Decades of expertise dedicated to growing your business and success.",
  },
  {
    value: "150+",
    label: "KEY ACHIEVEMENTS",
    desc: "Hundreds of projects showcasing our commitment and expertise.",
  },
];

const partnerLogos = [
  {
    name: "Prima",
    render: () => (
      <div className="flex flex-col items-center leading-none select-none">
        <span className="text-xl sm:text-2xl font-black italic tracking-tight text-white">
          prima
        </span>
        <span className="text-[7px] tracking-[0.26em] uppercase text-white/70 mt-0.5">
          INDUSTRIES
        </span>
      </div>
    ),
  },
  {
    name: "Coherent",
    render: () => (
      <div className="flex items-center gap-2 select-none">
        <svg
          viewBox="0 0 28 28"
          className="w-6 h-6 sm:w-7 sm:h-7 text-white shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M14 2a12 12 0 1 0 12 12A12 12 0 0 0 14 2Zm1 3.2 1.1 5.6 4.7-3.4-3.4 4.7 5.6 1.1-5.6 1.1 3.4 4.7-4.7-3.4-1.1 5.6-1.1-5.6-4.7 3.4 3.4-4.7-5.6-1.1 5.6-1.1-3.4-4.7 4.7 3.4Z" />
        </svg>
        <span className="text-base sm:text-lg font-bold tracking-[0.14em] uppercase text-white">
          COHERENT
        </span>
      </div>
    ),
  },
  {
    name: "Laser",
    render: () => (
      <div className="flex flex-col items-center leading-none select-none">
        <span className="text-xl sm:text-2xl font-black italic tracking-wider uppercase text-white">
          LASER
        </span>
        <span className="text-[7px] font-semibold tracking-[0.16em] uppercase text-white/75 mt-0.5">
          PRECISION CUTTING SYSTEMS
        </span>
      </div>
    ),
  },
  {
    name: "Laser Express",
    render: () => (
      <span className="text-base sm:text-lg font-extrabold italic tracking-tight uppercase text-white whitespace-nowrap select-none">
        LASER<span className="mx-1 text-white/80 font-black">/</span>EXPRESS
      </span>
    ),
  },
  {
    name: "Amana",
    render: () => (
      <span className="text-xl sm:text-2xl font-black italic tracking-tight text-white select-none">
        Amana
      </span>
    ),
  },
];

const featuredServices = [
  {
    title: "CUSTOM STEEL CUTTING",
    desc: "At Al Suwaidi Technical Center, we specialize in providing tailored solutions for unique and precise cuts, meticulously crafted to meet your specific project requirements.",
    image: "/Brushed Steel Brake Rotors.png",
    href: "#our-project",
  },
  {
    title: "COMPLEX DESIGN CUTTING",
    desc: "We specialize in the expert handling of complex and detailed designs across a wide range of steel and metal applications with advanced CNC fiber laser precision.",
    image: "/CNC Laser Cutting Sparks on Steel.png",
    href: "#our-project",
  },
  {
    title: "RAPID PROTOTYPING CUTS",
    desc: "Our fast and precise cutting services are perfectly suited for prototypes and small-batch production runs, offering a streamlined solution for bringing your ideas to life.",
    image: "/Engineering CAD Workspace Overview.png",
    href: "#our-project",
  },
];

const whyChoosePoints = [
  "Tailored Solutions with a Customer-Centric Focus",
  "Expertise and Knowledge You Can Rely On",
  "Precision and Accuracy in Every Cut",
];

const showcaseProjects = [
  {
    src: "/Chrome Wrenches on Gear-Patterned Steel.png",
    alt: "Chrome Wrenches on Gear-Patterned Laser Cut Steel",
  },
  {
    src: "/Precision Tools and Bearings on Blueprint.png",
    alt: "Precision Tools and Bearings on Engineering Blueprint",
  },
  {
    src: "/Polished Chrome Pipe Bundle.png",
    alt: "Polished Chrome Steel Pipe Bundle",
  },
  {
    src: "/Polished Stainless Steel Cylinder Array.png",
    alt: "Polished Stainless Steel Cylinder Array",
  },
];

const newsArticles = [
  {
    date: "12 AUG",
    title: "MAXIMIZING EFFICIENCY IN STEEL PROCESSING",
    desc: "Uncover strategies for optimizing efficiency in steel cutting operations. Our article delves into best practices and technologies that enhance productivity and reduce waste.",
    image: "/image copy 23.png",
  },
  {
    date: "15 AUG",
    title: "SUSTAINABILITY IN STEEL CUTTING PRACTICES",
    desc: "Learn about sustainable practices in steel cutting that contribute to environmental responsibility. Our latest article discusses methods and technologies that minimize material impact.",
    image: "/image copy 24.png",
  },
  {
    date: "22 AUG",
    title: "THE EVOLUTION OF STEEL CUTTING MACHINERY",
    desc: "Take a journey through the history and evolution of steel cutting machinery. From traditional methods to modern CNC fiber lasers, see how technology drives precision.",
    image: "/LaserCutting/laser-machine.png",
  },
];

const faqs = [
  {
    q: "What types of materials can you cut with your laser technology?",
    a: "We cut stainless steel, carbon and mild steel, aluminum, brass, copper, galvanized sheets, and specialized alloys across a wide range of thicknesses and tube profiles.",
  },
  {
    q: "What is the typical turnaround time for a laser cutting project?",
    a: "Standard sheet and prototype orders are completed within 2–4 working days, while high-volume industrial batches are scheduled for rapid turnaround based on project scope.",
  },
  {
    q: "Can you handle custom designs and intricate patterns?",
    a: "Yes. We convert your DXF, DWG, and CAD blueprints directly into intricate decorative screens, Mashrabiya panels, custom signage, and precision engineering parts.",
  },
  {
    q: "What is the process for requesting a quote or starting a project?",
    a: "Simply share your CAD drawing or dimensions via our Get a Quote page, WhatsApp, or email at sales@alsuwaiditechnical.com for a fast feasibility check and quotation.",
  },
  {
    q: "How do you ensure quality and precision in your laser cutting services?",
    a: "Every job runs on CNC fiber laser systems calibrated to ±0.1mm tolerances and undergoes strict ISO 9001:2015 dimensional and edge-finish inspection before delivery.",
  },
];

export default function LaserCutting() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const projectTrackRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollProjects = (direction) => {
    if (!projectTrackRef.current) return;
    const distance = projectTrackRef.current.clientWidth * 0.75;
    projectTrackRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="bg-slate-50 text-slate-800 min-h-screen"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* ─── HERO SECTION ─── */}
      <header className="mt-16 sm:mt-[72px] relative bg-slate-950 text-white overflow-hidden">
        <div className="relative min-h-[450px] sm:min-h-[510px] lg:min-h-[540px] flex items-center">
          <img
            src="/image copy 22.png"
            alt="Precision Laser Cutting Machine at Al Suwaidi Technical Center"
            className="absolute inset-0 w-full h-full object-cover object-[75%_center] sm:object-right lg:object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/60 to-black/90 sm:bg-gradient-to-r sm:from-black/95 sm:via-black/65 sm:to-black/20" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 rounded-none bg-orange-600/90 text-white text-xs font-bold uppercase tracking-wider mb-4">
                Advanced CNC Fiber Laser Technology
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold uppercase tracking-tight leading-[1.1] text-white">
                PRECISION
                <br />
                LASER CUTTING
                <br />
                <span className="text-orange-400">FOR THE FUTURE</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                Through our advanced technology and skilled artisans, we
                transform your ideas into tangible creations, paving the way for
                innovation and excellence.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/get-quote"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-none transition-all shadow-lg"
                >
                  <span>GET A QUOTE</span>
                  <ArrowRight size={16} />
                </Link>

                <a
                  href="#our-service"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/50 hover:border-white hover:bg-white/10 bg-black/30 backdrop-blur-sm text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 rounded-none transition-colors"
                >
                  <span>LEARN MORE</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Strip */}
        <div className="relative z-10 bg-gradient-to-r from-orange-600 via-orange-700 to-red-600 text-white border-t border-orange-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 text-center">
              {heroStats.map((item) => (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-none p-4"
                >
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wider text-orange-100">
                    {item.label}
                  </div>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-white/90 leading-relaxed max-w-[230px] mx-auto">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ─── PARTNER / TECHNOLOGY LOGOS STRIP ─── */}
      <section
        aria-label="Laser Technology Partners"
        className="bg-slate-950 text-white py-5 sm:py-6 overflow-hidden border-b border-slate-800"
      >
        <div className="hidden md:flex max-w-6xl mx-auto px-8 lg:px-12 items-center justify-between gap-8">
          {partnerLogos.map((logo) => (
            <div
              key={logo.name}
              className="opacity-85 hover:opacity-100 transition-opacity"
            >
              {logo.render()}
            </div>
          ))}
        </div>

        <div className="md:hidden relative w-full overflow-hidden">
          <motion.div
            className="flex items-center gap-10 w-max"
            animate={{ x: ["-10%", "-60%"] }}
            transition={{
              x: { repeat: Infinity, duration: 16, ease: "linear" },
            }}
          >
            {[...partnerLogos, ...partnerLogos].map((logo, idx) => (
              <div key={`${logo.name}-${idx}`} className="shrink-0 opacity-95">
                {logo.render()}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── OUR SERVICE SHOWCASE SECTION ─── */}
      <section
        id="our-service"
        className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <ScrollReveal direction="left" className="max-w-2xl">
              <span className="inline-block mb-2.5 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                OUR SERVICE
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-tight text-slate-900">
                TRANSFORMATIONS MADE REAL THROUGH{" "}
                <span className="text-orange-600">
                  PRECISION AND EXPERTISE.
                </span>
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <Link
                to="/services"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-none transition-colors shrink-0"
              >
                <span>SEE ALL SERVICE</span>
                <ArrowRight size={15} />
              </Link>
            </ScrollReveal>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featuredServices.map((service, idx) => (
              <ScrollReveal
                key={service.title}
                index={idx}
                delay={(idx % 3) * 0.06}
                as="article"
                className="shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-start bg-slate-50 border border-slate-200 hover:border-orange-400 rounded-[5px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(234,88,12,0.12)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5 sm:p-6 pb-2">
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-slate-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-4">
                      {service.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2">
                  <a
                    href={service.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 hover:text-orange-700 transition-colors"
                  >
                    <span>READ MORE</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT US SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-[5px] border border-slate-200 p-5 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
            <ScrollReveal
              direction="left"
              className="lg:col-span-6 overflow-hidden rounded-[5px] border border-slate-200 bg-slate-100 group"
            >
              <img
                src="/Industrial Laser Cutting and Machined Parts.png"
                alt="Industrial Laser Cutting and Machined Parts"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 block"
              />
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-6">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                ABOUT US
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-tight text-slate-900">
                CRAFTING PRECISION
                <br />
                <span className="text-orange-600">WITH EVERY CUT</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                At Al Suwaidi Technical Center, we transform challenges into
                crafted solutions with advanced laser cutting technology and
                expert artisans. We meet the evolving needs of our clients and
                industries by driving positive change through precision,
                innovation, and quality.
              </p>

              <div className="mt-6">
                <Link
                  to="/about"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-none transition-colors"
                >
                  <span>LEARN MORE</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── WHY YOU CHOOSE US SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
            <ScrollReveal
              direction="left"
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                WHY YOU CHOOSE US
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-tight text-slate-900">
                BUILDING TRUST WITH{" "}
                <span className="text-orange-600">QUALITY AND PRECISION</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                We transform your concepts into reality with our commitment to
                excellence, precision, and innovation. Choose us for results
                that not only meet but exceed your expectations, ensuring
                long-term success and value in every project.
              </p>

              <ul className="mt-5 space-y-2.5">
                {whyChoosePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 bg-white rounded-[5px] border border-slate-200 px-3.5 py-2.5"
                  >
                    <CheckCircle
                      size={16}
                      className="text-orange-600 shrink-0 mt-0.5"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <a
                  href="#our-project"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-none transition-colors"
                >
                  <span>READ MORE</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              className="lg:col-span-6 order-1 lg:order-2 overflow-hidden rounded-[5px] border border-slate-200 bg-white group"
            >
              <img
                src="/Industrial Steelworking_ Sparks, Gears, and Welding.png"
                alt="Industrial Steelworking: Sparks, Gears, and Welding"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 block"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── OUR PROJECT DARK SHOWCASE SECTION ─── */}
      <section
        id="our-project"
        className="relative bg-slate-950 text-white py-10 md:py-12 overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <ScrollReveal direction="left">
              <span className="inline-block mb-2.5 px-3 py-1 rounded-none bg-orange-600/20 border border-orange-500/40 text-orange-400 text-xs font-bold uppercase tracking-wider">
                OUR PROJECT
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-tight text-white">
                EXPLORE OUR PRECISION
                <br />
                <span className="text-orange-400">AND EXPERTISE.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="right" className="max-w-md">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                We take pride in the lasting impact our steel cutting projects
                have on various industries. They stand as a testament to our
                dedication to precision and our mission to advance quality
                through innovative cutting solutions.
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollProjects("left")}
                  aria-label="Previous project"
                  className="w-10 h-10 bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center rounded-none transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollProjects("right")}
                  aria-label="Next project"
                  className="w-10 h-10 border border-white/40 hover:border-white hover:bg-white/10 text-white flex items-center justify-center rounded-none transition-colors cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="left">
            <div
              ref={projectTrackRef}
              className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 -mx-4 px-4 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {showcaseProjects.map((project, idx) => (
                <button
                  key={`${project.src}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(project.src)}
                  className="relative shrink-0 w-[82%] sm:w-[46%] lg:w-[24%] snap-start aspect-[4/4.4] overflow-hidden bg-slate-900 border border-slate-800 hover:border-orange-500 rounded-[5px] group cursor-pointer text-left transition-colors"
                >
                  <img
                    src={project.src}
                    alt={project.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                    <span className="text-xs font-medium line-clamp-1">
                      {project.alt}
                    </span>
                    <ZoomIn
                      size={15}
                      className="text-orange-400 shrink-0 opacity-80 group-hover:opacity-100"
                    />
                  </div>
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── NEWS & ARTICLE SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="max-w-2xl mb-8">
            <span className="inline-block mb-2.5 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              NEWS &amp; ARTICLE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight leading-tight text-slate-900">
              LATEST UPDATES AND INSIGHTS{" "}
              <span className="text-orange-600">ON STEEL CUTTING.</span>
            </h2>
          </ScrollReveal>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {newsArticles.map((article, idx) => (
              <ScrollReveal
                key={article.title}
                index={idx}
                delay={(idx % 3) * 0.06}
                as="article"
                className="shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-start bg-slate-50 border border-slate-200 hover:border-orange-400 rounded-[5px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(234,88,12,0.12)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-0 left-0 bg-orange-600 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-none">
                      {article.date}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 pb-2">
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-slate-900 leading-snug mb-2">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-4">
                      {article.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 hover:text-orange-700 transition-colors"
                  >
                    <span>READ MORE</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR FAQS ACCORDION SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <ScrollReveal direction="left" className="lg:col-span-4">
              <span className="inline-block mb-2.5 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                OUR FAQS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-tight text-slate-900">
                FREQUENTLY ASKED{" "}
                <span className="text-orange-600">QUESTIONS</span>
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Quick answers about materials, tolerances, custom CAD file
                support, and turnaround times at Al Suwaidi Technical Center.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-8 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`bg-white border rounded-[5px] transition-colors ${
                      isOpen ? "border-orange-400" : "border-slate-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer group"
                    >
                      <span
                        className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${
                          isOpen
                            ? "text-orange-600"
                            : "text-slate-900 group-hover:text-orange-600"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 text-orange-600"
                            : "rotate-0 text-slate-500"
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 border-t border-slate-100">
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── MODAL LIGHTBOX FOR ENLARGED IMAGES ─── */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              className="relative max-w-4xl max-h-[90vh] rounded-[5px] border border-slate-700 bg-slate-950 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Enlarged laser cutting project"
                className="w-full h-full max-h-[85vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-none bg-black/75 border border-white/25 text-white hover:bg-orange-600 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";

export default function LaserCutting() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const projectTrackRef = useRef(null);

  const scrollProjects = (direction) => {
    if (!projectTrackRef.current) return;
    const distance = projectTrackRef.current.clientWidth * 0.75;
    projectTrackRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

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

  return (
    <div className="bg-white min-h-screen">
      {/* ─── HERO SECTION ─── */}
      <header className="mt-20 relative bg-[#09090b] text-white overflow-hidden">
        {/* Hero Image + Content Area */}
        <div className="relative min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center">
          {/* Background Image from public/image copy 22.png */}
          <img
            src="/image copy 22.png"
            alt="Precision Laser Cutting Machine at Al Suwaidi Technical Center"
            className="absolute inset-0 w-full h-full object-cover object-[75%_center] sm:object-right lg:object-center"
          />

          {/* Readability Gradient Overlays (Desktop left dark + Mobile balanced dark) */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/90 sm:bg-gradient-to-r sm:from-black/95 sm:via-black/65 sm:to-black/15" />

          {/* Subtle Top-Left Concentric Orange Glow & Arcs */}
          <div className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FF5500]/15 blur-3xl pointer-events-none" />
          <svg
            className="hidden sm:block absolute top-0 left-0 w-[420px] h-[320px] pointer-events-none opacity-35"
            viewBox="0 0 420 320"
            fill="none"
            aria-hidden="true"
          >
            {[90, 125, 160, 195, 230, 265, 300].map((r) => (
              <circle
                key={r}
                cx="30"
                cy="20"
                r={r}
                stroke="#FF5500"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              />
            ))}
          </svg>

          {/* Hero Text & CTA Container */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
            <div className="max-w-xl">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold uppercase tracking-tight leading-[1.08] text-white">
                PRECISION
                <br />
                LASER CUTTING
                <br />
                FOR THE FUTURE
              </h1>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-gray-200/95 leading-relaxed max-w-md sm:max-w-lg">
                Through our advanced technology and skilled artisans, we transform
                your ideas into tangible creations, paving the way for
                innovation and excellence.
              </p>

              {/* Action Buttons: Full-width stacked on phone, inline on tablet/desktop */}
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/get-quote"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FF5500] hover:bg-[#e64a00] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 sm:py-3 rounded-[2px] transition-colors shadow-lg shadow-orange-950/30"
                >
                  <span>GET A QUOTE</span>
                  <ArrowRight size={16} />
                </Link>

                <a
                  href="#our-service"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-white/60 hover:border-white hover:bg-white/10 bg-black/25 backdrop-blur-xs text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-3.5 sm:py-3 rounded-[2px] transition-colors"
                >
                  <span>LEARN MORE</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bright Orange Stats Strip: 2x2 on Phone, 4 Columns on Desktop */}
        <div className="relative z-10 bg-[#FF4D00] text-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-9">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 lg:gap-8 text-center">
              {heroStats.map((item) => (
                <div key={item.label} className="px-1 sm:px-2">
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                    {item.label}
                  </div>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-white/90 leading-relaxed max-w-[220px] mx-auto">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ─── PARTNER / TECHNOLOGY LOGOS STRIP (Black Bar) ─── */}
      <section
        aria-label="Laser Technology Partners"
        className="bg-black text-white py-6 sm:py-7 overflow-hidden"
      >
        {/* Desktop: 5 centered logos */}
        <div className="hidden md:flex max-w-6xl mx-auto px-8 lg:px-12 items-center justify-between gap-8">
          {partnerLogos.map((logo) => (
            <div
              key={logo.name}
              className="opacity-90 hover:opacity-100 transition-opacity"
            >
              {logo.render()}
            </div>
          ))}
        </div>

        {/* Phone: Continuous horizontal strip with left/right peek */}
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

      {/* ─── OUR SERVICE SHOWCASE SECTION (3-col Desktop / Swipeable Carousel Phone) ─── */}
      <section id="our-service" className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Eyebrow + Main Heading */}
          <div className="max-w-3xl mb-8 sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
              OUR SERVICE
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-extrabold uppercase tracking-tight leading-[1.15] text-[#141414]">
              TRANSFORMATIONS MADE REAL THROUGH
              <br className="hidden sm:block" /> PRECISION AND EXPERTISE.
            </h2>
          </div>

          {/* Cards: Horizontal peek-carousel on phone, 3-column grid on md+ */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featuredServices.map((service) => (
              <article
                key={service.title}
                className="shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-start flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-square sm:aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <h3 className="mt-4 sm:mt-5 text-base sm:text-[17px] font-extrabold uppercase tracking-tight text-[#141414]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13px] text-gray-500 leading-relaxed line-clamp-4">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-4 sm:mt-5">
                  <a
                    href={service.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF5500] hover:text-[#d94600] transition-colors"
                  >
                    <span>READ MORE</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom CTA: Full-width on phone, inline on desktop */}
          <div className="mt-8 sm:mt-10">
            <Link
              to="/services"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 border border-[#FF5500] text-[#FF5500] hover:bg-[#FF5500] hover:text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 md:py-3 rounded-[2px] transition-colors"
            >
              <span>SEE ALL SERVICE</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── ABOUT US SECTION ─── */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Image */}
            <div className="lg:col-span-6 overflow-hidden bg-white group">
              <img
                src="/Industrial Laser Cutting and Machined Parts.png"
                alt="Industrial Laser Cutting and Machined Parts"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Right Text Content */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
                ABOUT US
              </p>

              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-extrabold uppercase tracking-tight leading-[1.15] text-[#141414]">
                CRAFTING PRECISION
                <br />
                WITH EVERY CUT
              </h2>

              <p className="mt-4 text-xs sm:text-sm text-gray-500 leading-relaxed max-w-lg">
                At Al Suwaidi Technical Center, we transform challenges into
                crafted solutions with advanced laser cutting technology and
                expert artisans. We meet the evolving needs of our clients and
                industries by driving positive change through precision,
                innovation, and quality.
              </p>

              <div className="mt-6 sm:mt-7">
                <Link
                  to="/about"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 border border-[#FF5500] text-[#FF5500] hover:bg-[#FF5500] hover:text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 md:py-3 rounded-[2px] transition-colors"
                >
                  <span>LEARN MORE</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY YOU CHOOSE US SECTION (Photos Top on Phone / Right on Desktop) ─── */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Text Content on Desktop, Bottom on Phone */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
                WHY YOU CHOOSE US
              </p>

              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-extrabold uppercase tracking-tight leading-[1.15] text-[#141414]">
                BUILDING TRUST WITH
                <br />
                QUALITY AND PRECISION
              </h2>

              <p className="mt-4 text-xs sm:text-sm text-gray-500 leading-relaxed max-w-lg">
                We transform your concepts into reality with our commitment to
                excellence, precision, and innovation. Choose us for results
                that not only meet but exceed your expectations, ensuring
                long-term success and value in every project.
              </p>

              <ul className="mt-6 space-y-3">
                {whyChoosePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#FF5500] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-[#1E1E1E]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href="#our-project"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 border border-[#FF5500] text-[#FF5500] hover:bg-[#FF5500] hover:text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 md:py-3 rounded-[2px] transition-colors"
                >
                  <span>READ MORE</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Image on Desktop, Top on Phone */}
            <div className="lg:col-span-6 order-1 lg:order-2 overflow-hidden bg-white group">
              <img
                src="/Industrial Steelworking_ Sparks, Gears, and Welding.png"
                alt="Industrial Steelworking: Sparks, Gears, and Welding"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR PROJECT DARK SHOWCASE SECTION ─── */}
      <section id="our-project" className="relative bg-[#060606] text-white py-14 sm:py-18 lg:py-20 overflow-hidden">
        {/* Subtle Orange Ambient Glow & Sweeping Wave Lines */}
        <div className="absolute -top-28 -left-28 w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-[#FF4D00]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 right-10 w-80 h-80 rounded-full bg-[#FF4D00]/10 blur-3xl pointer-events-none" />
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
          viewBox="0 0 1440 700"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[0, 14, 28, 42, 56, 70, 84, 98, 112, 126].map((offset) => (
            <path
              key={offset}
              d={`M -120 ${-40 + offset} C 320 ${260 + offset * 0.7}, 760 ${520 - offset * 0.4}, 1560 ${120 + offset}`}
              stroke="#FF5500"
              strokeWidth="0.9"
              strokeOpacity="0.32"
            />
          ))}
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header Row: Left Title, Right Copy + Square Nav Arrows */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 sm:mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
                OUR PROJECT
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[36px] font-extrabold uppercase tracking-tight leading-[1.15] text-white">
                EXPLORE OUR PRECISION
                <br />
                AND EXPERTISE.
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-xs sm:text-sm text-gray-300/90 leading-relaxed">
                We take pride in the lasting impact our steel cutting projects
                have on various industries. They stand as a testament to our
                dedication to precision and our mission to advance quality
                through innovative cutting solutions.
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollProjects("left")}
                  aria-label="Previous project"
                  className="w-10 h-10 bg-[#FF4D00] hover:bg-[#e64500] text-white flex items-center justify-center rounded-[2px] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollProjects("right")}
                  aria-label="Next project"
                  className="w-10 h-10 border border-white/50 hover:border-white hover:bg-white/10 text-white flex items-center justify-center rounded-[2px] transition-colors cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Scrollable Project Cards: 1 + Peek on Phone, 4 Across on Desktop */}
          <div
            ref={projectTrackRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 -mx-5 px-5 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {showcaseProjects.map((project, idx) => (
              <button
                key={`${project.src}-${idx}`}
                type="button"
                onClick={() => setSelectedImage(project.src)}
                className="shrink-0 w-[82%] sm:w-[46%] lg:w-[24%] snap-start aspect-[4/4.4] overflow-hidden bg-zinc-900 group cursor-pointer text-left"
              >
                <img
                  src={project.src}
                  alt={project.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWS & ARTICLE SECTION (3-col Desktop / Swipeable Carousel Phone) ─── */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
              NEWS &amp; ARTICLE
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-extrabold uppercase tracking-tight leading-[1.15] text-[#141414]">
              LATEST UPDATES AND INSIGHTS
              <br className="hidden sm:block" /> ON STEEL CUTTING.
            </h2>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {newsArticles.map((article) => (
              <article
                key={article.title}
                className="shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-start flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-0 left-0 bg-[#FF4D00] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1.5">
                      {article.date}
                    </span>
                  </div>

                  <h3 className="mt-4 sm:mt-5 text-base sm:text-[17px] font-extrabold uppercase tracking-tight text-[#141414] leading-snug">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13px] text-gray-500 leading-relaxed line-clamp-4">
                    {article.desc}
                  </p>
                </div>

                <div className="mt-4 sm:mt-5">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF5500] hover:text-[#d94600] transition-colors"
                  >
                    <span>READ MORE</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR FAQS ACCORDION SECTION ─── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
                OUR FAQS
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-extrabold uppercase tracking-tight leading-[1.15] text-[#141414]">
                FREQUENTLY ASKED
                <br />
                QUESTIONS
              </h2>
              <p className="hidden lg:block mt-4 text-sm text-gray-500 leading-relaxed">
                Quick answers about materials, tolerances, custom CAD file
                support, and turnaround times at Al Suwaidi Technical Center.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-gray-200 border-b border-gray-200">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-medium text-[#1E1E1E] group-hover:text-[#FF5500] transition-colors leading-snug">
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-gray-600 transition-transform duration-300 ${
                          isOpen ? "rotate-0 text-[#FF5500]" : "rotate-180"
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <p className="mt-3 pr-8 text-xs sm:text-sm text-gray-500 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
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
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Enlarged laser cutting project"
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-orange-600 transition-colors"
                aria-label="Close lightbox"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

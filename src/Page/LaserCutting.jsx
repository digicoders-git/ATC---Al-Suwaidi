import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  ArrowRight,
  Flame,
  Layers,
  Settings,
  ShieldCheck,
  Maximize2,
  FileText,
  Clock,
  Award,
  ChevronRight,
  Eye,
  Check,
} from "lucide-react";
import ServiceSooller from "../Component/ServiceSooller";

export default function LaserCutting() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const capabilities = [
    {
      title: "Precision Sheet & Plate Cutting",
      desc: "High-accuracy cutting of sheets, plates, profiles and precision components with razor-sharp tolerances and smooth edges.",
      icon: Settings,
      highlight: "Up to 0.1mm Accuracy",
    },
    {
      title: "Intricate & Decorative Patterns",
      desc: "Crafting beautiful Mashrabiya screens, Islamic geometric patterns, perforated panels, and luxury architectural aesthetics.",
      icon: Sparkles,
      highlight: "Custom Jali & Screens",
    },
    {
      title: "Custom CAD to Reality",
      desc: "Direct execution from your DXF, DWG, and CAD files. We convert complex engineering blueprints into finished metal parts.",
      icon: FileText,
      highlight: "Direct CAD Import",
    },
    {
      title: "Industrial Components Manufacturing",
      desc: "Mass production of machine flanges, structural brackets, base plates, motor mountings, and heavy engineering assemblies.",
      icon: Layers,
      highlight: "Mass & Batch Ready",
    },
    {
      title: "Architectural & Decorative Metalwork",
      desc: "Bespoke balcony railings, luxury entrance gates, fence panels, staircase balustrades, and modern facade cladding.",
      icon: Award,
      highlight: "Architectural Grade",
    },
    {
      title: "Versatile Thicknesses & Profiles",
      desc: "Advanced laser power capacity handling thin sheets to thick industrial plates and rotary pipe/tube profile cuts.",
      icon: Flame,
      highlight: "Sheets, Pipes & Tubes",
    },
  ];

  const applications = [
    {
      title: "Signage and Artwork",
      desc: "Backlit illuminated 3D calligraphy, brand emblems, luxury metallic logos and bespoke wall installations.",
      image: "/LaserCutting/app-signage-artwork.jpg",
      category: "decorative",
    },
    {
      title: "Gates and Fences",
      desc: "Ornamental villa entrance gates, privacy fencing, perimeter screens and decorative boundary barriers.",
      image: "/image copy 3.png",
      category: "architectural",
    },
    {
      title: "Pipe & Tube Cutting",
      desc: "Rotary chuck laser cutting for round, square and rectangular tubes, slotting, miter cuts, and interlocking joints.",
      image: "/image copy 4.png",
      category: "industrial",
    },
    {
      title: "Industrial Parts",
      desc: "Heavy-duty brackets, machinery parts, flanges, base frames, and custom fabricated structural assemblies.",
      image: "/image copy 5.png",
      category: "industrial",
    },
    {
      title: "Decorative Patterns & Jali",
      desc: "Islamic geometric screens, mashrabiya panels, window louvers, and interior divider screens.",
      image: "/image copy 6.png",
      category: "architectural",
    },
    {
      title: "Architectural Panels",
      desc: "Sunshade pergolas, ceiling tiles, balcony railings, elevator interiors, and exterior building envelopes.",
      image: "/image copy 7.png",
      category: "architectural",
    },
  ];

  const metals = [
    {
      name: "Stainless Steel",
      grades: "Grades 304, 316, 316L, 430",
      desc: "Exceptional corrosion resistance, hygienic finish, and clean oxide-free nitrogen cuts.",
      color: "from-slate-700 to-slate-900",
      tag: "Corrosion Resistant",
    },
    {
      name: "Carbon & Mild Steel",
      grades: "IS 2062, A36, S275, S355",
      desc: "Heavy structural fabrication, robust parts with oxygen or nitrogen assist gas.",
      color: "from-zinc-800 to-zinc-950",
      tag: "High Strength",
    },
    {
      name: "Aluminium",
      grades: "Series 1000, 5000, 6000 (6061, 5083)",
      desc: "Lightweight, highly reflective cutting with high-frequency fiber laser technology.",
      color: "from-gray-600 to-gray-800",
      tag: "Lightweight",
    },
    {
      name: "Brass & Copper",
      grades: "Naval Brass, Pure Copper, Bronze",
      desc: "Luxury decorative accents, electrical conductivity parts, and artistic metalwork.",
      color: "from-amber-700 to-yellow-800",
      tag: "Luxury Finish",
    },
    {
      name: "Other Metal Grades",
      grades: "Galvanized, Hardox, Titanium Alloys",
      desc: "Wear-resistant plates, electro-galvanized sheets, and special alloy profile cutting.",
      color: "from-orange-700 to-red-900",
      tag: "Special Alloys",
    },
  ];

  const stats = [
    { value: "0.1mm", label: "Cutting Precision", icon: Settings },
    { value: "32+ Yrs", label: "Industry Legacy (Since 1991)", icon: Award },
    { value: "100%", label: "CAD File Compatibility", icon: FileText },
    { value: "Zero", label: "Material Waste Approach", icon: ShieldCheck },
  ];

  const filteredApps =
    activeCategory === "all"
      ? applications
      : applications.filter((app) => app.category === activeCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* ─── HERO SECTION ─── */}
      <header className="relative overflow-hidden mt-20 sm:mt-5 bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 rounded-full bg-white/15 backdrop-blur-md text-white px-6 mt-10 sm:mt-10 py-3 text-sm font-semibold mb-8 border border-white/20 shadow-lg">
              <Sparkles size={18} className="text-orange-200" />
              SINCE 1991 • QATAR'S PREMIER ENGINEERING FACILITY
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white mb-6">
              ADVANCED{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-200 to-white mt-2">
                LASER CUTTING TECHNOLOGY
              </span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-sm sm:text-lg lg:text-xl font-semibold text-orange-200 mb-4 max-w-5xl mx-auto">
              FROM INTRICATE ARCHITECTURAL DESIGNS TO HEAVY-DUTY INDUSTRIAL
              COMPONENTS, WE TURN YOUR CAD DRAWINGS INTO REALITY.
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-4xl lg:max-w-5xl mx-auto mb-6 leading-relaxed font-medium">
              Our advanced laser cutting technology delivers precise, efficient,
              and consistent results for intricate designs and complex metal
              components. Delivering fast, high-volume production with tight
              tolerances and minimal material waste.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto mt-10">
              {stats.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                        <Icon className="text-orange-200" size={24} />
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-white">
                        {s.value}
                      </div>
                      <div className="text-xs sm:text-sm text-white/80 font-medium text-center">
                        {s.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <ServiceSooller />
      </header>

      {/* ─── ABOUT MACHINE SECTION (From PDF Page 2) ─── */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Machine Description */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
                Industrial Precision Machine
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                About Our <span className="text-orange-600">Laser Cutting</span> Machine
              </h2>
              <div className="p-6 rounded-2xl bg-white border border-gray-200/80 shadow-lg shadow-gray-100/50 space-y-4">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  Laser cutting uses a <strong>computer-guided, focused light beam</strong> to melt
                  or vaporize metals like stainless steel, aluminum, and mild steel with
                  extreme precision.
                </p>
                <p className="text-gray-600 text-base leading-relaxed">
                  Delivering fast, efficient results suitable for <strong>mass production</strong>,
                  it handles intricate designs and tight tolerances across varying
                  thicknesses—depending on laser power—while <strong>keeping material waste to a minimum</strong>.
                </p>
              </div>

              {/* Key Technical Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-orange-50/70 border border-orange-100">
                  <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-sm font-semibold text-gray-800">
                    Computer-Guided CNC Precision
                  </span>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-orange-50/70 border border-orange-100">
                  <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-sm font-semibold text-gray-800">
                    Tight Tolerances Across Thicknesses
                  </span>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-orange-50/70 border border-orange-100">
                  <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-sm font-semibold text-gray-800">
                    Burr-Free, Smooth Edge Quality
                  </span>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-orange-50/70 border border-orange-100">
                  <CheckCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-sm font-semibold text-gray-800">
                    Minimum Material Scrap & Waste
                  </span>
                </div>
              </div>
            </div>

            {/* Right Machine Showcase Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-orange-100/80 bg-white group hover:shadow-orange-500/10 transition-all duration-500">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-bl-3xl pointer-events-none" />
                <img
                  src="/image copy 2.png"
                  alt="About Our Laser Cutting Machine at ATC Al Suwaidi"
                  title="Al Suwaidi Laser Cutting Machine"
                  className="w-full h-auto max-h-[500px] object-contain sm:object-cover mx-auto transform group-hover:scale-105 transition-all duration-700"
                />
                <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 to-zinc-900 text-white flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                      CNC Fiber Laser Technology
                    </p>
                    <p className="text-sm font-semibold text-white">
                      High-Precision Heavy-Duty Metal Fabrication
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 flex-shrink-0">
                    <Sparkles size={20} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES GRID (From PDF Page 2) ─── */}
      <section className="py-20 bg-gradient-to-b from-orange-50/40 via-white to-slate-50 relative overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute top-10 right-10 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Our Laser Cutting <span className="text-orange-600">Capabilities</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Engineered for versatility, accuracy and speed. We handle full turnkey laser
              cutting projects for contractors, manufacturers and creative designers across Qatar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-white border border-orange-100/80 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 group shadow-sm hover:shadow-xl relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-orange-100/70 to-transparent rounded-bl-3xl pointer-events-none group-hover:from-orange-200/70 transition-all duration-300" />

                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white mb-6 shadow-md shadow-orange-500/20 group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300">
                      <Icon size={26} />
                    </div>

                    <span className="inline-block text-xs font-bold text-orange-600 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/60 mb-3 uppercase tracking-wide">
                      {c.highlight}
                    </span>

                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-3 leading-snug">
                      {c.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── METALS WE CUT (Material Compatibility From PDF Page 2) ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
              Material Compatibility
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Metals <span className="text-orange-600">We Cut</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              We work with a wide range of materials and grades, delivering pristine cuts
              optimized for each material's unique thermal properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metals.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-orange-100/80 bg-white hover:border-orange-500/50 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-100/50 to-transparent rounded-bl-3xl pointer-events-none group-hover:from-orange-200/60 transition-all duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200/60">
                      {m.tag}
                    </span>
                    <CheckCircle className="text-green-600" size={18} />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1.5 group-hover:text-orange-600 transition-colors">
                    {m.name}
                  </h3>

                  <p className="text-xs font-semibold text-orange-600/80 mb-3 tracking-wide">
                    {m.grades}
                  </p>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* CTA Card inside Grid */}
            <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-orange-500 to-red-600 text-white flex flex-col justify-between shadow-xl relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 text-white uppercase tracking-wider inline-block">
                  Custom Materials
                </span>
                <h3 className="text-lg sm:text-xl font-bold mt-4 mb-2 leading-snug">
                  Need a Specific Alloy or Thickness?
                </h3>
                <p className="text-xs sm:text-sm text-orange-100 leading-relaxed">
                  Send us your CAD file and material requirements for an instant feasibility review
                  and quote.
                </p>
              </div>

              <div className="pt-6">
                <Link
                  to="/get-quote"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white text-orange-600 font-semibold text-sm hover:bg-orange-50 transition-colors shadow-md"
                >
                  <span>Submit CAD File</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── APPLICATIONS & EXAMPLES (From PDF Page 2) ─── */}
      <section className="py-20 bg-gradient-to-b from-white via-orange-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
              Proven Project Examples
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Applications & <span className="text-orange-600">Examples</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Precision cutting for industrial, architectural, decorative, and custom metal applications.
            </p>

            {/* Filter buttons */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {[
                { id: "all", label: "All Works" },
                { id: "architectural", label: "Architectural & Gates" },
                { id: "decorative", label: "Artwork & Signage" },
                { id: "industrial", label: "Industrial & Pipes" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveCategory(f.id)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    activeCategory === f.id
                      ? "bg-orange-600 text-white shadow-md shadow-orange-500/25"
                      : "bg-white text-gray-700 border border-orange-100 hover:bg-orange-50/60"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Applications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApps.map((app, idx) => (
              <div
                key={idx}
                className="rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-orange-100/80 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div className="relative h-60 sm:h-64 overflow-hidden bg-zinc-900">
                  <img
                    src={app.image}
                    alt={app.title}
                    title={app.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />

                  <button
                    onClick={() => setSelectedImage(app.image)}
                    className="absolute top-3 right-3 p-2 rounded-xl bg-black/50 backdrop-blur-md text-white hover:bg-orange-600 transition-colors shadow-md"
                    aria-label="Enlarge image"
                  >
                    <Maximize2 size={16} />
                  </button>

                  <span className="absolute bottom-3 left-3 text-xs font-semibold px-3 py-1 rounded-full bg-orange-600 text-white uppercase tracking-wider shadow-md">
                    {app.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1.5 group-hover:text-orange-600 transition-colors leading-snug">
                      {app.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {app.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-orange-50 flex items-center justify-between text-xs font-medium text-orange-600">
                    <span>Precision Cut at ATC Qatar</span>
                    <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIRECT CONTACT & QUOTE SECTION (From PDF Page 1) ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">
              Get Started Today
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Ready to Turn Your <span className="text-orange-600">CAD Drawings</span> into Reality?
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Contact our engineering team in Industrial Area, Doha or send your drawings for a rapid quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Phone Card */}
            <div className="p-8 rounded-3xl bg-orange-50/60 border border-orange-100 text-center space-y-3 hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center mx-auto shadow-md">
                <Phone size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Direct Phone Support</h3>
              <div className="space-y-1 text-sm font-semibold text-gray-700">
                <p><a href="tel:+97451379369" className="hover:text-orange-600">+974 51379369</a></p>
                <p><a href="tel:+97451711104" className="hover:text-orange-600">+974 5171 1104</a></p>
                <p><a href="tel:+97444601087" className="hover:text-orange-600">+974 44601087</a></p>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-8 rounded-3xl bg-orange-50/60 border border-orange-100 text-center space-y-3 hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center mx-auto shadow-md">
                <Mail size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Official Emails</h3>
              <div className="space-y-1 text-xs sm:text-sm text-gray-700 break-all font-medium">
                <p><a href="mailto:sales@alsuwaiditechnical.com" className="font-bold text-orange-600 hover:underline">sales@alsuwaiditechnical.com</a></p>
                <p><a href="mailto:info@alsuwaiditechnical.com" className="hover:text-orange-600">info@alsuwaiditechnical.com</a></p>
                <p><a href="mailto:suwaidigroup@yahoo.com" className="hover:text-orange-600">suwaidigroup@yahoo.com</a></p>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-8 rounded-3xl bg-orange-50/60 border border-orange-100 text-center space-y-3 hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center mx-auto shadow-md">
                <MapPin size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Workshop & Office</h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                Street No. 18, Gate No. 35, P.O. Box – 40600,<br />
                Industrial Area, Doha, Qatar
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold text-lg shadow-xl shadow-orange-500/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>Submit Your Project Requirements Online</span>
              <ArrowRight size={20} />
            </Link>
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

import React, { useState, useEffect } from "react";
import {
  FaChevronRight,
  FaTimes,
  FaExternalLinkAlt,
  FaRocket,
  FaPlay,
  FaAward,
  FaUsers,
  FaCog,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ScrollReveal, { bidirectionalViewport, SCROLL_EASE } from "../Component/ScrollReveal";
import GetDemoSection from "../Component/GetDemoSection";
import MainProductsComponent from "../Component/MainProductsComponent";
import ServiceSooller from "../Component/ServiceSooller";

const PROJECTS = [
  {
    id: "sewage-tanker",
    title: "Sewage Tanker",
    subtitle: "Heavy-duty tanker for municipal & industrial use",
    thumb: "/Cormercila/Sewage Tank.png",
    short:
      "Robust sewage tanker designed for heavy transport and discharge operations.",
    specs: [
      ["Overall Length", "8060 mm"],
      ["Diameter", "1950 mm"],
      ["Shell Thickness", "6 mm"],
      ["Baffle Plate Thickness", "6 mm"],
      ["Dish End Thickness", "6 mm"],
      ["Baffle Plates", "4 Nos."],
      ["Man Hole", "2 Nos (450 mm Dia)"],
      ["Suction Valve", '3" – Two Nos.'],
      ["Delivery Valve", '4" – Four Nos.'],
      ["Main Axle", "356 “I” Beam"],
      ["Bogie Axle", "32 Ton Capacity"],
      ["Side Marker Lights", "6 Nos each side"],
      ["Finish", "External Two Coat Epoxy"],
    ],
    category: "Vehicle Bodies",
  },
  {
    id: "low-bed",
    title: "Low Bed Trailer",
    subtitle: "Heavy haulage low bed trailer",
    thumb: "/Cormercila/low bed trailer (spec).png",
    short:
      "Low bed for transporting heavy machinery with high-strength chassis & bogie axles.",
    specs: [
      ["Overall Length", "16000 mm"],
      ["Width", "3200 mm"],
      ["Height (from ground)", "1150 mm"],
      ["Chassis", "533 x 210 x 92 Kg/m I Beam"],
      ["Side Beam", "350 x 175 x 49.6 Kg/m I Beam"],
      ["Cross Members", "150 x 75 x 14 Kg/m"],
      ["Floor", "5 mm Checkered Plate"],
      ["Axle", "3 x 16 Ton (Under Slung Suspension)"],
      ["King Pin", '2" standard'],
      ["Finish", "Two Coat Epoxy"],
      ["Side Marker Lights", "8 Nos each side"],
    ],
    category: "Trailers",
  },
  {
    id: "flat-bed-trailer",
    title: "Flat Bed Trailer",
    subtitle: "Multi-purpose flatbed trailer",
    thumb: "/Cormercila/Flatbed Trailer  product card.png",
    short:
      "Flatbed trailer for container & bulk cargo — durable chassis and checkered floor.",
    specs: [
      ["Overall Length", "12500 mm"],
      ["Width", "2500 mm"],
      ["Chassis", "400 x 200 x 66 Kg/m I Beam"],
      ["Cross Members", "4 mm Thick MS Brackets"],
      ["Floor", "3 mm Checkered Plate"],
      ["Bogie Axle", "32 Ton Capacity"],
      ["Finish", "Two Coat Epoxy"],
      ["Side Marker Lights", "6 Nos each side"],
    ],
    category: "Trailers",
  },
  {
    id: "electric-service-cabinet",
    title: "Electrical Service Cabinet",
    subtitle: "Utility-approved electrical enclosure",
    thumb: "/Electrical Service Cabinet copy.png",
    short:
      "The Electrical Service Cabinet is designed to safely house electrical service connections and associated components. It provides protection against environmental exposure while allowing easy access for inspection, servicing, and meter reading. Suitable for outdoor installation and long-term utility use.",
    specs: [
      ["Construction", "Durable aluminium body"],
      ["Access", "Secure lockable service door"],
      ["Ventilation", "Proper ventilation for heat dissipation"],
      ["Installation", "Suitable for outdoor electrical installations"],
      ["Dimensions", "830 × 600 × 230 mm"],
    ],
    category: "Cabinets",
  },

  {
    id: "water-service-cabinet-1",
    title: 'Water Service Cabinet – 1" Dia',
    subtitle: "Single water meter cabinet",
    thumb: "/Water Service Cabinet 1 Dia copy 2.png",
    short:
      "The Water Service Cabinet – 1” Dia is designed to house a single domestic water meter and service pipe. It protects the meter from damage while allowing clear visibility and easy access for inspection and maintenance.",
    specs: [
      ["Application", "Single water meter installation"],
      ["Construction", "Weather-resistant aluminium enclosure"],
      ["Access", "Easy inspection and maintenance access"],
      ["Pipe Size", "For 15–42 mm dia pipe"],
      ["Dimensions", "830 × 300 × 230 mm"],
    ],
    category: "Cabinets",
  },

  {
    id: "water-service-cabinet-2",
    title: 'Water Service Cabinet – 2" Dia',
    subtitle: "High-capacity water meter cabinet",
    thumb: "/Water service cabinet 2 Dia copy 2.png",
    short:
      "The Water Service Cabinet – 2” Dia is suitable for larger water service connections requiring higher flow capacity. It offers sufficient internal space for larger pipes while ensuring protection, accessibility, and compliance with utility standards.",
    specs: [
      ["Application", "High-capacity water service connections"],
      ["Construction", "Strong and durable aluminium body"],
      ["Design", "Utility-compliant outdoor design"],
      ["Pipe Size", "For 54 mm dia pipe"],
      ["Dimensions", "750 × 650 × 300 mm"],
    ],
    category: "Cabinets",
  },
  {
    id: "fabrication-works",
    title: "Fabrication & Structural Works",
    subtitle: "Heavy & medium structural steel fabrication",
    thumb: "/Structural Steel Fabrication copy 2.png",
    short:
      "Custom fabrication including sheds, warehouses, cable trays, panels and structural assemblies.",
    specs: [
      ["Services", "Welding, Die Making, Machining, Fabricating"],
      ["Materials", "MS, SS, All grades as per spec"],
      ["Finish", "Sandblasting & two coat epoxy painting"],
    ],
    category: "Fabrication",
  },
  {
    id: "fuel-tanker",
    title: "Fuel Tanker Trailer",
    subtitle: "High-capacity fuel transport tanker",
    thumb: "/Cormercila/Tank Trailer.png",
    short:
      "Specialized fuel tanker with safety features for petroleum product transportation.",
    specs: [
      ["Overall Length", "12000 mm"],
      ["Diameter", "2200 mm"],
      ["Capacity", "35000 Liters"],
      ["Shell Thickness", "8 mm"],
      ["Compartments", "4 Nos."],
      ["Safety Valves", "Emergency shut-off system"],
      ["Loading System", "Bottom loading with API coupling"],
      ["Discharge Pump", "Self-priming centrifugal"],
      ["Axle Configuration", "3 x 13 Ton BPW Axles"],
      ["Braking System", "Air brake with ABS"],
      ["Finish", "Specialized fuel-resistant coating"],
    ],
    category: "Tankers",
  },
  {
    id: "container-trailer",
    title: "Container Trailer",
    subtitle: "20ft & 40ft container transport trailer",
    thumb: "/Container Trailer.jpg",
    short:
      "Multi-purpose container trailer with twist locks and adjustable chassis for standard containers.",
    specs: [
      ["Overall Length", "13600 mm"],
      ["Width", "2500 mm"],
      ["Container Size", "20ft & 40ft compatible"],
      ["Chassis", "450 x 200 x 72 Kg/m I Beam"],
      ["Twist Locks", "8 Nos automatic"],
      ["Landing Legs", "Heavy duty mechanical"],
      ["Suspension", "Air suspension system"],
      ["Axles", "3 x 13 Ton capacity"],
      ["King Pin", '2" & 3.5" compatible'],
      ["Finish", "Hot dip galvanized"],
    ],
    category: "Trailers",
  },
  {
    id: "mobile-workshop",
    title: "Mobile Workshop Unit",
    subtitle: "Self-contained mobile maintenance facility",
    thumb: "/Cormercila/Mobile Workshop Truck.png",
    short:
      "Fully equipped mobile workshop with tools, compressor, and service equipment for field operations.",
    specs: [
      ["Overall Length", "8500 mm"],
      ["Width", "2500 mm"],
      ["Height", "3200 mm"],
      ["Workshop Area", "15 sq meters"],
      ["Power Supply", "25 KVA Generator"],
      ["Air Compressor", "500 CFM capacity"],
      ["Tool Storage", "Organized cabinet system"],
      ["Lifting Equipment", "2 Ton crane"],
      ["Welding Setup", "AC/DC welding station"],
      ["Climate Control", "AC & heating system"],
      ["Safety Features", "Fire suppression system"],
    ],
    category: "Mobile Units",
  },
  {
    id: "cement-mixer",
    title: "Cement Mixer Truck",
    subtitle: "Ready-mix concrete transport & delivery",
    thumb: "/Cement Mixer Truck.jpg",
    short:
      "High-capacity cement mixer with hydraulic drum rotation for concrete delivery operations.",
    specs: [
      ["Drum Capacity", "8 cubic meters"],
      ["Drum Material", "High-strength steel"],
      ["Rotation Speed", "0-14 RPM variable"],
      ["Hydraulic System", "Closed loop system"],
      ["Discharge Height", "1200 mm"],
      ["Water Tank", "500 Liters capacity"],
      ["Chute Length", "3000 mm extendable"],
      ["Drive System", "PTO driven hydraulic"],
      ["Control System", "Joystick operation"],
      ["Finish", "Corrosion resistant coating"],
    ],
    category: "Concrete Equipment",
  },
  {
    id: "crane-truck",
    title: "Mobile Crane Truck",
    subtitle: "Heavy lifting mobile crane solution",
    thumb: "/Cormercila/Boom Truck.png",
    short:
      "Truck-mounted crane with telescopic boom for construction and industrial lifting operations.",
    specs: [
      ["Lifting Capacity", "25 Tons"],
      ["Boom Length", "30 meters telescopic"],
      ["Outrigger Span", "6.2 x 6.0 meters"],
      ["Rotation", "360° continuous"],
      ["Hydraulic System", "Load sensing system"],
      ["Control", "Radio remote + cabin"],
      ["Stabilizers", "4 x hydraulic outriggers"],
      ["Safety Systems", "Load moment indicator"],
      ["Power", "Engine PTO driven"],
      ["Certification", "CE marked"],
    ],
    category: "Lifting Equipment",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <div
      className="bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <FaRocket size={13} className="text-orange-200" />
              PROJECT PORTFOLIO & ENGINEERING EXCELLENCE
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              OUR{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-100 to-white">
                PROJECTS
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Showcasing 32+ Years of Engineering Excellence & Quality Craftsmanship
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Explore our comprehensive portfolio of successfully completed
              industrial projects including heavy-duty trailers, precision
              fabrication works, KAHRAMAA-approved cabinets, and custom
              engineering solutions that define Qatar's infrastructure
              development.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3 justify-center mb-10"
            >
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("projects-grid")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none bg-white text-orange-600 font-semibold text-sm shadow-lg hover:bg-orange-50 transition-all cursor-pointer"
              >
                <FaRocket size={15} />
                <span>View Our Projects</span>
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-semibold text-sm hover:bg-white/20 transition-all"
              >
                <span>Request Custom Project</span>
                <FaChevronRight size={13} />
              </Link>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-4xl mx-auto"
            >
              {[
                { value: "3500+", label: "Projects Completed", icon: FaAward },
                { value: "32+", label: "Years Experience", icon: FaCog },
                { value: "80+", label: "Expert Team", icon: FaUsers },
                { value: "98%", label: "Client Satisfaction", icon: FaAward },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md rounded-[5px] p-4 sm:p-5 border border-white/20 hover:bg-white/15 transition-all"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="p-2.5 rounded-none bg-white/15">
                      <stat.icon className="text-orange-200" size={18} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-white/85 font-normal text-center">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        <ServiceSooller />
      </section>

      <MainProductsComponent />

      {/* Projects Grid Section */}
      <section
        id="projects-grid"
        className="py-10 md:py-12 bg-gradient-to-br from-white to-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 px-4 py-1.5 rounded-none text-xs font-semibold uppercase tracking-wider mx-auto mb-3">
              PROJECT SHOWCASE
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Featured{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                Projects
              </span>
            </h2>
            <p className="mt-2.5 text-slate-600 max-w-2xl mx-auto text-sm md:text-base font-normal">
              Representative projects & shop-fabricated equipment — specs and
              highlights from our portfolio.
            </p>

            {/* Category Filter Tabs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-none text-xs font-medium border transition-all cursor-pointer ${
                    activeCategory === cat
                      ? "bg-gradient-to-r from-orange-600 to-red-500 text-white border-transparent shadow-sm"
                      : "bg-white text-slate-600 border-gray-200 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 overflow-x-clip">
            {filteredProjects.map((p, i) => (
              <ScrollReveal
                key={p.id}
                index={i}
                delay={(i % 3) * 0.03}
                as="article"
                className="group relative bg-white rounded-[5px] overflow-hidden border border-gray-200/80 hover:border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between"
              >
                <span className="absolute top-0 left-0 right-0 z-10 h-1 bg-gradient-to-r from-orange-500 to-red-500" />

                <div>
                  {/* top image area */}
                  <div className="h-48 bg-slate-100 flex items-center justify-center overflow-hidden border-b border-gray-100">
                    <img
                      src={p.thumb}
                      alt={p.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' alignment-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%239ca3af'%3EProject Image%3C/text%3E%3C/svg%3E";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-5 md:p-6 pb-0">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-orange-600 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-normal">{p.subtitle}</p>

                    <p className="text-sm text-slate-600 mt-3 line-clamp-3 font-normal leading-relaxed">
                      {p.short}
                    </p>
                  </div>
                </div>

                <div className="p-5 md:p-6 pt-4 mt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(p)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-600 to-red-500 text-white text-xs sm:text-sm rounded-none font-medium shadow-sm hover:shadow-md hover:scale-[1.02] transition cursor-pointer"
                    aria-haspopup="dialog"
                    aria-controls={`project-modal-${p.id}`}
                  >
                    View Details <FaChevronRight size={11} />
                  </button>

                  <span className="text-xs text-slate-500 px-2.5 py-1 border border-gray-200 rounded-none font-normal">
                    {p.category}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* modal */}
          {selected && (
            <div
              id={`project-modal-${selected.id}`}
              role="dialog"
              aria-modal="true"
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            >
              {/* BACKDROP */}
              <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={() => setSelected(null)}
              />

              {/* MODAL */}
              <div className="relative z-10 w-full max-w-3xl bg-white rounded-[5px] shadow-2xl max-h-[90vh] flex flex-col overflow-hidden">
                {/* HEADER */}
                <div className="flex items-start justify-between gap-3 px-5 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white shrink-0">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold">
                      {selected.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-orange-100">
                      {selected.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close details"
                    className="p-1.5 rounded-none bg-white/20 hover:bg-white/30 transition shrink-0 cursor-pointer"
                  >
                    <FaTimes />
                  </button>
                </div>

                {/* CONTENT */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-6 min-h-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* LEFT */}
                    <div>
                      <div className="w-full h-44 sm:h-48 bg-slate-100 rounded-none overflow-hidden border border-gray-200">
                        <img
                          src={selected.thumb}
                          alt={selected.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <p className="mt-4 text-sm text-slate-600 leading-relaxed font-normal">
                        {selected.short}
                      </p>

                      <Link
                        to="/contact"
                        onClick={() => setSelected(null)}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:underline"
                      >
                        Request Similar Project <FaExternalLinkAlt size={12} />
                      </Link>
                    </div>

                    {/* RIGHT */}
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3 text-base">
                        Technical Specifications
                      </h4>

                      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                        {selected.specs.map(([k, v], idx) => (
                          <div
                            key={idx}
                            className="flex items-start justify-between gap-3 bg-slate-50 rounded-none p-2.5 border border-gray-200/70"
                          >
                            <div className="text-xs sm:text-sm text-slate-600">{k}</div>
                            <div className="text-xs sm:text-sm font-semibold text-slate-900 text-right">
                              {v}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 text-xs text-slate-500">
                        Specifications are extracted from company technical
                        sheets.
                      </div>
                    </div>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="px-5 py-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row gap-3 justify-end shrink-0">
                  <Link
                    to="/contact"
                    onClick={() => setSelected(null)}
                    className="w-full sm:w-auto text-center px-5 py-2 rounded-none bg-gradient-to-r from-orange-600 to-red-500 text-white text-sm font-medium hover:shadow-md transition"
                  >
                    Enquire About This
                  </Link>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="w-full sm:w-auto px-5 py-2 rounded-none border border-gray-300 bg-white text-gray-700 text-sm font-medium hover:bg-gray-50 transition cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* CSS Animations */}
          <style>{`
            @keyframes fadeInUp {
              from { opacity: 0; transform: translateY(16px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      </section>

      <GetDemoSection />

      {/* Our Completed Projects Section */}
      <section className="py-10 md:py-12 bg-slate-50/70 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-8 md:mb-10 max-w-3xl"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2.5 tracking-tight">
              Our Completed{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                Projects
              </span>
            </h3>
            <p className="text-gray-600 text-sm sm:text-base font-normal">
              A glimpse of our successfully completed industrial and mechanical
              projects
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
            {[
              {
                title: "Industrial Sheet Metal Fabrication",
                category: "Manufacturing",
                desc: "Custom sheet metal fabrication for industrial applications with high precision.",
              },
              {
                title: "Automotive Engine Overhaul",
                category: "Automotive",
                desc: "Complete engine rebuilding and performance optimization project.",
              },
              {
                title: "Brake & Suspension System Upgrade",
                category: "Mechanical",
                desc: "Heavy-duty brake and suspension upgrade for fleet vehicles.",
              },
              {
                title: "Powder Coating Line Setup",
                category: "Surface Treatment",
                desc: "Installation of automated powder coating and finishing system.",
              },
              {
                title: "Factory Equipment Assembly",
                category: "Assembly",
                desc: "Mechanical assembly and testing of factory machinery units.",
              },
              {
                title: "Quality Inspection & Testing Unit",
                category: "Quality Control",
                desc: "Setup of inspection and functional testing station.",
              },
            ].map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ delay: (idx % 3) * 0.03, duration: 0.55, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative w-full rounded-[5px] overflow-hidden bg-white border border-gray-200/80 hover:border-orange-300 p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />

                {/* Category */}
                <span className="inline-block mb-3 px-2.5 py-0.5 text-xs font-semibold rounded-none bg-orange-50 border border-orange-200 text-orange-700">
                  {project.category}
                </span>

                {/* Title */}
                <h4 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors text-lg mb-2">
                  {project.title}
                </h4>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed font-normal">
                  {project.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

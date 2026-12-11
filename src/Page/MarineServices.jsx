import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ScrollReveal, {
  bidirectionalViewport,
  SCROLL_EASE,
} from "../Component/ScrollReveal";
import {
  FaShip,
  FaAnchor,
  FaCog,
  FaTools,
  FaWrench,
  FaIndustry,
} from "react-icons/fa";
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
  { value: "95%", label: "Client Satisfaction", icon: CheckCircle },
  { value: "ISO 9001:2015", label: "Certified Quality", icon: Award },
];

const serviceCategories = [
  {
    href: "#marine-services",
    title: "MARINE & VESSEL EQUIPMENT",
    desc: "Critical systems for propulsion, maneuvering, and onboard operations",
    icon: FaShip,
    accent: "from-blue-500 to-cyan-600",
    dotColor: "bg-blue-500",
    items: [
      "Main propulsion engines",
      "Auxiliary diesel generators",
      "Marine gearboxes & reduction gears",
      "Propeller & intermediate shafts",
      "Rudder & Steering Gear Component Services",
      "Stern Tube & Bearing Services",
      "Winch & Windlass Services",
      "Thruster (Bow & Stern) Services",
    ],
  },
  {
    href: "#shipyard-services",
    title: "SHIPYARD & DOCK EQUIPMENT",
    desc: "Heavy-duty equipment supporting vessel handling and port operations",
    icon: FaIndustry,
    accent: "from-emerald-500 to-green-600",
    dotColor: "bg-emerald-500",
    items: [
      "Dry dock capstans & hauling winches",
      "Slipway rollers & rails",
      "Dock Crane Component Services",
      "Floating dock ballast systems",
      "Mooring dolphins & bollards",
    ],
  },
  {
    href: "#heavy-equipment-services",
    title: "HEAVY EQUIPMENT ENGINEERING",
    desc: "High-wear components for construction and industrial machinery",
    icon: FaCog,
    accent: "from-slate-700 to-slate-900",
    dotColor: "bg-slate-700",
    items: [
      "Excavators, loaders & forklifts",
      "Crane Component Services",
    ],
  },
  {
    href: "#specialized-services",
    title: "SPECIALIZED MARINE COMPONENTS",
    desc: "Marine-specific parts exposed to extreme loads and environments",
    icon: FaAnchor,
    accent: "from-orange-500 to-red-600",
    dotColor: "bg-orange-500",
    items: [
      "Rudder Stock & Pintle Services",
      "Deck Machinery Gear Services",
      "Anchor Chain Link Repair Machining",
      "Fairleads & rollers",
      "Hatch Cover Roller & Track Services",
    ],
  },
];

const marineServices = [
  {
    title: "Main Propulsion Engine Services",
    description:
      "Precision machining and reconditioning of main propulsion engine components to restore original performance parameters and ensure safe, efficient vessel operation. Our work focuses on maintaining correct tolerances, alignment, and surface finishes critical to engine reliability.",
    capabilities:
      "Crankshaft machining, cylinder liner boring & honing, piston refurbishment.",
    benefits: [
      "Restored engine efficiency",
      "Accurate component alignment",
      "Extended engine service life",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Main Propulsion Engine Services.png",
    icon: FaCog,
  },
  {
    title: "Auxiliary Diesel Generator Services",
    description:
      "Auxiliary generators are essential for onboard power supply. We support their mechanical integrity through precision machining and component correction, ensuring dependable electrical generation for navigation, safety systems, and onboard operations.",
    capabilities:
      "Generator engine machining, shaft alignment, bearing seating correction.",
    benefits: [
      "Reliable power supply",
      "Smooth generator operation",
      "Reduced breakdown risk",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Auxiliary Diesel Generator Services.png",
    icon: FaTools,
  },
  {
    title: "Marine Gearbox & Reduction Gear Services",
    description:
      "Marine gearboxes and reduction gears must transmit power smoothly under variable loads. We provide machining and alignment support to restore gear accuracy and bearing integrity, reducing noise, vibration, and premature failures.",
    capabilities:
      "Gear machining, shaft grinding, bearing housing correction.",
    benefits: [
      "Smooth power transfer",
      "Reduced vibration and noise",
      "Longer gearbox lifespan",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Marine Gearbox & Reduction Gear Services.png",
    icon: FaCog,
  },
  {
    title: "Propeller & Intermediate Shaft Services",
    description:
      "We machine and align propeller and intermediate shafts to correct runout, surface damage, and alignment issues that directly impact propulsion efficiency and bearing life.",
    capabilities: "Shaft straightening, grinding, alignment correction.",
    benefits: [
      "Vibration-free operation",
      "Accurate shaft alignment",
      "Improved propulsion efficiency",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Propeller & Intermediate Shaft Services.png",
    icon: FaShip,
  },
  {
    title: "Rudder & Steering Gear Component Services",
    description:
      "Steering reliability is critical for vessel safety. We recondition rudder and steering gear components to ensure smooth, responsive maneuvering under all operating conditions.",
    capabilities:
      "Rudder component machining, steering gear alignment, bush & bearing fitting.",
    benefits: [
      "Reliable steering control",
      "Smooth maneuvering",
      "Enhanced operational safety",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Rudder & Steering Gear Component Services.png",
    icon: FaWrench,
  },
  {
    title: "Stern Tube & Bearing Services",
    description:
      "We support stern tube assemblies by restoring bearing housings and alignment to ensure smooth shaft rotation and effective sealing.",
    capabilities:
      "Bearing housing repair, sleeve machining, alignment correction.",
    benefits: ["Reduced wear", "Stable shaft support", "Longer bearing life"],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Stern Tube & Bearing Services.png",
    icon: FaTools,
  },
  {
    title: "Winch & Windlass Services",
    description:
      "Deck machinery is subjected to heavy loads and harsh environments. We provide machining and repair support for winches and windlasses used in anchoring, mooring, and towing operations.",
    capabilities: "Drum machining, shaft repair, gear refurbishment.",
    benefits: [
      "Safe load handling",
      "Reliable deck operations",
      "Improved equipment durability",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Winch & Windlass Services.png",
    icon: FaAnchor,
  },
  {
    title: "Thruster (Bow & Stern) Services",
    description:
      "Thrusters are vital for precise vessel positioning during docking and maneuvering. We support thruster components through machining and alignment services to maintain stable thrust performance.",
    capabilities: "Shaft machining, housing repair, component alignment.",
    benefits: [
      "Improved maneuverability",
      "Smooth thruster operation",
      "Reduced mechanical stress",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Thruster (Bow & Stern) Services.png",
    icon: FaShip,
  },
];

const shipyardServices = [
  {
    title: "Dry Dock Capstan & Hauling Winch Services",
    description:
      "We machine and refurbish dock handling equipment to ensure safe and efficient vessel movement during docking and maintenance operations.",
    capabilities: "Shaft machining, drum repair, gear alignment.",
    benefits: [
      "Safe vessel handling",
      "Heavy-duty performance",
      "Reduced downtime",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Dry Dock Capstan & Hauling Winch Services.png",
    icon: FaIndustry,
  },
  {
    title: "Slipway Roller & Rail Services",
    description:
      "Precision machining and alignment of slipway rollers and rails for smooth vessel launching and retrieval.",
    capabilities: "Roller machining, rail alignment correction.",
    benefits: [
      "Smooth vessel movement",
      "Accurate load distribution",
      "Reduced structural stress",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Slipway Roller & Rail Services.png",
    icon: FaTools,
  },
  {
    title: "Dock Crane Component Services",
    description:
      "Dock cranes rely on precise mechanical components for safe lifting. Machining support restores accuracy and load reliability.",
    capabilities:
      "Slew ring machining support, pin and shaft refurbishment, bearing housing correction.",
    benefits: [
      "Safe lifting operations",
      "Accurate load control",
      "Extended crane life",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Dock Crane Component Services.png",
    icon: FaCog,
  },
  {
    title: "Floating Dock Ballast System Services",
    description:
      "Floating dock ballast systems are essential for dock stability. Machining and alignment support ensures reliable ballast control.",
    capabilities:
      "Component machining, alignment correction, fitment support.",
    benefits: [
      "Controlled dock operation",
      "Reliable ballast performance",
      "Improved operational safety",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Floating Dock Ballast System Services.png",
    icon: FaWrench,
  },
  {
    title: "Mooring Dolphin & Bollard Services",
    description:
      "Mooring structures must withstand high loads and environmental exposure. Fabrication and repair services restore structural integrity.",
    capabilities:
      "Steel fabrication, welding repair, alignment and reinforcement work.",
    benefits: [
      "Secure vessel mooring",
      "Durable marine infrastructure",
      "Long-term reliability",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Mooring Dolphin & Bollard Services.png",
    icon: FaAnchor,
  },
];

const heavyEquipmentServices = [
  {
    title: "Excavator, Loader & Forklift Component Services",
    description:
      "Heavy equipment components are subject to continuous wear and impact. Machining services restore critical load-bearing parts.",
    capabilities:
      "Pin and bushing machining, joint refurbishment, wear surface build-up.",
    benefits: [
      "Reduced equipment downtime",
      "Improved operational efficiency",
      "Lower maintenance costs",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Excavator, Loader & Forklift Component Services.png",
    icon: FaIndustry,
  },
  {
    title: "Crane Component Services",
    description:
      "Crane components must meet strict safety and alignment requirements. Precision machining ensures reliable lifting performance.",
    capabilities:
      "Boom pin machining, sheave resurfacing, shaft alignment correction.",
    benefits: [
      "Safe lifting performance",
      "Accurate load movement",
      "Extended service life",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Crane Component Services.png",
    icon: FaCog,
  },
];

const specializedServices = [
  {
    title: "Rudder Stock & Pintle Services",
    description:
      "Rudder stocks and pintles form the primary load-bearing elements of a vessel's steering system. Precision machining and refurbishment services restore correct fitment, alignment, and load transfer to ensure safe and reliable rudder operation under continuous marine loading.",
    capabilities: "Machining and refurbishment of rudder stocks and pintles.",
    benefits: ["Reliable rudder support", "Improved steering durability"],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Rudder Stock & Pintle Services.png",
    icon: FaWrench,
  },
  {
    title: "Deck Machinery Gear Services",
    description:
      "Deck machinery gears operate under heavy loads during anchoring, mooring, and cargo handling. Precision gear machining and restoration ensure smooth torque transmission and reduced mechanical stress during deck operations.",
    capabilities:
      "Precision machining and restoration of deck machinery gears.",
    benefits: ["Smooth gear operation", "Reduced gear wear"],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Deck Machinery Gear Services.png",
    icon: FaCog,
  },
  {
    title: "Anchor Chain Link Repair Machining",
    description:
      "Anchor chains are critical safety components exposed to wear, deformation, and corrosion. Repair machining restores dimensional accuracy and load-bearing capability of damaged or worn anchor chain links.",
    capabilities:
      "Machining and correction of worn or damaged anchor chain links.",
    benefits: ["Safe anchoring operations", "Extended chain service life"],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Anchor Chain Link Repair Machining.png",
    icon: FaAnchor,
  },
  {
    title: "Fairlead & Roller Services",
    description:
      "Fairleads and rollers guide mooring lines and anchor chains under high tension. Machining and resurfacing services restore smooth contact surfaces, reducing friction and preventing premature line damage.",
    capabilities: "Machining and resurfacing of fairleads and rollers.",
    benefits: ["Smooth mooring line handling", "Reduced line wear"],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Fairlead & Roller Services.png",
    icon: FaTools,
  },
  {
    title: "Hatch Cover Roller & Track Services",
    description:
      "Hatch cover rollers and tracks are essential for smooth cargo access and weather protection. Precision machining and alignment services restore movement accuracy and reduce operational resistance.",
    capabilities:
      "Machining and alignment of hatch cover rollers and tracks.",
    benefits: [
      "Smooth hatch cover movement",
      "Improved cargo handling reliability",
    ],
    image:
      "/MARINE, SHIPYARD & HEAVY EQUIPMENT ENGINEERING SERVICES/file_zip/Hatch Cover Roller & Track Services.png",
    icon: FaShip,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Component Assessment",
    desc: "Detailed inspection and analysis of marine components and equipment condition.",
  },
  {
    step: "02",
    title: "Precision Machining",
    desc: "Advanced machining and restoration using marine-grade specifications.",
  },
  {
    step: "03",
    title: "Assembly & Alignment",
    desc: "Professional assembly with precise alignment and fitment verification.",
  },
  {
    step: "04",
    title: "Testing & Delivery",
    desc: "Comprehensive testing and quality assurance before component delivery.",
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
        {/* Text Side */}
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

export default function MarineServices() {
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
              <FaShip size={14} className="text-orange-200" />
              MARINE, SHIPYARD &amp; HEAVY EQUIPMENT ENGINEERING
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              MARINE &amp; SHIPYARD
              <span className="block text-orange-200 mt-1">
                ENGINEERING SERVICES
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Mission-Critical Marine Component Engineering
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal space-y-2.5"
            >
              <p>
                Al Suwaidi Technical Center delivers end-to-end machine shop and
                engineering support for marine vessels, shipyards, and heavy
                equipment operations. We specialize in handling mission-critical
                components that operate under extreme loads, corrosive
                environments, and continuous duty cycles — where precision,
                durability, and reliability are non-negotiable.
              </p>
              <p>
                Our services are designed to restore performance, extend
                equipment life, and reduce operational downtime, supporting both
                planned maintenance and urgent repair requirements.
              </p>
            </motion.div>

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
                <span>Request Marine Services Quote</span>
              </Link>

              <a
                href="#marine-services"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all"
              >
                <span>View Marine Services</span>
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

      {/* SERVICE CATEGORIES OVERVIEW */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              Service Domains
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
              Our <span className="text-orange-600">Service Categories</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Comprehensive engineering solutions across four specialized
              domains
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {serviceCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <ScrollReveal
                  key={cat.href}
                  index={idx}
                  delay={(idx % 4) * 0.06}
                  className="flex"
                >
                  <a
                    href={cat.href}
                    className="group relative bg-slate-50 hover:bg-white rounded-[5px] border border-slate-200 hover:border-orange-400 p-6 shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_28px_rgba(234,88,12,0.1)] transition-all flex flex-col w-full"
                  >
                    <div
                      className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cat.accent}`}
                    />
                    <div className="mb-4">
                      <div
                        className={`w-12 h-12 rounded-none bg-gradient-to-br ${cat.accent} flex items-center justify-center text-white mb-4 shadow-sm`}
                      >
                        <Icon size={22} />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 group-hover:text-orange-600 transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700 mt-auto pt-4 border-t border-slate-200">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className={`w-1.5 h-1.5 mt-1.5 shrink-0 ${cat.dotColor}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN SERVICES SECTIONS */}
      <main className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Marine & Vessel Equipment */}
          <section id="marine-services">
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Marine &amp; Vessel Systems
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                MARINE &amp; VESSEL{" "}
                <span className="text-orange-600">EQUIPMENT SERVICES</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Precision machining and engineering support for critical marine
                vessel components
              </p>
            </ScrollReveal>
            <div className="space-y-6">
              {marineServices.map((service, index) =>
                renderServiceArticle(
                  service,
                  index,
                  index % 2 === 1,
                  "Marine"
                )
              )}
            </div>
          </section>

          {/* Shipyard & Dock Equipment */}
          <section id="shipyard-services">
            <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Shipyard &amp; Port Infrastructure
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                SHIPYARD &amp; DOCK{" "}
                <span className="text-orange-600">EQUIPMENT SERVICES</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Comprehensive support for shipyard infrastructure and dock
                equipment
              </p>
            </ScrollReveal>
            <div className="space-y-6">
              {shipyardServices.map((service, index) =>
                renderServiceArticle(
                  service,
                  index,
                  (index + marineServices.length) % 2 === 1,
                  "Shipyard"
                )
              )}
            </div>
          </section>

          {/* Heavy Equipment Engineering */}
          <section id="heavy-equipment-services">
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Industrial &amp; Construction Fleet
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                HEAVY EQUIPMENT{" "}
                <span className="text-orange-600">ENGINEERING SERVICES</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Precision machining and repair for heavy industrial equipment
              </p>
            </ScrollReveal>
            <div className="space-y-6">
              {heavyEquipmentServices.map((service, index) =>
                renderServiceArticle(
                  service,
                  index,
                  (index + marineServices.length + shipyardServices.length) %
                    2 ===
                    1,
                  "Heavy Equipment"
                )
              )}
            </div>
          </section>

          {/* Specialized Marine Component Services */}
          <section id="specialized-services">
            <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                Mission-Critical Parts
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">
                SPECIALIZED MARINE{" "}
                <span className="text-orange-600">COMPONENT SERVICES</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Expert machining and refurbishment of specialized marine
                components
              </p>
            </ScrollReveal>
            <div className="space-y-6">
              {specializedServices.map((service, index) =>
                renderServiceArticle(
                  service,
                  index,
                  (index +
                    marineServices.length +
                    shipyardServices.length +
                    heavyEquipmentServices.length) %
                    2 ===
                    1,
                  "Specialized"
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
              Our <span className="text-orange-600">Marine Engineering</span>{" "}
              Process
            </h3>

            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Precision engineering approach for marine and heavy equipment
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

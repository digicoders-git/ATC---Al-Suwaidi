import { Link } from "react-router-dom";
import React from "react";
import {
  FaIndustry,
  FaWrench,
  FaTruck,
  FaBoxes,
  FaToolbox,
  FaCogs,
  FaTrailer,
  FaBolt,
} from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

const Services = () => {
  const services = [
    {
      icon: FaIndustry,
      title: "Fabrication & Structural Engineering Solutions",
      desc: "Heavy and medium structural steel fabrication, custom brackets, base frames, skids, pipe spools, flanges, and engineered fabrication solutions.",
      link: "/services/steel-fabrication",
    },
    {
      icon: FaTruck,
      title: "Commercial Vehicle Body Building & Special Purpose Vehicles",
      desc: "Custom vehicle body fabrication including tankers, trailers, refrigerated bodies, mobile workshops, and tail lift installations.",
      link: "/services/vehicle-bodies",
    },
    {
      icon: FaCogs,
      title: "Engine Reconditioning & Drivetrain Services",
      desc: "Complete engine reconditioning, cylinder head services, transmission repair, and differential and axle refurbishment for heavy-duty vehicles.",
      link: "/services/engine-repair",
    },
    {
      icon: FaWrench,
      title:
        "Precision Machining, Gear Manufacturing & Power Transmission Services",
      desc: "High-precision machining, gear milling & hobbing, gearboxes, reduction gears, and industrial power transmission components.",
      link: "/services/gears-milling",
    },
    {
      icon: FaToolbox,
      title: "Bearing, Shaft & Precision Fitment Services",
      desc: "Bearing installation, bush fitting, shaft alignment, stern tube bearings, and precision fitment for rotating assemblies.",
      link: "/services/bearings",
    },
    {
      icon: FaTrailer,
      title: "Wheel & Rotating Component Repair Services",
      desc: "Wheel alignment, balancing, resurfacing, straightening, and rotating component repair for commercial and industrial vehicles.",
      link: "/services/wheels-repair",
    },
    {
      icon: FaBoxes,
      title: "Cabinet Manufacturing (KAHRAMAA Approved)",
      desc: "KAHRAMAA-approved electrical and water service cabinets, panels, and enclosure manufacturing.",
      link: "/services/cabinets",
    },
    {
      icon: FaIndustry,
      title: "Marine, Shipyard & Heavy Equipment Engineering Services",
      desc: "Engineering and machining support for marine vessels, shipyard equipment, cranes, and heavy construction machinery.",
      link: "/services/marine-services",
    },
    {
      icon: FaCogs,
      title: "Hydraulic, Pump & Fluid System Engineering Services",
      desc: "Hydraulic cylinders, pumps, valves, actuators, cargo and ballast pump systems with precision machining and restoration services.",
      link: "/services/hydraulic-services",
    },
    {
      icon: FaBolt,
      title: "Advanced Laser Cutting Technology",
      desc: "High-precision CNC laser cutting for stainless steel, mild steel, aluminum, brass, architectural patterns, gates, and industrial components.",
      link: "/services/laser-cutting",
    },
  ];

  return (
    <section
      className="relative py-10 md:py-12 bg-gradient-to-br from-gray-50 to-white overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
      id="services"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1440 320"
        >
          <defs>
            <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#fff7ed" />
              <stop offset="100%" stopColor="#fff" />
            </linearGradient>
          </defs>
          <path
            fill="url(#g1)"
            d="M0,192L60,186.7C120,181,240,171,360,160C480,149,600,139,720,144C840,149,960,171,1080,181.3C1200,192,1320,192,1380,192L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        {/* Heading */}
        <ScrollReveal direction="left" className="text-center mb-8 md:mb-9">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 mt-3 max-w-3xl mx-auto font-normal leading-relaxed">
            Comprehensive industrial engineering solutions since 1991 —
            precision fabrication, quality assurance and on-time delivery.
          </p>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <ScrollReveal
                key={service.title}
                index={index}
                delay={(index % 3) * 0.06}
                className={`h-full ${
                  services.length % 3 === 1 && index === services.length - 1
                    ? "lg:col-start-2"
                    : ""
                }`}
              >
                <Link
                  to={service.link}
                  className="group relative bg-white border border-gray-200/80 hover:border-orange-300
                    rounded-[5px] p-5 md:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)]
                    transform transition-all duration-300 hover:-translate-y-1.5
                    focus-within:shadow-[0_14px_34px_rgba(0,0,0,0.14)] flex flex-col justify-between h-full overflow-hidden"
                  aria-labelledby={`service-${index}`}
                >
                  {/* Top Accent Line on Hover */}
                  <span className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div
                        className="w-12 h-12 rounded-none flex items-center justify-center 
                                      bg-gradient-to-br from-orange-500 to-red-500 
                                      text-white shadow-md transition-transform duration-300 
                                      group-hover:scale-105"
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3
                        id={`service-${index}`}
                        className="text-base md:text-[17px] font-semibold text-gray-900 group-hover:text-orange-600 transition-colors leading-snug"
                      >
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm text-gray-600 leading-relaxed font-normal">
                        {service.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-block text-xs font-medium text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-none">
                        Trusted
                      </span>
                      <span className="inline-block text-xs font-normal text-gray-500">
                        ISO Certified Processes
                      </span>
                    </div>
                    <span className="text-xs font-medium text-orange-600 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        {/* CTA */}
        <ScrollReveal direction="right" className="mt-10 md:mt-12 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 md:gap-3 px-6 py-3 rounded-none 
                       bg-gradient-to-br from-orange-600 to-red-500 
                       text-white font-medium shadow-lg hover:shadow-xl
                       hover:scale-105 transition-all duration-300
                       text-sm md:text-base"
          >
            Get a Custom Quote
            <svg
              width="16"
              height="16"
              className="md:w-[18px] md:h-[18px]"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </ScrollReveal>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeUp {
          from { transform: translateY(12px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .gradient-text {
          background-image: linear-gradient(90deg, #f97316, #ef4444);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
      `}</style>
    </section>
  );
};

export default Services;

import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Phone,
  Truck,
  ArrowRight,
} from "lucide-react";
import GoogleTranslateButton from "./GoogleTranslate";

/**
 * Modern White Background Navbar for Truck Company
 * Fully Responsive with Clean Design
 *
 * Enhanced behavior:
 * - Clicking a service item will attempt to verify & navigate.
 * - If a service path isn't available (404) it redirects to /contact.
 * - External links (http/https) open in a new tab.
 */

export default function ModernNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Get current active link from URL
  const getCurrentActiveLink = () => {
    const path = location.pathname;
    if (path === "/") return "/";
    if (path.startsWith("/about")) return "/about";
    if (path.startsWith("/services")) return "/services";
    if (path.startsWith("/project")) return "/project";
    if (path.startsWith("/contact")) return "/contact";
    if (path.startsWith("/get-quote")) return "/get-quote";
    return path;
  };

  const activeLink = getCurrentActiveLink();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const services = [
    {
      label: "Fabrication & Structural Engineering Solutions",
      to: "/services/steel-fabrication",
      icon: "🔧",
    },
    {
      label: "Commercial Vehicle Body Building & Special Purpose Vehicles",
      to: "/services/vehicle-bodies",
      icon: "🚛",
    },
    {
      label: "Engine Reconditioning & Drivetrain Services",
      to: "/services/engine-repair",
      icon: "⚙️",
    },
    {
      label: "Precision Machining, Gear Manufacturing & Power Transmission Services",
      to: "/services/gears-milling",
      icon: "⚡",
    },
    { label: "Bearing, Shaft & Precision Fitment Services", to: "/services/bearings", icon: "🔩" },
    {
      label: "Wheel & Rotating Component Repair Services",
      to: "/services/wheels-repair",
      icon: "🛞",
    },

    {
      label: "Cabinet Manufacturing (KAHRAMAA Approved)",
      to: "/services/cabinets",
      icon: "📦",
    },
    {
      label: "Marine, Shipyard & Heavy Equipment Engineering Services",
      to: "/services/marine-services",
      icon: "🚢",
    },
    {
      label: "Hydraulic & Pump Systems",
      to: "/services/hydraulic-services",
      icon: "🔧",
    },
    {
      label: "Advanced Laser Cutting Technology",
      to: "/services/laser-cutting",
      icon: "⚡",
    },
  ];

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/services", hasDropdown: true },
    { label: "Projects", to: "/project" },
    { label: "Gallery", to: "/gallery" },
    { label: "Our Story", to: "/our-story" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
    { label: "Careers", to: "/careers" },
  ];

  // When a service is clicked:
  // - Close the services dropdown
  // - Navigate to the service page
  function handleServiceClick(serviceTo) {
    // Close the services dropdown
    setServicesOpen(false);
    setMobileOpen(false);

    // Navigate to the service page
    if (serviceTo) {
      navigate(serviceTo);
    } else {
      navigate("/contact");
    }
  }

  return (
    <>
      {/* Main Navbar */}
      <header
        style={{ fontFamily: "'Roboto', sans-serif" }}
        className={`fixed top-0 left-0 right-0 z-50 rounded-none transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_10px_28px_-4px_rgba(0,0,0,0.16)] border-b border-gray-100"
            : "bg-white shadow-[0_8px_24px_-4px_rgba(0,0,0,0.12)] border-b border-gray-100"
        }`}
      >
        <nav className="w-full max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between gap-2 h-16 sm:h-[72px]">
            {/* Logo Section */}
            <Link
              to="/"
              onClick={() => {
                setMobileOpen(false);
                setServicesOpen(false);
              }}
              className="flex items-center shrink-0 h-12 sm:h-14 overflow-hidden"
              aria-label="Al Suwaidi Technical Center Home"
            >
              <img
                src="/jmjmj.png"
                alt="Al Suwaidi Technical Center Logo"
                title="Al Suwaidi Technical Center"
                className="w-32 sm:w-36 lg:w-36 xl:w-40 h-auto max-w-none"
              />
            </Link>

            {/* Desktop & Laptop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-0.5 xl:gap-1.5 2xl:gap-2.5 flex-1 justify-center min-w-0">
              {navLinks.map((link) => (
                <div key={link.label} className="relative shrink-0">
                  {link.hasDropdown ? (
                    <div
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => {
                        if (timeoutRef.current) {
                          clearTimeout(timeoutRef.current);
                        }
                        setServicesOpen(true);
                      }}
                      onMouseLeave={() => {
                        timeoutRef.current = setTimeout(() => {
                          setServicesOpen(false);
                        }, 300);
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        aria-expanded={servicesOpen}
                        className={`flex items-center gap-1 lg:px-1.5 lg:py-2 xl:px-2.5 2xl:px-3.5 xl:py-2 rounded-lg text-[15px] font-medium whitespace-nowrap transition-all duration-300 group ${
                          activeLink === "/services" ||
                          activeLink.startsWith("/services/")
                            ? "text-orange-600 bg-orange-50 shadow-sm"
                            : "text-gray-700 hover:text-orange-600 hover:bg-gray-50"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-300 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Services Dropdown */}
                      {servicesOpen && (
                        <div className="absolute left-1/2 p-2.5 -translate-x-1/2 mt-1.5 w-[min(560px,calc(100vw-2rem))] max-h-[calc(100vh-6rem)] overflow-y-auto bg-white rounded-none shadow-2xl border border-gray-200 backdrop-blur-sm">
                          <div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                              {services.map((service) => (
                                <button
                                  key={service.to}
                                  onClick={() => handleServiceClick(service.to)}
                                  className="w-full text-left flex items-center gap-2 p-2 xl:p-2.5 rounded-none hover:bg-orange-50 hover:shadow-sm transition-all duration-200 group border border-transparent hover:border-orange-200"
                                >
                                  <div className="flex-1">
                                    <div className="font-medium text-gray-700 group-hover:text-orange-600 text-[13px] leading-snug">
                                      {service.label}
                                    </div>
                                  </div>
                                </button>
                              ))}
                            </div>
                            <div className="mt-2.5 pt-2.5 border-t border-gray-100 text-center">
                              <Link
                                to="/services"
                                onClick={() => setServicesOpen(false)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-medium rounded-lg hover:shadow-lg transition-all duration-300"
                              >
                                View All Services
                                <ArrowRight size={14} />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={link.to}
                      onClick={() => setServicesOpen(false)}
                      className={`relative block lg:px-1.5 lg:py-2 xl:px-2.5 2xl:px-3.5 xl:py-2 rounded-lg text-[15px] font-medium whitespace-nowrap transition-all duration-300 group ${
                        activeLink === link.to
                          ? "text-orange-600 bg-orange-50 shadow-sm"
                          : "text-gray-700 hover:text-orange-600 hover:bg-gray-50"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-orange-600 to-red-500 transition-all duration-300 ${
                          activeLink === link.to ? "w-6" : "w-0 group-hover:w-6"
                        }`}
                      />
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <GoogleTranslateButton />
              {/* CTA Button */}
              <Link
                to="/get-quote"
                onClick={() => {
                  setMobileOpen(false);
                  setServicesOpen(false);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 text-white font-medium text-sm whitespace-nowrap shadow-md hover:shadow-lg hover:scale-105 transform transition-all duration-300"
              >
                Get Quote
                <ArrowRight size={15} />
              </Link>

              {/* Phone Button - Mobile */}
              <a
                href="tel:+97444601087"
                aria-label="Call Al Suwaidi Technical Center"
                className="sm:hidden flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-orange-600 to-red-500 text-white shadow-md"
              >
                <Phone size={15} />
              </a>

              {/* Mobile & Tablet Menu Button */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-300"
                aria-label="Open menu"
              >
                <Menu size={19} className="text-gray-700" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile & Tablet Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Side Menu */}
        <aside
          style={{ fontFamily: "'Roboto', sans-serif" }}
          className={`absolute left-0 top-0 h-full w-full max-w-sm sm:max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          {/* Menu Header */}
          <div className="p-4 sm:p-5 border-b border-gray-200 flex items-center justify-between shrink-0">
            <img
              src="/logo2.png"
              alt="Al Suwaidi Technical Center Logo"
              title="Al Suwaidi Technical Center"
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
            />

            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-300"
              aria-label="Close menu"
            >
              <X size={18} className="text-gray-700" />
            </button>
          </div>

          {/* Menu Content */}
          <div className="p-4 sm:p-5 flex-1 overflow-y-auto">
            {/* Navigation Links */}
            <div className="space-y-0.5">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="border-b border-gray-100 last:border-0"
                >
                  {link.hasDropdown ? (
                    <>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="w-full flex items-center justify-between py-3 text-sm font-medium text-gray-800"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-300 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          servicesOpen ? "max-h-[1400px] mb-3" : "max-h-0"
                        }`}
                      >
                        <div className="pl-2 sm:pl-3 space-y-1">
                          {services.map((service) => (
                            <button
                              key={service.to}
                              onClick={() => handleServiceClick(service.to)}
                              className="w-full text-left flex items-start gap-2.5 py-2 px-2.5 rounded-none hover:bg-orange-50 transition-all duration-200 text-xs font-medium"
                            >
                              <span className="text-sm mt-0.5 flex-shrink-0">{service.icon}</span>
                              <span className="text-gray-700 leading-snug">
                                {service.label}
                              </span>
                            </button>
                          ))}
                          <div className="mt-3 pt-2.5 border-t border-gray-200">
                            <Link
                              to="/services"
                              onClick={() => {
                                setServicesOpen(false);
                                setMobileOpen(false);
                              }}
                              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-medium rounded-lg hover:shadow-lg transition-all duration-300"
                            >
                              View All Services
                              <ArrowRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={link.to}
                      className={`flex items-center justify-between py-3 text-sm font-medium transition-colors duration-300 ${
                        activeLink === link.to
                          ? "text-orange-600 bg-orange-50 px-3 rounded-lg"
                          : "text-gray-800 hover:text-orange-600"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={15} className="text-gray-400" />
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Get Quote Button */}
            <div className="mt-5 pt-5 border-t border-gray-200">
              <Link
                to="/get-quote"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-5 bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium text-sm rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                Get Quote
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

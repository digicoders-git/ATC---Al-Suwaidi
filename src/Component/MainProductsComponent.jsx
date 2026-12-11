import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";
import {
  CheckCircle,
  Truck,
  Wrench,
  Factory,
  Settings,
  Shield,
  X,
  Eye,
} from "lucide-react";

const products = [
  {
    id: 1,
    title: "Cargo Body Fabrication with 12-Ton UNIC Crane Installation",
    description:
      "Robust cargo body fabrication integrated with a 12-ton UNIC crane, designed for heavy lifting, material handling, and reliable cargo transport in demanding industrial and commercial environments. This solution combines precision-engineered cargo body fabrication with professional crane installation, ensuring structural strength, operational safety, and long-term performance. Reinforced chassis construction provides enhanced stability, balanced load distribution, and dependable lifting capability. Built to integrate seamlessly with Fuso 6×2 chassis, the fabrication follows exact dimensional and engineering specifications, ensuring accurate fitment, alignment, and functionality. Every stage of fabrication and installation reflects a strong commitment to quality workmanship and engineering excellence.",
    image:
      "/ProductMAin/Cargo Body Fabrication with 12-Ton UNIC Crane Installation.png",
    icon: Truck,
    specs: [
      { label: "Chassis Compatibility", value: "Fuso 6×2" },
      { label: "Cargo Body Type", value: "Heavy-duty fabricated cargo body" },
      { label: "Crane Capacity", value: "12-Ton UNIC Crane" },
      { label: "Body Length", value: "6200 mm" },
      { label: "Body Width", value: "2500 mm" },
      { label: "Body Height", value: "500 mm" },
      {
        label: "Structural Reinforcement",
        value: "Reinforced chassis & load-bearing members",
      },
      {
        label: "Installation",
        value: "Professionally mounted with balanced load distribution",
      },
      {
        label: "Application",
        value: "Material handling, lifting operations, cargo transport",
      },
      { label: "Finish", value: "Industrial-grade fabrication finish" },
    ],
  },
  {
    id: 2,
    title: "Cage Body Supply & Installation",
    description:
      "Heavy-duty steel cage body designed for secure and efficient cargo transportation. Fabricated with reinforced structural members and professionally installed to ensure durability, stability, and reliable performance in commercial transport operations.",
    image: "/ProductMAin/Cage Body Supply & Installation.png",
    icon: Factory,
    specs: [
      { label: "Body Type", value: "Heavy-duty cage body" },
      { label: "Installation", value: "Supply & professional installation" },
      { label: "Body Length", value: "7000 mm" },
      { label: "Body Width", value: "2300 mm" },
      { label: "Body Height", value: "2300 mm" },
      { label: "Structure", value: "Reinforced steel framework" },
      { label: "Mounting", value: "Securely mounted on chassis" },
      { label: "Application", value: "Commercial cargo transport" },
      { label: "Finish", value: "Industrial-grade fabrication finish" },
    ],
  },
  {
    id: 3,
    title: "Sliding Recovery Body Fabrication",
    description:
      "Heavy-duty sliding recovery body professionally fabricated and installed for reliable vehicle recovery operations. Engineered for smooth sliding performance, structural strength, and long-term durability on Canter chassis platforms.",
    image: "/ProductMAin/Sliding Recovery Body Fabrication.png",
    icon: Wrench,
    specs: [
      { label: "Product Type", value: "Sliding Recovery Body" },
      {
        label: "Application",
        value: "Vehicle recovery and roadside assistance",
      },
      {
        label: "Body Construction",
        value: "Heavy-duty structural steel fabrication",
      },
      {
        label: "Platform Type",
        value: "Hydraulically operated sliding recovery platform",
      },
      {
        label: "Sliding Mechanism",
        value: "Smooth linear sliding system with reinforced guides",
      },
      { label: "Chassis Compatibility", value: "Canter chassis (VIN: 013101)" },
      { label: "Chassis No.", value: "SK013179" },
      {
        label: "Mounting System",
        value: "Rigid chassis-mounted structure with reinforced anchor points",
      },
      {
        label: "Load Stability",
        value: "Optimized load balance with anti-flex structural reinforcement",
      },
      {
        label: "Operation Control",
        value: "Manual / hydraulic control mechanism",
      },
      {
        label: "Safety Features",
        value: "Secure locking system and reinforced structural edges",
      },
      {
        label: "Surface Finish",
        value: "Industrial-grade protective coating for corrosion resistance",
      },
      {
        label: "Build Standard",
        value:
          "Precision-engineered fabrication with professional installation",
      },
      {
        label: "Usage Environment",
        value: "Urban, highway, and commercial recovery operations",
      },
    ],
  },
  {
    id: 4,
    title: "Custom Fabricated Industrial Work Table",
    description:
      "Custom-fabricated industrial work table manufactured to exact specifications, featuring precision machining, reinforced steel construction, epoxy-coated finish, and third-party quality certification for reliable industrial use.",
    image: "/ProductMAin/Custom Fabricated Industrial Work Table.png",
    icon: Settings,
    specs: [
      { label: "Product Type", value: "Industrial Fabricated Work Table" },
      { label: "Overall Size", value: '36" (W) × 36" (L) × 26" (H)' },
      {
        label: "Table Top Plate",
        value: '25 mm thick (1") - Material: ASTM A36 or equivalent',
      },
      {
        label: "Precision Machining",
        value: "Drilled and threaded holes as per drawing",
      },
      { label: "Table Legs", value: "SHS 100 × 100 × 10 mm thick" },
      {
        label: "Base Plate",
        value: '25 mm thick - Size: 8" (W) × 8" (L) - Material: ASTM A36',
      },
      {
        label: "Base Plate Holes",
        value: '4 Nos. holes - 18 mm diameter - 6" C/C spacing',
      },
      {
        label: "Fabrication Process",
        value:
          "Cutting, machining, drilling, threading, and assembly as per approved drawings",
      },
      { label: "Surface Treatment", value: "Sandblasting" },
      {
        label: "Paint System",
        value: "Primer + Intermediate Coat + Epoxy Top Coat - Color: RAL 9010",
      },
      {
        label: "Quality Certification",
        value: "MPI certification by third-party inspection agency",
      },
      {
        label: "Application",
        value:
          "Industrial workshops, fabrication facilities, machining and assembly operations",
      },
    ],
  },
  {
    id: 5,
    title: "Isuzu Full-Down Recovery Vehicle Fabrication",
    description:
      "Custom-fabricated Isuzu full-down recovery vehicle featuring reinforced steel construction, integrated winch and hydraulic systems, durable paneling, and professional finishing for reliable recovery operations.",
    image: "/ProductMAin/Isuzu Full-Down Recovery Vehicle Fabrication.png",
    icon: Truck,
    specs: [
      { label: "Vehicle Type", value: "Full-Down Recovery Vehicle" },
      { label: "Base Vehicle", value: "Isuzu chassis" },
      { label: "Overall Length", value: "6.0 meters" },
      { label: "Overall Width", value: "2.5 meters" },
      { label: "Overall Height", value: "2.5 meters" },
      {
        label: "Steel Tube Frame",
        value: "80 × 80 mm, 40 × 40 mm, 120 × 60 mm",
      },
      { label: "Steel Channel", value: "100 × 50 mm" },
      {
        label: "Floor Construction",
        value: "Chequered Plate: 3 mm, Side Plate: 8 mm (clearance)",
      },
      {
        label: "Panel Construction",
        value: "Sandwich Panel: 50 mm (upper side), Base Plate: 3 mm",
      },
      {
        label: "Center Panel",
        value: "50 mm sandwich panel with 8 mm acrylic sheet",
      },
      {
        label: "Front & Side Panels",
        value: "Acrylic glass sheets (upper and lower sections)",
      },
      {
        label: "Recovery System",
        value: "Heavy-duty roller system, winch machine, hydraulic jack",
      },
      {
        label: "Power System",
        value: "PTO-driven pump, operating cables, remote control system",
      },
      {
        label: "Electrical & Finishing",
        value:
          "Complete wiring installation, professional painting finish, inspection stickers",
      },
      {
        label: "Fabrication Scope",
        value:
          "Cutting, welding, assembly, reinforcement, system integration, finishing, and final inspection",
      },
    ],
  },
  {
    id: 6,
    title: "Low Bed Trailer Fabrication (3 Axle | 50 Ton Capacity)",
    description:
      "Heavy-duty low bed trailer with 3-axle configuration and 50-ton payload capacity, featuring reinforced steel construction, loading ramps, and durable industrial paint finish.",
    image:
      "/ProductMAin/Low Bed Trailer Fabrication (3 Axle  50 Ton Capacity).png",
    icon: Shield,
    specs: [
      { label: "Trailer Type", value: "Low Bed Trailer – New Fabrication" },
      { label: "Axle Configuration", value: "3 Axle" },
      { label: "Payload Capacity", value: "Up to 50 Tons" },
      { label: "Overall Length", value: "12 meters" },
      { label: "Overall Width", value: "3.2 meters" },
      { label: "Overall Height", value: "1 meter" },
      {
        label: "Loading System",
        value: "2 Nos. heavy-duty rear loading ramps (new fabrication)",
      },
      {
        label: "Structure & Fabrication",
        value: "Heavy-duty steel chassis construction",
      },
      {
        label: "Frame Design",
        value: "Reinforced frame for high-load applications",
      },
      {
        label: "Welding Quality",
        value: "Precision welding and structural alignment",
      },
      { label: "Surface Treatment", value: "Primer application" },
      { label: "Finish", value: "Industrial-grade paint finish" },
      {
        label: "Application",
        value:
          "Heavy machinery transport, construction equipment hauling, industrial logistics and project cargo transport",
      },
    ],
  },
];

export default function MainProductsComponent() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    document.body.style.overflow = selectedProduct ? "hidden" : "";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    if (selectedProduct) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProduct]);

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-slate-50 to-white overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center mb-8 md:mb-10"
        >
          <span className="inline-block mb-3 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 font-semibold tracking-wider text-xs uppercase">
            OUR PRODUCTS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight tracking-tight">
            Industrial Fabrication{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Products
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Precision-engineered solutions for industrial, commercial, and
            specialized applications
          </p>
        </motion.div>

        {/* Products - Side by Side Layout */}
        <div className="space-y-8 md:space-y-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={bidirectionalViewport}
              transition={{ duration: 0.55, delay: 0.02, ease: SCROLL_EASE }}
              style={{ willChange: "transform, opacity" }}
              className="relative bg-white rounded-[5px] shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 overflow-hidden transition-[border-color,box-shadow] duration-300 group"
            >
              <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-red-500" />

              <div className="grid lg:grid-cols-2 gap-0 items-center">
                {/* Image Side */}
                <div className={`p-5 md:p-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="bg-slate-50 rounded-[5px] border border-gray-200/80 overflow-hidden">
                    <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>

                {/* Text Side */}
                <div className={`p-6 md:p-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-orange-600 transition-colors">
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5 font-normal line-clamp-4">
                    {product.description}
                  </p>

                  {/* Key Specifications Preview */}
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider">
                      Key Specifications
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {product.specs.slice(0, 4).map((spec, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 bg-slate-50 rounded-none p-2.5 border border-gray-200/70"
                        >
                          <CheckCircle
                            size={15}
                            className="text-orange-500 flex-shrink-0 mt-0.5"
                          />
                          <div className="text-xs sm:text-sm min-w-0">
                            <span className="font-semibold text-slate-900 block truncate">
                              {spec.label}
                            </span>
                            <span className="text-slate-600 font-normal">
                              {spec.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium rounded-none shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-200 cursor-pointer"
                    >
                      <Eye size={16} />
                      Learn More
                    </button>

                    <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-orange-50 border border-orange-200 rounded-none">
                      <CheckCircle size={14} className="text-orange-600" />
                      <span className="text-xs font-semibold text-orange-700">
                        ISO 9001:2015 Certified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
              onClick={() => setSelectedProduct(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-[5px] shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between gap-4 px-5 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white shrink-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-none bg-white/20 text-white shrink-0">
                      <selectedProduct.icon size={20} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold leading-snug truncate">
                      {selectedProduct.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Close product modal"
                    className="p-1.5 rounded-none bg-white/20 hover:bg-white/30 transition-colors shrink-0 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-5 sm:p-6 overflow-y-auto flex-1 min-h-0">
                  {/* Description */}
                  <div className="mb-6">
                    <h4 className="text-base font-bold text-gray-900 mb-2">
                      Product Description
                    </h4>
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base font-normal">
                      {selectedProduct.description}
                    </p>
                  </div>

                  {/* All Specifications */}
                  <div>
                    <h4 className="text-base font-bold text-gray-900 mb-3">
                      Complete Technical Specifications
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedProduct.specs.map((spec, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 bg-slate-50 rounded-none p-3 border border-gray-200/80"
                        >
                          <CheckCircle
                            size={15}
                            className="text-orange-500 flex-shrink-0 mt-0.5"
                          />
                          <div className="text-sm">
                            <span className="font-semibold text-gray-900 block">
                              {spec.label}
                            </span>
                            <span className="text-gray-600 font-normal">{spec.value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="px-5 py-4 border-t border-gray-200 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-orange-600" />
                    <span className="text-xs sm:text-sm font-semibold text-orange-700">
                      ISO 9001:2015 Certified Quality
                    </span>
                  </div>
                  <Link
                    to="/get-quote"
                    onClick={() => setSelectedProduct(null)}
                    className="w-full sm:w-auto text-center px-6 py-2.5 bg-gradient-to-r from-orange-600 to-red-600 text-white text-sm font-medium rounded-none shadow-md hover:shadow-lg transition-all"
                  >
                    Request Quote
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

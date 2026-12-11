import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Ruler, Building2, Shield } from "lucide-react";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

const services = [
  {
    title: "Electrical Service Cabinet",
    type: "Utility-Approved Electrical Enclosure",
    image: "/Electrical Service Cabinet.png",
    description:
      "The Electrical Service Cabinet is designed to safely house electrical service connections and associated components. It provides protection against environmental exposure while allowing easy access for inspection, servicing, and meter reading. The cabinet is suitable for outdoor installation and engineered for long-term reliability in utility and infrastructure environments.",
    features: [
      "Durable aluminium construction",
      "Secure lockable access door",
      "Proper ventilation for heat dissipation",
      "Suitable for outdoor electrical installations",
    ],
    dimensions: "830 × 600 × 230 mm",
    applications:
      "Residential buildings, commercial facilities, utility and infrastructure projects",
    accent: "from-orange-500 to-red-500",
  },
  {
    title: 'Water Service Cabinet – 1" Dia',
    type: "Single Water Meter Cabinet",
    image: "/Water Service Cabinet 1 Dia copy.png",
    description:
      'The Water Service Cabinet – 1" Dia is designed to house a single domestic water meter and service pipe. It provides protection from damage while allowing clear visibility and easy access for inspection and maintenance.',
    features: [
      "Designed for single water meter installation",
      "Safe and secure enclosure",
      "Easy inspection and access",
      "Weather-resistant finish",
    ],
    dimensions: "830 × 300 × 230 mm for 15-42mm Dia.Pipe",
    applications: "Individual residential water connections",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    title: 'Water Service Cabinet – 2" Dia',
    type: "High-Capacity Water Meter Cabinet",
    image: "/Water service cabinet 2 Dia copy.png",
    description:
      'The Water Service Cabinet – 2" Dia is suitable for larger water service connections requiring higher flow capacity. The cabinet provides sufficient internal space for larger service pipes while ensuring protection and accessibility.',
    features: [
      "Suitable for larger diameter service pipes",
      "Strong and durable construction",
      "Utility-compliant design",
      "Designed for outdoor use",
    ],
    dimensions: "750 × 650 × 300 mm 54mm Dia.Pipe",
    applications: "Commercial buildings and high-capacity water connections",
    accent: "from-emerald-500 to-green-600",
  },
  {
    title: "Multi Water Meter Cabinet – 2 Nos",
    type: "Multi Water Meter",
    image: "/Multi Water Meter Cabinet 2 Nos copy 2.png",
    description:
      "The Water Meter Cabinet – 2 Nos is designed to accommodate two water meters in one enclosure. It ensures organized meter placement, safe operation, and easy access for utility management.",
    features: [
      "Houses two water meters securely",
      "Organized internal layout",
      "Clear meter visibility",
      "Durable outdoor construction",
    ],
    dimensions: "662 × 850 × 230 mm",
    applications: "Duplex residences and shared connections",
    accent: "from-orange-500 to-amber-500",
  },
  {
    title: "Multi Water Meter Cabinet – 3 Nos",
    type: "Triple Water Meter Cabinet",
    image: "/Multi water Meter cabinet 3 Nos.png",
    description:
      "The Water Meter Cabinet – 3 Nos offers a compact and organized solution for housing three water meters within a single cabinet. It is designed for safe operation and efficient meter management.",
    features: [
      "Accommodates three water meters",
      "Secure and ventilated enclosure",
      "Durable aluminium body",
      "Easy access for maintenance",
    ],
    dimensions: "884 × 850 × 230 mm",
    applications: "Residential compounds and small multi-unit buildings",
    accent: "from-indigo-500 to-blue-600",
  },
  {
    title: "Multi Water Meter Cabinet – 4 Nos",
    type: "Multi-Unit Water Meter Cabinet",
    image: "/Multi Water Meter cabinet 4 Nos.png",
    description:
      "The Water Meter Cabinet – 4 Nos is designed for multi-dwelling water service installations. It provides an organized and space-efficient solution while maintaining safety and durability.",
    features: [
      "Suitable for multiple water connections",
      "Compact and organized design",
      "Secure locking system",
      "Long service life",
    ],
    dimensions: "1100 × 850 × 200 mm",
    applications: "Apartment buildings and residential complexes",
    accent: "from-red-500 to-orange-600",
  },
];

export default function ServiceCabinetCards() {
  return (
    <section
      className="py-10 md:py-12 bg-slate-50 border-t border-b border-slate-200 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {services.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.55, delay: (index % 3) * 0.03, ease: SCROLL_EASE }}
            style={{ willChange: "transform, opacity" }}
            className="group relative bg-white rounded-[5px] border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] duration-300 overflow-hidden"
          >
            <div className={`h-1 w-full bg-gradient-to-r ${item.accent}`} />

            <div className="grid lg:grid-cols-2 items-stretch">
              {/* Image Section */}
              <div
                className={`bg-slate-100 p-5 sm:p-6 flex items-center justify-center ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="bg-white rounded-[5px] border border-slate-200 p-4 w-full h-72 sm:h-80 flex items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' alignment-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%239ca3af'%3ECabinet Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
              </div>

              {/* Content Section */}
              <div
                className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-5 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider mb-3">
                    <Shield size={13} />
                    <span>{item.type}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    {item.title}
                  </h2>
                </div>

                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {item.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-slate-700"
                    >
                      <CheckCircle
                        className="text-orange-600 mt-0.5 shrink-0"
                        size={16}
                      />
                      <span className="text-xs sm:text-sm font-medium">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Specifications */}
                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                  <div className="flex items-start gap-2.5">
                    <Ruler
                      className="text-orange-600 mt-0.5 shrink-0"
                      size={16}
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Dimensions
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        {item.dimensions}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Building2
                      className="text-orange-600 mt-0.5 shrink-0"
                      size={16}
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                        Applications
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        {item.applications}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

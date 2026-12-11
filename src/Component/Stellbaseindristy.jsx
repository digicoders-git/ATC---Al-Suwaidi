import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

const industries = [
  {
    title: "Manufacturing Industry",
    desc: "We support manufacturing facilities with custom steel fabrication and engineered components that improve production efficiency and structural reliability. From machinery frames to industrial supports, our solutions are designed to withstand continuous operations and heavy-duty use.",
    image: "/Manufacturing industry.png",
    features: [
      "Structural frames for machinery & equipment",
      "Custom steel components and assemblies",
      "Fabrication support for production facilities",
      "Durable steel solutions for factory environments",
    ],
  },
  {
    title: "Automobile Industry",
    desc: "Our steel fabrication services assist the automobile sector with accurate, high-strength components used in vehicle manufacturing, body building, and mechanical applications. We deliver fabrication that meets performance, safety, and durability requirements.",
    image: "/automobile industry copy.png",
    features: [
      "Fabrication for vehicle bodies and frames",
      "Structural components for automotive systems",
      "Precision-cut and formed steel parts",
      "Support structures for workshops and service facilities",
    ],
  },
  {
    title: "Construction Industry",
    desc: "We provide the construction industry with robust structural steel fabrication for commercial, industrial, and infrastructure developments. Our steel components are engineered for strength, stability, and long-term performance on-site.",
    image: "/construction industry (2) copy.png",
    features: [
      "Structural steel for buildings and sheds",
      "Platforms, supports, and load-bearing elements",
      "Custom-fabricated steel for project-specific needs",
      "Fabrication aligned with construction timelines",
    ],
  },
];

function Stellbaseindristy() {
  return (
    <section
      className="relative py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.55, ease: SCROLL_EASE }}
          style={{ willChange: "transform, opacity" }}
          className="text-center max-w-3xl mx-auto mb-8"
        >
          <span className="inline-block mb-3 px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
            Industries We Serve
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-2.5">
            Steel Fabrication{" "}
            <span className="text-orange-600">Across Industries</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Delivering high-performance steel fabrication solutions engineered
            for demanding industrial environments across multiple sectors.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={bidirectionalViewport}
              transition={{ duration: 0.55, delay: (index % 3) * 0.03, ease: SCROLL_EASE }}
              style={{ willChange: "transform, opacity" }}
              className="group relative rounded-[5px] bg-white overflow-hidden border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(234,88,12,0.12)] transition-[border-color,box-shadow] duration-300 flex flex-col"
            >
              {/* Top Accent */}
              <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-red-600" />

              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2.5 tracking-tight group-hover:text-orange-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                  {item.desc}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <h4 className="text-slate-900 text-xs font-bold uppercase tracking-wider mb-3">
                    Key Services
                  </h4>

                  <ul className="space-y-2">
                    {item.features.map((feature, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                      >
                        <CheckCircle
                          size={15}
                          className="text-orange-500 shrink-0 mt-0.5"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stellbaseindristy;

import React from "react";
import {
  FaClipboardCheck,
  FaCogs,
  FaShippingFast,
  FaCheckCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";

export default function QualityProcess() {
  const navigate = useNavigate();
  const qualityStages = [
    {
      title: "IQC – Incoming Quality Control",
      icon: FaClipboardCheck,
      steps: [
        "Material received from suppliers",
        "Quality inspection & quantity check",
        "Sample testing & validation",
        "Pass label application",
        "Stock in yard storage",
      ],
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "IPQC – In-Process Quality Control",
      icon: FaCogs,
      steps: [
        "Production notification & arrangement",
        "First sample production",
        "Initial quality check",
        "Mass production with IPQC testing",
        "Full inspection before OQC",
      ],
      gradient: "from-red-500 to-amber-500",
    },
    {
      title: "OQC – Outgoing Quality Control",
      icon: FaShippingFast,
      steps: [
        "Shipping notification received",
        "Final quality inspection",
        "Cross-checking by store keeper",
        "Security final verification",
        "Delivery to client site",
      ],
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-white to-orange-50/40 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Heading */}
        <ScrollReveal direction="left" className="max-w-3xl mx-auto text-center mb-8 md:mb-9">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Quality{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 mt-3 font-normal">
            ISO 9001:2015 Certified Quality Management System
          </p>
        </ScrollReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {qualityStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <ScrollReveal
                key={idx}
                index={idx}
                delay={idx * 0.04}
                as="article"
                className="group relative flex flex-col bg-white rounded-[5px] border border-gray-200/80 hover:border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 overflow-hidden"
              >
                {/* Top gradient strip */}
                <div
                  className={`h-1 w-full bg-gradient-to-r ${stage.gradient}`}
                />

                <div className="flex flex-col flex-1 p-6 md:p-7">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-none flex items-center justify-center text-white shadow-md bg-gradient-to-br ${stage.gradient} mb-5 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="text-xl" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors mb-4 leading-snug">
                    {stage.title}
                  </h3>

                  {/* Steps */}
                  <ul className="space-y-2.5 flex-1">
                    {stage.steps.map((step, sidx) => (
                      <li
                        key={sidx}
                        className="flex items-start gap-2.5 text-gray-600"
                      >
                        <FaCheckCircle className="text-orange-500 mt-1 shrink-0 text-sm" />
                        <span className="text-sm leading-relaxed font-normal">{step}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Button (UNCHANGED LINK) */}
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <button
                      onClick={() =>
                        navigate("/about", {
                          state: { scrollTo: "certificate" },
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-none bg-gradient-to-r from-orange-600 to-red-600 text-white text-xs sm:text-sm font-medium shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                    >
                      VIEW CERTIFICATE AND LICENSES
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

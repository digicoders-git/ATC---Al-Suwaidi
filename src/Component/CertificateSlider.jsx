import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Award,
  Shield,
  CheckCircle,
  X,
  Eye,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const certificates = [
  {
    id: 1,
    title: "ISO 9001:2015",
    subtitle: "Quality Management System",
    image: "/Cetifiacte/ISO 9001- 2015 QMS (2)_page-0001.jpg",
  },
  {
    id: 2,
    title: "ISO 45001:2018",
    subtitle: "Occupational Health & Safety",
    image: "/Cetifiacte/ISO 45001- 2018 OHS_page-0001.jpg",
  },
  {
    id: 3,
    title: "ATC Computer Card",
    subtitle: "Digital Certification",
    image: "/COMPUTER CARD_page-0001.jpg",
  },
  {
    id: 4,
    title: "Trade License",
    subtitle: "Official Business License",
    image: "/Cetifiacte/ATC TRADE LICENSE UPDATED_page-0001.jpg",
  },
  {
    id: 5,
    title: "KAHRAMAA Approval",
    subtitle: "Utility Services Authorization",
    image: "/Cetifiacte/KAHRAMAA APPROVAL_page-0001.jpg",
  },
  {
    id: 6,
    title: "DIN EN ISO 9001:2015",
    subtitle: "Quality Management System",
    image: "/ISO DIN EN 9001-2015_page-0001.jpg",
  },
];

export default function CertificateSlider() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % certificates.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === 0 ? certificates.length - 1 : prev - 1
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeCert = activeIndex !== null ? certificates[activeIndex] : null;

  return (
    <section
      id="certificate"
      className="relative py-12 md:py-14 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-y border-slate-200/70 overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* HEADER */}
        <ScrollReveal direction="left" className="text-center mb-8 md:mb-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Shield size={14} />
            Certifications &amp; Compliance
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Trusted{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
              Excellence
            </span>
          </h2>

          <div className="mt-3 w-14 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto" />

          <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed font-normal">
            Globally recognized certifications and official approvals validating
            our commitment to quality, safety, and regulatory compliance
          </p>
        </ScrollReveal>

        {/* CLEAN 3-COLUMN CERTIFICATES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {certificates.map((cert, idx) => (
            <ScrollReveal
              key={cert.id}
              index={idx}
              delay={(idx % 3) * 0.03}
              as="article"
              className="group relative bg-white rounded-[5px] border border-gray-200/80 hover:border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 cursor-pointer flex flex-col overflow-hidden"
            >
              <div onClick={() => setActiveIndex(idx)} className="flex flex-col flex-1">
              {/* Top Accent Strip */}
              <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-red-500" />

              {/* Document Preview Frame */}
              <div className="relative h-60 bg-slate-50 p-4 flex items-center justify-center border-b border-gray-100 overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain shadow-sm group-hover:scale-105 transition-transform duration-300"
                />

                {/* Verified Tag */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 bg-emerald-600 text-white px-2.5 py-0.5 rounded-none text-[11px] font-medium shadow-sm">
                  <CheckCircle size={12} />
                  Verified
                </div>

                {/* Hover Preview Overlay */}
                <div className="absolute inset-0 bg-slate-900/45 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 text-xs font-semibold shadow-lg">
                    <Eye size={15} className="text-orange-600" />
                    View Certificate
                  </span>
                </div>
              </div>

              {/* Card Info Footer */}
              <div className="p-5 flex items-center gap-3.5 bg-white">
                <div className="w-10 h-10 rounded-none bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Award size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-base text-gray-900 group-hover:text-orange-600 transition-colors truncate">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-normal truncate">
                    {cert.subtitle}
                  </p>
                </div>
              </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="bg-white rounded-[5px] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-orange-600 to-red-600 px-5 py-3.5 text-white flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-lg md:text-xl font-bold">{activeCert.title}</h3>
                <p className="text-xs md:text-sm text-orange-100">{activeCert.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? certificates.length - 1 : prev - 1
                    )
                  }
                  className="p-1.5 bg-white/20 hover:bg-white/30 rounded-none transition cursor-pointer"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % certificates.length)
                  }
                  className="p-1.5 bg-white/20 hover:bg-white/30 rounded-none transition cursor-pointer"
                  aria-label="Next certificate"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="p-1.5 bg-white/20 hover:bg-white/30 rounded-none transition cursor-pointer ml-1"
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 flex-1 min-h-0 flex items-center justify-center bg-slate-100 overflow-auto">
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="max-h-[75vh] w-auto object-contain rounded-none shadow-lg bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React from "react";
import { FaMapMarkedAlt, FaExternalLinkAlt } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

export default function ContactMapSimple() {
  const company = {
    name: "AL SUWAIDI TECHNICAL CENTER",
    address:
      "AL SUWAIDI TECHNICAL CENTER, East Industrial Area, Zone 57, Street 18, Gate 35, Doha, Qatar",
    mapLink: "https://maps.google.com/?q=Al+Suwaidi+Technical+Centre+Doha",
  };

  const mapEmbedSrc =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19162.40284813996!2d51.42695177431094!3d25.205521734000833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45d0d081455db1%3A0xd4b89fbd728ae4a9!2sAl%20Suwaidi%20Technical%20Centre!5e0!3m2!1sen!2sin!4v1766758528896!5m2!1sen!2sin";

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-white to-slate-50 border-t border-slate-100 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal direction="left" className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
              Location
            </span>
          </h2>
          <p className="text-sm md:text-base text-gray-600 mt-2 font-normal">{company.address}</p>
        </ScrollReveal>

        {/* Map Card */}
        <ScrollReveal direction="right" className="relative rounded-[5px] overflow-hidden border border-gray-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.08)] bg-white">
          <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-red-500" />
          <div className="relative w-full h-[260px] sm:h-[320px] md:h-[380px] lg:h-[440px]">
            <iframe
              title={`${company.name} Location`}
              src={mapEmbedSrc}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="bg-white border-t border-gray-200 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-none bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-sm shrink-0">
                <FaMapMarkedAlt />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm sm:text-base">{company.name}</div>
                <div className="text-xs sm:text-sm text-gray-600 font-normal">
                  East Industrial Area, Zone 57, Doha
                </div>
              </div>
            </div>

            <a
              href={company.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none 
                         bg-gradient-to-r from-orange-600 to-red-500 
                         text-white text-sm font-medium shadow-md hover:shadow-lg transition"
            >
              Open in Google Maps
              <FaExternalLinkAlt size={13} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

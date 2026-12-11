import React from "react";
import { motion as Motion } from "framer-motion";
import { Users } from "lucide-react";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

const clientLogos = [
  "/HomeLogo/gulfcore-logo.png",
  "/HomeLogo/CONTRACO.png",
  "/HomeLogo/TAMIMI.png",
  "/HomeLogo/KHALIFA STEEL.png",
  "/HomeLogo/GULF FLAG CO.png",
  "/HomeLogo/QATAR ROCK WOOL.png",
  "/HomeLogo/INDO ARAB.png",
  "/HomeLogo/AL MANA ENTERPRISES.png",
  "/HomeLogo/CORNER STONE.png",
  "/HomeLogo/ROYAL TECH.png",
  "/HomeLogo/OCEAN POWER.png",
  "/HomeLogo/SILVER LINE.png",
  "/HomeLogo/AUTO XPERT.png",
  "/HomeLogo/RENTAL STATION.png",
  "/HomeLogo/NATIONAL CRUISE.png",
  "/HomeLogo/MAWAQIF QATAR.png",
  "/HomeLogo/SUSIN QATAR.png",
  "/HomeLogo/TERRATAST QATAR.png",
  "/HomeLogo/ULTIMATE TRADING.png",
  "/HomeLogo/WINMAX ENGINEERING W.L.L..png",
  "/HomeLogo/AL BADER CONSTRUCTION & STEEL WORKS W.L.L..png",
  "/HomeLogo/AL OMAR TRADING AND CONTRACTING.png",
  "/HomeLogo/ALAA INDUSTRIAL EQUIPMENTS ( AFI).png",
  "/HomeLogo/ANABEEB SERVICES.png",
  "/HomeLogo/INTERNATIONAL HEAVE EQUIPMENT.png",
  "/HomeLogo/JAYPEE ELECTRICALS TRADING.png",
  "/HomeLogo/POWER CLOUD TRADING.png",
  "/HomeLogo/UNITED GULF CEMENT COMPANY.png",
  "/HomeLogo/AL ATHAR FOR TRADING AND CONTRACTING.png",
  "/HomeLogo/AL BUSTAN WORKSHOP.jpg",
  "/HomeLogo/AL CAT.jpg",
  "/HomeLogo/AL GHORAIRI & PARTNERS LTD.png",
  "/HomeLogo/AL KUWAITI STORES.png",
  "/HomeLogo/AL NAKHEEL AGRECULTURE.png",
  "/HomeLogo/AL QAMAR ELECTRICALS.jpg",
  "/HomeLogo/AL SAFA PLASTIC CO.png",
  "/HomeLogo/AL SHARQ ELECTRICALS.png",
  "/HomeLogo/AL SULAITHEEN AGRICULTURAL COMPLEX.png",
  "/HomeLogo/AAYAN.KW_BIG-f0de68f3.png",
  "/HomeLogo/ag middle.png",
  "/HomeLogo/agme_logo.jpeg",
  "/HomeLogo/arabian-mep-contracting-s-3293572.png",
  "/HomeLogo/ARBIAN AIRCON.jpeg",
  "/HomeLogo/blog-pc-83120230325114655179.jpg",
  "/HomeLogo/c-a-t-group-logo-png_seeklogo-366284.png",
  "/HomeLogo/cropped-cropped-cropped-INDOARAB-FILE-IMAGES-1-scaled-1024x237.png",
  "/HomeLogo/CYSTAL STUDIO.png",
  "/HomeLogo/DART ENGINEERING.webp",
  "/HomeLogo/DEBAJ INSDUSTRIAL SERVICES.jpg",
  "/HomeLogo/dopet_logo.jpg",
  "/HomeLogo/EthosLogo.png",
  "/HomeLogo/Falkland-Logo.webp",
  "/HomeLogo/gec.png",
  "/HomeLogo/hi power.png",
  "/HomeLogo/hydroserv-logo.webp",
  "/HomeLogo/IBA-Logo.png",
  "/HomeLogo/JMTC_LOGO_1.png",
  "/HomeLogo/LEMAX ELECTRICAL & MECHANICAL TRADING W.L.L..jpg",
  "/HomeLogo/Logo.png",
  "/HomeLogo/LogoDCI_Site.jpg",
  "/HomeLogo/LUMATRON.webp",
  "/HomeLogo/MAFJAR MARINE.png",
  "/HomeLogo/MAHA AL KHALEEJ.jpg",
  "/HomeLogo/manni-png.png",
  "/HomeLogo/MavenTradingAndInstallationWLLInQatar.webp",
  "/HomeLogo/MCEE-Horizontal-NICE.png",
  "/HomeLogo/ministry of interior (moi) qatar.png",
  "/HomeLogo/nbk-services.png",
  "/HomeLogo/nec-logo-new.png",
  "/HomeLogo/New-Project-1-e1646645532912.png",
  "/HomeLogo/OMRAN AL KHALEEJ TRAD.png",
  "/HomeLogo/power experts.png",
  "/HomeLogo/QIP-1.webp",
  "/HomeLogo/RABBAN MOTO.png",
  "/HomeLogo/rfqdocurhg8v7thcfea5.png",
  "/HomeLogo/SPARTAN READY MIX.jpg",
  "/HomeLogo/STRIKING TECHNOLOGIES.jpg",
  "/HomeLogo/Striking-01.png",
  "/HomeLogo/TECHNO TRUST ( RAJEN BAI).webp",
  "/HomeLogo/Veolia_logo.svg.png",
  "/HomeLogo/AL AQARIA TRADING & CONT.svg",
  "/HomeLogo/AL MASAQ TRADING.svg",
  "/HomeLogo/AL MEWHAR ( I.C.I.G. ).png",
  "/HomeLogo/AL WAHA ( EDLKHAR TRAD AND CONT).png",
  "/HomeLogo/al-rami-sport-club-1659952030.webp",
  "/HomeLogo/apip_qatar_prod_106-500x500 (1).jpg",
  "/HomeLogo/cropped-Instgram-logoo-qatar-1.png",
  "/HomeLogo/logo (1).png",
  "/HomeLogo/logo-1.png",
  "/HomeLogo/logo-mobile.png",
  "/HomeLogo/RAYAN PACK.svg",
  "/HomeLogo/RODHA KHALID.svg",
  "/HomeLogo/UNIQUE GROUP.svg",
  "/HomeLogo/1458715_logo_1606658608_n.png",
  "/HomeLogo/15822068003113.jpeg",
  "/HomeLogo/16027550536688.png",
  "/HomeLogo/1695705529739.jpeg",
  "/HomeLogo/1754809008646.jpeg",
  "/HomeLogo/811aa1_dc5ac1505fc94a53b5c1aced79436bc6~mv2.png",
  "/HomeLogo/al ali engine.gif",
  "/HomeLogo/AL SULAITHEEN AGRICULTURAL COMPLEX ori.jpg",
  "/HomeLogo/images (2) (12).jpeg",
  "/HomeLogo/images (2) (13).jpeg",
  "/HomeLogo/images (2) (15).jpeg",
  "/HomeLogo/images (2) (16).jpeg",
  "/HomeLogo/images (2) (6).jpeg",
  "/HomeLogo/images (2) (8).jpeg",
  "/HomeLogo/images (4).png",
  "/HomeLogo/images (9) (10).png",
  "/HomeLogo/images (9) (11).png",
  "/HomeLogo/images (9) (12).png",
  "/HomeLogo/images (9) (13).png",
  "/HomeLogo/images (9) (14).png",
  "/HomeLogo/images (9) (15).png",
  "/HomeLogo/images (9) (16).png",
  "/HomeLogo/images (9) (17).png",
  "/HomeLogo/images (9) (18).png",
  "/HomeLogo/images (9) (19).png",
  "/HomeLogo/images (9) (5).png",
  "/HomeLogo/images (9) (6).png",
  "/HomeLogo/images (9) (8).png",
  "/HomeLogo/images (9) (9).png",
];

function LogoMarqueeRow({ logos, direction = "left", duration = 45 }) {
  const xRange = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];

  return (
    <div className="relative overflow-hidden py-2.5">
      <Motion.div
        className="flex items-center gap-4 sm:gap-5 w-max"
        animate={{ x: xRange }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration,
            ease: "linear",
          },
        }}
      >
        {[...logos, ...logos].map((logo, index) => (
          <div
            key={`${direction}-${index}`}
            className="group relative flex-shrink-0 w-40 h-20 sm:w-48 sm:h-24 px-5 py-3.5 flex items-center justify-center bg-white rounded-[5px] border border-slate-200/70 shadow-[0_3px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_26px_rgba(0,0,0,0.09)] hover:border-orange-300 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <span className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            <img
              src={logo}
              alt={`Client Partner ${(index % logos.length) + 1}`}
              loading="lazy"
              className="w-full h-full object-contain opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
              onError={(e) => {
                if (e.currentTarget.parentElement) {
                  e.currentTarget.parentElement.style.display = "none";
                }
              }}
            />
          </div>
        ))}
      </Motion.div>
    </div>
  );
}

export default function LogoSlider() {
  const logosPerRow = Math.ceil(clientLogos.length / 3);
  const rows = [
    { logos: clientLogos.slice(0, logosPerRow), direction: "left", duration: 48 },
    { logos: clientLogos.slice(logosPerRow, logosPerRow * 2), direction: "right", duration: 52 },
    { logos: clientLogos.slice(logosPerRow * 2), direction: "left", duration: 48 },
  ];

  return (
    <section
      className="relative w-full py-10 md:py-12 bg-white border-t border-slate-100 overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center mb-8 max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200/80 text-orange-600 text-xs font-semibold uppercase tracking-wider">
            <Users size={14} />
            Trusted Partners
          </span>

          <h2 className="mt-3.5 text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Our Valued{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
              Client Partners
            </span>
          </h2>

          <div className="mt-3 w-14 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto" />

          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
            Trusted by leading companies across Qatar for over 32 years of
            excellence in industrial services
          </p>
        </Motion.div>
      </div>

      {/* FULL-WIDTH 3-ROW LOGO MARQUEE WITH SEAMLESS EDGE FADE */}
      <div className="relative w-full space-y-2 sm:space-y-3">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 lg:w-36 z-10 bg-gradient-to-r from-white via-white/85 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 lg:w-36 z-10 bg-gradient-to-l from-white via-white/85 to-transparent" />

        {rows.map((row, idx) => (
          <LogoMarqueeRow
            key={idx}
            logos={row.logos}
            direction={row.direction}
            duration={row.duration}
          />
        ))}
      </div>
    </section>
  );
}

import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import {
  Layers,
  Hammer,
  Settings,
  Sparkles,
  CheckCircle2,
  Truck,
  Shield,
  Package,
} from "lucide-react";

const insulatedGallery = [
  {
    src: "/insulated-refrigerated-trailer.jpg",
    alt: "Refrigerated Tri-Axle Semi-Trailer at Al Suwaidi Technical Center",
    label: "Refrigerated Tri-Axle Semi-Trailer",
  },
  {
    src: "/White Box Truck on Orange Backdrop.png",
    alt: "Insulated Box Delivery Truck",
    label: "Insulated Box Delivery Truck",
  },
  {
    src: "/White Curtain-Side Trailer on Orange.png",
    alt: "Insulated Panel Cutaway Semi-Trailer",
    label: "Insulated Panel Cutaway Semi-Trailer",
  },
  {
    src: "/White Refrigerated Trailer on Orange Background.png",
    alt: "Open Rear Insulated Dry Box Trailer",
    label: "Open Rear Insulated Dry Box Trailer",
  },
  {
    src: "/White Trailer Against Orange Backdrop.png",
    alt: "White Insulated Dry Box Semi-Trailer",
    label: "White Insulated Dry Box Semi-Trailer",
  },
  {
    src: "/Open Refrigerated Delivery Truck.png",
    alt: "Insulated Box Truck with Open Side & Rear Doors",
    label: "Multi-Door Refrigerated Delivery Truck",
  },
];

const fabricatedItems = [
  "FLAT BED TRAILER",
  "HIGH SIDE TRAILER",
  "LOW BED TRAILER",
  "DOUBLE DECK CAR CARRIER",
  "WATER TANKER",
  "TIPPER DUMP TRAILER",
  "TANKER TRAILER",
  "TIPPER DUMP TRUCK",
  "TANKER TRUCK",
  "SEWAGE TANKER",
  "CARGO TRANSPORTER TRUCK (DROP SIDE)",
  "CAR RECOVERY TRUCK",
  "BLOCK CRANE",
  "BOOM TRUCK",
  "CARAVAN",
  "MOBILE WORKSHOP TRUCK",
  "MOBILE RESTAURANT TRUCK",
  "OPEN RECOVERY TRUCK",
  "CLOSED BOX RECOVERY TRUCK",
];

const flatbedSpecs = [
  { label: "Length", value: "12500mm" },
  { label: "Width", value: "2500mm" },
  { label: "Chassis", value: '400×200×66kg/mtr "I" beam' },
  { label: "Cross Members", value: "4mm Thick MS Brackets" },
  { label: "Floor", value: "3mm Checkered Plates" },
  { label: "Boogie Axle", value: "32 Ton Capacity", italic: true },
  { label: "King Pin", value: '2"' },
  { label: "Painting", value: "2 Coat Epoxy" },
  { label: "Side Marker Light", value: "Each Side 6 Nos." },
  { label: "Type Carrier", value: "01 No." },
];

const highSideSpecs = [
  { label: "BODY TYPE", value: "High Side", icon: Layers },
  { label: "CONSTRUCTION", value: "Welded Steel", icon: Hammer },
  { label: "AXLE CONFIG", value: "Tri-Axle", icon: Settings },
  { label: "FINISH", value: "Primer + 2K Topcoat", icon: Sparkles },
];

const tipperTruckSpecs = [
  { label: "BODY TYPE", value: "Hydraulic Tipper", icon: Hammer },
  { label: "CHASSIS", value: "Rigid", icon: Truck },
  { label: "USE CASE", value: "Bulk Materials", icon: Package },
];

const tipperTrailerSpecs = [
  { label: "BODY TYPE", value: "Hydraulic Tipper", icon: Hammer },
  { label: "CHASSIS", value: "Trailer", icon: Shield },
  { label: "USE CASE", value: "High-Volume Transport", icon: Package },
];

const flatbedHighlights = [
  "Reinforced cross-member chassis for high-frequency, heavy-load routes",
  "Bolted or welded side wall configuration, sized to cargo type",
  "Corrosion-resistant coating suited to coastal and desert conditions",
];

const municipalBlocks = [
  {
    title: "SEWAGE TANKER BODIES",
    desc: "Fabricated to the containment and access standards municipal operators require, with correct internal baffling for safe transport.",
  },
  {
    title: "TOW TRUCK BODIES",
    desc: "Utility-focused recovery bodies built for municipal and roadside assistance fleets, matching the specification of our commercial recovery trucks.",
  },
  {
    title: "UTILITY-FOCUSED DESIGNS",
    desc: "Custom body configurations for specific municipal or public-service tasks, built around the equipment and access the job requires.",
  },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

function ScrollReveal({
  children,
  direction = "left",
  delay = 0,
  duration = 0.55,
  className = "",
}) {
  const xOffset = direction === "left" ? -32 : direction === "right" ? 32 : 0;

  return (
    <Motion.div
      data-scroll-reveal="true"
      initial={{ opacity: 0, x: xOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: "some", margin: "0px" }}
      transition={{ duration, delay: Math.min(delay, 0.06), ease: SMOOTH_EASE }}
      style={{ willChange: "transform, opacity" }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}

function SpecGridCard({ title = "Key Specifications", tag, items, columns = 2 }) {
  const gridColsClass =
    columns === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2";

  return (
    <div className="rounded-[5px] border border-orange-200 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.05)] overflow-hidden">
      <div className="bg-gradient-to-r from-[#FF6600] to-[#E64800] px-4 py-2.5 flex items-center justify-between text-white">
        <span className="text-xs font-bold uppercase tracking-wider">
          {title}
        </span>
        {tag && (
          <span className="text-[11px] font-semibold bg-white/20 px-2.5 py-0.5 rounded-none">
            {tag}
          </span>
        )}
      </div>
      <div className={`grid ${gridColsClass} gap-3 p-3.5 bg-slate-50`}>
        {items.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.label}
              className="rounded-[5px] border border-slate-200 bg-white p-3 hover:border-orange-300 transition-colors"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-600 mb-1">
                {Icon && <Icon size={13} className="text-orange-500 shrink-0" />}
                <span>{row.label}</span>
              </div>
              <div
                className={`text-xs sm:text-sm font-bold text-slate-900 ${
                  row.italic ? "italic" : ""
                }`}
              >
                {row.value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TriToneDivider() {
  return (
    <div className="mt-3 mb-6 flex h-[3px] w-full bg-slate-900">
      <div className="w-[26%] bg-slate-900" />
      <div className="w-[46%] bg-[#FF5500]" />
      <div className="w-[28%] bg-slate-900" />
    </div>
  );
}

function ThreeColSpecTable({ columns }) {
  return (
    <div className="mt-5 overflow-x-auto border border-slate-300 bg-white shadow-sm">
      <table className="w-full border-collapse text-center text-xs sm:text-sm">
        <thead>
          <tr className="font-bold uppercase tracking-wide text-slate-900">
            {columns.map((col, idx) => (
              <th
                key={col.header}
                className={`border-b border-r last:border-r-0 border-slate-300 px-3 py-2.5 w-1/3 ${
                  idx % 2 === 0 ? "bg-orange-100" : "bg-slate-100"
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white text-slate-800 font-medium">
            {columns.map((col) => (
              <td
                key={col.header}
                className="border-r last:border-r-0 border-slate-300 px-3 py-2.5"
              >
                {col.value}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function CommercialVehicleBodiesPage() {
  const [activeInsulatedIndex, setActiveInsulatedIndex] = useState(0);
  const activeInsulated = insulatedGallery[activeInsulatedIndex];

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* ─── 1. HERO SECTION ─── */}
      <header className="mt-16 sm:mt-[72px] bg-[#FF6600] w-full overflow-hidden">
        <Motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="w-full max-w-[1920px] mx-auto"
        >
          <img
            src="/image copy 8.png"
            alt="Al Suwaidi Technical Center Commercial Vehicle Bodies Fleet"
            className="w-full h-auto block"
          />
        </Motion.div>
      </header>

      {/* ─── 2. SPECIALIZED FABRICATION SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">SPECIALIZED</span> FABRICATION
            </h2>

            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              Beyond standard truck and trailer bodies, we fabricate
              purpose-built units for specific operational needs — from mobile
              field workshops to insulated cold storage and site accommodation.
            </p>
          </ScrollReveal>

          {/* MOBILE WORKSHOP TRUCK */}
          <ScrollReveal
            direction="left"
            className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-6 mb-6 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
          >
            <div className="rounded-[5px] border border-slate-200 bg-slate-50 overflow-hidden mb-4">
              <img
                src="/image copy 17.png"
                alt="Mobile Workshop Truck"
                className="w-full h-auto max-h-[440px] object-cover block"
              />
            </div>
            <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-1.5">
              MOBILE WORKSHOP TRUCK
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A fully fabricated truck body designed and equipped as a mobile
              maintenance workshop, providing a safe, organized, and fully
              functional workspace for on-site inspection, repair, servicing,
              and technical maintenance operations.
            </p>
          </ScrollReveal>

          {/* 2-Column Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal
              direction="left"
              className="bg-white rounded-[5px] border border-slate-200 p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="rounded-[5px] border border-slate-200 bg-slate-50 overflow-hidden mb-4">
                <img
                  src="/image copy 18.png"
                  alt="Mobile Home Trailer Caravan"
                  className="w-full h-60 sm:h-72 object-cover block"
                />
              </div>
              <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 mb-1">
                MOBILE HOME TRAILER (CARAVAN)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fabricated mobile units used as site offices or worker
                accommodation.
              </p>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={0.08}
              className="bg-white rounded-[5px] border border-slate-200 p-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="rounded-[5px] border border-slate-200 bg-slate-50 overflow-hidden mb-4">
                <img
                  src="/image copy 19.png"
                  alt="Mobile Restaurant Food Truck Van"
                  className="w-full h-60 sm:h-72 object-cover block"
                />
              </div>
              <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 mb-1">
                MOBILE RESTAURANT TRUCK/VAN
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fabricated mobile units, trucks and vans used as a mobile cafe,
                food van, and restaurants.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 3. OVERVIEW & WHAT WE FABRICATE SECTION ─── */}
      <section className="py-10 md:py-14 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
            {/* Left Column: Overview Narrative + Performance Banner */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-6 flex flex-col justify-between gap-6"
            >
              <div>
                <span className="inline-block mb-3 px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                  Commercial Vehicle Body Building
                </span>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
                  BUILT TO <span className="text-[#FF5500]">WORK,</span>
                  <br />
                  NOT JUST TO LOOK{" "}
                  <span className="text-[#FF5500]">THE PART</span>
                </h1>

                <TriToneDivider />

                <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed mb-4">
                  Commercial vehicle body fabrication is where we transform bare
                  truck and trailer chassis into dependable working vehicles
                  built for real-world transport. From flatbeds and tippers to
                  tankers, recovery units, cranes, and specialized mobile
                  solutions, every body is designed around the job it needs to
                  perform.
                </p>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Our fabrication covers logistics, construction, municipal,
                  industrial, recovery, and specialized transport applications.
                  Each build is engineered for structural strength, practical
                  operation, safe load handling, and long-term durability across
                  demanding working conditions in Qatar.
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-[5px] p-5 sm:p-6 border-t-4 border-t-[#FF6600] shadow-[0_10px_28px_rgba(15,23,42,0.12)] overflow-hidden">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-[5px] bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
                    <Shield size={16} />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-orange-400">
                    BUILT FOR PERFORMANCE. READY FOR WORK.
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  From heavy-duty trailers and tankers to recovery, crane, and
                  specialized mobile units, our fabrication solutions are built
                  around strength, functionality, safety, and reliability —
                  delivering vehicles that are ready to perform in demanding
                  working conditions across Qatar.
                </p>
              </div>
            </ScrollReveal>

            {/* Right Column: Structured Fabrication Matrix Card */}
            <ScrollReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-6"
            >
              <div className="h-full bg-slate-50 rounded-[5px] border border-slate-200 shadow-[0_6px_24px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
                <div className="h-1 w-full bg-gradient-to-r from-[#FF6600] to-[#E64800]" />

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-200">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-[5px] bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                        <Truck size={16} />
                      </div>
                      <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900">
                        WHAT WE FABRICATE IN THIS SECTION:
                      </h2>
                    </div>
                    <span className="px-2.5 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-[11px] font-bold uppercase tracking-wider">
                      {fabricatedItems.length} Solutions
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {fabricatedItems.map((item, idx) => (
                      <div
                        key={item}
                        className={`group bg-white hover:bg-orange-50/60 border border-slate-200 hover:border-orange-300 rounded-[5px] px-3.5 py-2.5 flex items-center gap-2.5 transition-colors shadow-xs ${
                          fabricatedItems.length % 2 === 1 &&
                          idx === fabricatedItems.length - 1
                            ? "sm:col-span-2"
                            : ""
                        }`}
                      >
                        <CheckCircle2
                          size={14}
                          className="text-orange-600 shrink-0 group-hover:scale-110 transition-transform"
                        />
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-800 leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 3. FLATBED & HIGH SIDE TRAILERS SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <span className="inline-block px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Heavy Cargo Logistics
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">FLATBED</span> &amp;{" "}
              <span className="text-[#E64800]">HIGH SIDE</span> TRAILERS
            </h2>

            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
              Built for the realities of GCC logistics operations, our flatbed
              and high-side trailers combine a heavy-duty chassis mount with
              precision-welded steel bodies. Every unit is engineered to balance
              payload capacity against tare weight, so fleets move more cargo
              per trip without exceeding axle limits.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-8">
              {flatbedHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-2.5 rounded-[5px] border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 font-medium shadow-sm"
                >
                  <CheckCircle2
                    size={16}
                    className="text-orange-600 shrink-0 mt-0.5"
                  />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* FLATBED TRAILER */}
          <div className="mb-8 rounded-[5px] border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal
                direction="left"
                className="lg:col-span-6 space-y-4"
              >
                <span className="inline-block px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                  Oversized Machinery &amp; Equipment
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                    FLATBED TRAILER
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Flatbed trailer suitable for transporting oversized
                    machinery, equipment, and construction materials with
                    stability.
                  </p>
                </div>

                <div className="rounded-[5px] overflow-hidden border border-slate-200 bg-slate-100 group">
                  <img
                    src="/image copy 9.png"
                    alt="Flatbed Trailer Heavy Duty Chassis"
                    className="w-full h-64 sm:h-80 object-cover block transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-6"
              >
                <SpecGridCard
                  title="Technical Specifications"
                  tag="12.5m Chassis"
                  items={flatbedSpecs}
                  columns={2}
                />
              </ScrollReveal>
            </div>
          </div>

          {/* HIGH SIDE TRAILER */}
          <div className="rounded-[5px] border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal direction="left" className="lg:col-span-5">
                <span className="inline-block px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-2.5">
                  Secure Bulk Material Transport
                </span>
                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-slate-900 mb-2">
                  HIGH SIDE TRAILER
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  High side trailer engineered for safe and efficient bulk load
                  transportation with enhanced side protection.
                </p>

                <SpecGridCard
                  title="Key Specifications"
                  tag="Bulk Hauler"
                  items={highSideSpecs}
                  columns={2}
                />
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-7"
              >
                <div className="rounded-[5px] overflow-hidden border border-slate-200 bg-slate-100 group">
                  <img
                    src="/image copy 10.png"
                    alt="High Side Trailer Bulk Material Transport"
                    className="w-full h-64 sm:h-80 object-cover block transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. LOW BED TRAILERS & DOUBLE DECK CAR CARRIERS SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">LOW BED</span> TRAILERS &amp;{" "}
              <span className="text-[#E64800]">DOUBLE DECK CAR</span> CARRIERS
            </h2>

            <TriToneDivider />
          </ScrollReveal>

          {/* LOWBED TRAILER */}
          <div className="mb-10 bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <ScrollReveal direction="left">
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-1">
                LOWBED TRAILER
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Heavy-duty low-bed trailer for moving construction equipment and
                heavy machinery.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <ScrollReveal direction="left" className="lg:col-span-8">
                <div className="border border-slate-200 bg-white overflow-hidden">
                  <img
                    src="/image copy 11.png"
                    alt="Lowbed Trailer Heavy Machinery Transport"
                    className="w-full h-auto max-h-[380px] object-cover block"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-4"
              >
                <p className="text-sm text-slate-700 leading-relaxed bg-white p-5 border border-slate-200">
                  A low deck height keeps the center of gravity down, making it
                  the right choice for moving construction equipment,
                  generators, and other heavy machinery safely across the city
                  or between sites.
                </p>
              </ScrollReveal>
            </div>

            <ThreeColSpecTable
              columns={[
                { header: "DECK HEIGHT", value: "Low-Profile" },
                { header: "AXLE CONFIG", value: "Tri-Axle" },
                { header: "USE CASE", value: "Heavy Machinery" },
              ]}
            />
          </div>

          {/* DOUBLE DECK CAR CARRIER */}
          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal
                direction="left"
                className="lg:col-span-5 order-2 lg:order-1 space-y-3"
              >
                <span className="inline-block px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                  Multi-Vehicle Carrier Series
                </span>
                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-slate-900">
                  DOUBLE DECK CAR CARRIER
                </h3>
                <p className="text-sm font-semibold text-slate-800">
                  Specialized trailer for transporting multiple vehicles
                  efficiently in two levels.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Purpose-built to move multiple vehicles in a single trip. The
                  two-level deck layout is engineered for secure tie-down points
                  and safe loading ramps, cutting transport cost per vehicle.
                </p>
                <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      size={15}
                      className="text-orange-600 shrink-0"
                    />
                    <span>Dual-level hydraulic &amp; structural transport decks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      size={15}
                      className="text-orange-600 shrink-0"
                    />
                    <span>Integrated lashing &amp; wheel-chock tie-down points</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      size={15}
                      className="text-orange-600 shrink-0"
                    />
                    <span>Safe low-angle loading ramps for all vehicle types</span>
                  </li>
                </ul>
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-7 order-1 lg:order-2"
              >
                <div className="rounded-[5px] overflow-hidden border border-slate-200 bg-white">
                  <img
                    src="/double-deck-car-carrier.jpg"
                    alt="Double Deck Car Carrier Multi-Vehicle Trailer"
                    className="w-full h-auto max-h-[380px] object-cover block"
                  />
                </div>
              </ScrollReveal>
            </div>

            <ThreeColSpecTable
              columns={[
                { header: "DECK LAYOUT", value: "Two-Level" },
                { header: "CAPACITY", value: "Multi-Vehicle" },
                { header: "USE CASE", value: "Vehicle Logistics" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ─── 6. INSULATED & REFRIGERATED TRAILER BODIES SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
              {/* Left Column: Text & Features */}
              <ScrollReveal direction="left" className="lg:col-span-5 space-y-4">
                <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                  Cold-Chain &amp; Thermal Logistics
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-snug text-slate-900">
                  <span className="text-[#FF6600]">INSULATED</span> &amp;{" "}
                  <span className="text-[#E64800]">REFRIGERATED</span> TRAILER
                  BODIES
                </h2>

                <TriToneDivider />

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Insulated Dry Box and Insulated Refrigerated Trailers Designed
                  to maintain cool, stable temperatures for fresh and
                  temperature-sensitive goods during transportation.
                </p>

                <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-4 space-y-2.5">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2
                      size={16}
                      className="text-orange-600 shrink-0 mt-0.5"
                    />
                    <span>
                      High-density insulated dry box &amp; refrigerated panel
                      construction
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2
                      size={16}
                      className="text-orange-600 shrink-0 mt-0.5"
                    />
                    <span>
                      Heavy-duty rear &amp; side-door sealing for cold retention
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2
                      size={16}
                      className="text-orange-600 shrink-0 mt-0.5"
                    />
                    <span>
                      Custom-built for trucks, delivery vans &amp; semi-trailers
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right Column: Side Image Showcase + 5-Image Thumbnails */}
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-7 space-y-3"
              >
                <div className="relative rounded-[5px] overflow-hidden border border-slate-200 bg-[#FF6600] group h-64 sm:h-80 lg:h-[360px]">
                  <img
                    src={activeInsulated.src}
                    alt={activeInsulated.alt}
                    className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur-sm text-white px-3 py-1.5 rounded-[5px] text-xs font-semibold tracking-wide">
                    {activeInsulated.label}
                  </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {insulatedGallery.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveInsulatedIndex(idx)}
                      aria-label={item.label}
                      className={`relative rounded-[5px] overflow-hidden border bg-[#FF6600] h-14 sm:h-16 transition-all cursor-pointer ${
                        idx === activeInsulatedIndex
                          ? "border-orange-600 ring-2 ring-orange-300 opacity-100"
                          : "border-slate-200 opacity-75 hover:opacity-100 hover:border-orange-400"
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover block"
                      />
                    </button>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. TIPPER DUMP TRUCKS & TRAILERS SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right">
            <span className="inline-block px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Construction &amp; Quarry Haulage
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              TIPPER <span className="text-[#FF6600]">DUMP TRUCKS</span> &amp;
              TRAILERS
            </h2>

            <TriToneDivider />
          </ScrollReveal>

          {/* TIPPER DUMP TRUCK */}
          <div className="mb-8 rounded-[5px] border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal direction="left" className="lg:col-span-6">
                <div className="rounded-[5px] overflow-hidden border border-slate-200 bg-white group">
                  <img
                    src="/image copy 13.png"
                    alt="Hydraulic Tipper Dump Truck"
                    className="w-full h-64 sm:h-80 object-cover block transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-6 space-y-4"
              >
                <span className="inline-block px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                  Rigid Chassis Tipper
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                    TIPPER DUMP TRUCK
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 mb-2">
                    Truck body designed for carrying and unloading bulk
                    construction materials.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A hydraulic-tipping body mounted directly on a rigid
                    chassis, built for carrying and unloading bulk construction
                    materials like sand, aggregate, and demolition waste on
                    site.
                  </p>
                </div>

                <SpecGridCard
                  title="Key Specifications"
                  tag="Site Tipping"
                  items={tipperTruckSpecs}
                  columns={3}
                />
              </ScrollReveal>
            </div>
          </div>

          {/* TIPPER DUMP TRAILER */}
          <div className="rounded-[5px] border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal
                direction="left"
                className="lg:col-span-6 order-2 lg:order-1 space-y-4"
              >
                <span className="inline-block px-3 py-1 rounded-none bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
                  High-Volume Quarry Hauler
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                    TIPPER DUMP TRAILER
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 mb-2">
                    Trailer-based tipping solution for large-volume material
                    transport.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    A trailer-based tipping solution for higher-volume material
                    transport, ideal for contractors and quarry operators moving
                    large quantities between sites on a regular schedule.
                  </p>
                </div>

                <SpecGridCard
                  title="Key Specifications"
                  tag="Heavy Hauler"
                  items={tipperTrailerSpecs}
                  columns={3}
                />
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-6 order-1 lg:order-2"
              >
                <div className="rounded-[5px] overflow-hidden border border-slate-200 bg-white group">
                  <img
                    src="/image copy 14.png"
                    alt="Heavy Tipper Dump Semi-Trailer"
                    className="w-full h-64 sm:h-80 object-cover block transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 7. WATER & SEWAGE TANKER TRUCKS SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">WATER</span> &amp;{" "}
              <span className="text-[#E64800]">SEWAGE</span> TANKER TRUCKS
            </h2>

            <TriToneDivider />
          </ScrollReveal>

          {/* WATER TANKER TRUCK */}
          <div className="mb-8 bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal direction="left" className="lg:col-span-8">
                <div className="border border-slate-200 bg-slate-100 overflow-hidden">
                  <img
                    src="/image copy 15.png"
                    alt="Water Tanker Truck Heavy Chassis"
                    className="w-full h-auto max-h-[400px] object-cover block"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-4 space-y-2.5"
              >
                <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900">
                  WATER TANKER TRUCK
                </h3>
                <p className="text-sm font-bold text-slate-800">
                  Reliable Water Transportation Solutions
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Designed for the safe and efficient transportation of water,
                  our water tanker trucks feature robust tank bodies, secure
                  fittings, and a dependable chassis for smooth operation.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Ideal for construction sites, infrastructure projects,
                  landscaping, and water supply operations, they ensure reliable
                  water delivery wherever it is needed.
                </p>
              </ScrollReveal>
            </div>

            <ThreeColSpecTable
              columns={[
                { header: "BODY TYPE", value: "Tanker" },
                { header: "CHASSIS", value: "Heavy-Duty Truck Chassis" },
                {
                  header: "USE CASE",
                  value: "Water Supply & Transportation",
                },
              ]}
            />
          </div>

          {/* SEWAGE TANKER TRUCK */}
          <div className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal
                direction="left"
                className="lg:col-span-4 space-y-2.5 order-2 lg:order-1"
              >
                <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900">
                  SEWAGE TANKER TRUCK
                </h3>
                <p className="text-sm font-bold text-slate-800">
                  Efficient Sewage Collection &amp; Wastewater Transport
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Built for the collection and transportation of sewage and
                  wastewater, our sewage tanker trucks are designed for
                  demanding sanitation and waste management operations.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Featuring purpose-built tank bodies, secure discharge
                  connections, and durable construction, they support efficient
                  liquid waste handling for municipal, commercial, and
                  industrial applications.
                </p>
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-8 order-1 lg:order-2"
              >
                <div className="border border-slate-200 bg-slate-100 overflow-hidden">
                  <img
                    src="/image copy 20.png"
                    alt="Sewage Tanker Truck Wastewater Transport"
                    className="w-full h-auto max-h-[400px] object-cover block"
                  />
                </div>
              </ScrollReveal>
            </div>

            <ThreeColSpecTable
              columns={[
                { header: "BODY TYPE", value: "Tanker" },
                { header: "CHASSIS", value: "Heavy-Duty Truck Chassis" },
                {
                  header: "USE CASE",
                  value: "Sewage Collection & Wastewater Transport",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ─── 9. MUNICIPAL & UTILITY VEHICLE BODIES SECTION ─── */}
      <section className="py-10 md:py-12 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              MUNICIPAL &amp;{" "}
              <span className="text-[#FF6600]">UTILITY VEHICLE BODIES</span>
            </h2>

            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              Municipal and utility fleets have their own operational
              requirements — reliability and compliance matter as much as
              capacity. We fabricate vehicle bodies purpose-built for these
              public-service roles, engineered to the same structural standard
              as our other commercial work.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <ScrollReveal direction="left" className="lg:col-span-5 space-y-5">
              {municipalBlocks.map((block) => (
                <div
                  key={block.title}
                  className="border-l-2 border-orange-500 pl-4"
                >
                  <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 mb-1">
                    {block.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {block.desc}
                  </p>
                </div>
              ))}
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              className="lg:col-span-7 bg-slate-50 border border-slate-200 p-4"
            >
              <img
                src="/image copy 16.png"
                alt="Municipal Refuse and Utility Compactor Truck"
                className="w-full h-auto max-h-[400px] object-contain block mx-auto"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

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
  ImagePlus,
  ArrowRightCircle,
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

const recoverySizeRows = [
  ["4.5 Ton", "6000×2300"],
  ["7 Ton", "7000×2500"],
  ["10 Ton", "8000×2600"],
  ["15 Ton", "8500×2700"],
  ["20 Ton", "8500×2700"],
];

const cargoDropSideBullets = [
  "Drop-down side panels for full-perimeter loading access",
  "Reinforced floor and side rail construction",
  "Sized and finished to match chassis payload rating",
];

const cargoDropSideRows = [
  ["3, 4, 5 TON", "5200×2200×400mm"],
  ["6, 8 TON", "6500×2300×500mm"],
  ["8, 10, 12 TON", "7000×2200×500mm"],
  ["18 TON", "7500×2200×500mm"],
];

const cargoDropSideFeatures = [
  {
    title: "Low Dropsides",
    desc: "Fixed or hinged low side panels designed to contain cargo while allowing easy side-loading.",
  },
  {
    title: "Open Top",
    desc: "Uncovered cargo area suitable for hauling oversized, weather-resistant materials or machinery.",
  },
  {
    title: "Headboard",
    desc: "A sturdy vertical steel barrier behind the cab protecting the driver from shifting loads.",
  },
  {
    title: "Extended Length",
    desc: "A long wheelbase configuration optimizing the deck surface area for high-volume transport.",
  },
  {
    title: "Under-run Protection",
    desc: "Yellow and black striped safety rails installed along the sides to prevent smaller vehicles from sliding underneath.",
  },
];

const craneBullets = [
  "Reinforced deck and chassis frame to handle crane loading forces",
  "Compatible with standard truck-mounted knuckle-boom cranes",
  "Flatbed cargo area retained alongside lifting capability",
];

const craneSizeRows = [
  ["7 Ton", "3 Ton", "5500×2500×400mm"],
  ["10 Ton", "5 Ton", "6000×2500×500mm"],
  ["12 Ton", "5 Ton", "6000×2500×500mm"],
  ["15 Ton", "7 Ton", "6500×2500×500mm"],
  ["18 Ton (6×4)", "12, 10 Ton", "6500×2500×500mm"],
  ["18 Ton (4×2)", "7 Ton", "6500×2500×500mm"],
];

const openBodyBullets = [
  "Fixed side panel construction for secure, enclosed cargo",
  "Slatted or solid panel options depending on the load",
  "Durable finish suited to daily commercial use",
];

const openBodySpecs = [
  { header: "BODY TYPE", value: "Fixed Side" },
  { header: "CONSTRUCTION", value: "Steel Panel" },
  { header: "ACCESS", value: "Rear / Fixed" },
  { header: "USE CASE", value: "Secure Goods Transport" },
];

const beverageSizeGroups = [
  { size: "3 Ton", dims: ["4.0×2.0×2.0 meter", "4.4×2.2×2.2 meter"] },
  { size: "4.2 Ton", dims: ["5.0×2.2×2.2 meter", "5.5×2.3×2.2 meter"] },
  { size: "5 Ton", dims: ["5.6×2.3×2.2 meter", "6.2×2.3×2.2 meter"] },
];

const beverageFeatures = [
  {
    title: "Sliding Door System",
    desc: "Provides convenient side access for faster loading and unloading of beverages and packaged goods.",
  },
  {
    title: "Specialized Cargo Body",
    desc: "Durable, hygienic, and optimized for transporting beverages such as soft drinks, dairy products, and other temperature-sensitive goods.",
  },
  {
    title: "Temperature-Controlled Options",
    desc: "Available with insulated and multi-zone refrigeration systems where temperature-sensitive products require controlled conditions.",
  },
  {
    title: "Ergonomic Loading",
    desc: "Designed to improve accessibility and reduce handling time during frequent delivery operations.",
  },
  {
    title: "Lift-Gate Integration",
    desc: "Can be equipped with hydraulic lift gates to facilitate the safe movement of pallets, crates, kegs, and other heavy loads.",
  },
  {
    title: "Built for Distribution",
    desc: "Ideal for supermarkets, restaurants, hotels, beverage distributors, and FMCG delivery operations.",
  },
];

const insulatedDryBoxFeatures = [
  {
    title: "Insulated Construction",
    desc: "30–50 mm PU/XPS sandwich panels with FRP, PPGI, aluminum, or plywood surfaces.",
  },
  {
    title: "Thermal Protection",
    desc: "Reduces heat transfer and helps maintain a more stable internal temperature.",
  },
  {
    title: "No Active Cooling",
    desc: "Unlike reefer bodies, it does not require a refrigeration unit.",
  },
  {
    title: "Sealed Doors",
    desc: "Heavy-duty rear or side doors with high-quality EPDM gaskets provide improved protection against dust, air, and moisture.",
  },
  {
    title: "Durable Structure",
    desc: "Built on a robust steel or aluminum sub-frame for commercial use.",
  },
];

const reeferComponents = [
  {
    title: "Insulated Body",
    desc: "Thick foam panels prevent external heat from entering the cargo area.",
  },
  {
    title: "Transport Refrigeration Unit (TRU)",
    desc: "A mechanical system (often powered by the truck engine, a separate diesel generator, or electric battery) that cools or heats the space.",
  },
  {
    title: "Digital Controls & Telematics",
    desc: "Sensors and remote tracking tools monitor temperature logs and door openings in real time.",
  },
];

const reeferKeyUses = [
  {
    title: "Food & Beverage",
    desc: 'Transporting meat, seafood, dairy, produce, and ice cream while avoiding the bacteria "danger zone" (40°F–140°F).',
  },
  {
    title: "Pharmaceuticals",
    desc: "Keeping vaccines, biologics, and sensitive medicines within strict Good Distribution Practice (GDP) ranges.",
  },
  {
    title: "Other Goods",
    desc: "Moving floral arrangements, high-end garments, or chemicals requiring climate control.",
  },
];

const chillerVanUses = [
  {
    title: "Temperature Control",
    desc: "Maintains a consistent chilled environment.",
  },
  {
    title: "Insulated Body",
    desc: "Minimizes external heat transfer.",
  },
  {
    title: "Refrigeration Unit",
    desc: "Provides reliable active cooling.",
  },
  {
    title: "Fresh Goods",
    desc: "Ideal for dairy, fruits, vegetables, and beverages.",
  },
];

const freezerVanUses = [
  {
    title: "Deep Cooling",
    desc: "Maintains consistently low temperatures.",
  },
  {
    title: "Thermal Insulation",
    desc: "Prevents heat penetration into the cargo area.",
  },
  {
    title: "Freezer Unit",
    desc: "Provides continuous low-temperature cooling.",
  },
  {
    title: "Frozen Products",
    desc: "Suitable for meat, seafood, ice cream, and frozen foods.",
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

const VEHICLE_IMG_HOVER =
  "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]";

/** Reusable automotive showcase frame adding lift, border glow, sheen sweep, and accent reveal on hover. */
function VehicleImageFrame({ children, className = "" }) {
  return (
    <div
      className={`relative rounded-[5px] overflow-hidden border border-slate-200 group transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-orange-400/80 hover:shadow-[0_14px_30px_rgba(255,102,0,0.14),0_6px_14px_rgba(15,23,42,0.08)] ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-[150%] group-hover:translate-x-[340%] transition-transform duration-1000 ease-out z-[2]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#FF6600] via-[#FF8533] to-[#E64800] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-[2]"
      />
    </div>
  );
}

function ImageSlot({
  label,
  hint = "Image placeholder — add src when ready",
  src = "",
  alt = "",
  aspectClass = "h-56 sm:h-64",
  tone = "light",
  fit = "cover",
  className = "",
}) {
  if (src) {
    const bgTone =
      tone === "orange"
        ? "bg-[#FF6600]"
        : tone === "white"
          ? "bg-white"
          : tone === "dark"
            ? "bg-black"
            : "bg-slate-100";

    return (
      <VehicleImageFrame className={`${bgTone} ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={alt || label}
          className={`w-full h-full block ${VEHICLE_IMG_HOVER} ${
            fit === "contain" ? "object-contain p-4 sm:p-5" : "object-cover"
          }`}
        />
      </VehicleImageFrame>
    );
  }

  return (
    <div
      className={`rounded-[5px] border-2 border-dashed ${
        tone === "orange"
          ? "border-orange-300 bg-orange-50/70 text-orange-900"
          : "border-slate-300 bg-slate-100/80 text-slate-600"
      } flex flex-col items-center justify-center text-center p-4 select-none ${aspectClass} ${className}`}
    >
      <div
        className={`w-10 h-10 rounded-[5px] flex items-center justify-center mb-2 ${
          tone === "orange"
            ? "bg-orange-100 text-orange-600 border border-orange-200"
            : "bg-white text-slate-500 border border-slate-200 shadow-xs"
        }`}
      >
        <ImagePlus size={20} />
      </div>
      <span className="text-xs font-bold uppercase tracking-wide leading-snug">
        {label}
      </span>
      <span className="text-[11px] opacity-75 mt-1">{hint}</span>
    </div>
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

function SizeMatrixTable({ title, headers, rows }) {
  return (
    <div className="rounded-[5px] overflow-x-auto border border-slate-300 bg-white shadow-sm">
      {title && (
        <div className="bg-gradient-to-r from-[#FF6600] to-[#E64800] text-white text-center text-xs font-bold uppercase tracking-wider px-4 py-2">
          {title}
        </div>
      )}
      <table className="w-full border-collapse text-center text-xs sm:text-sm">
        <thead>
          <tr className="font-bold uppercase tracking-wide text-slate-900">
            {headers.map((header, idx) => (
              <th
                key={header}
                className={`border-b border-r last:border-r-0 border-slate-300 px-3 py-2.5 ${
                  idx % 2 === 0 ? "bg-orange-100" : "bg-slate-100"
                }`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, rIdx) => (
            <tr
              key={rIdx}
              className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50"}
            >
              {cells.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`border-t border-r last:border-r-0 border-slate-300 px-3 py-2 text-slate-800 ${
                    cIdx === 0 ? "font-semibold" : "font-medium"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FeatureList({ items, compact = false }) {
  return (
    <ul className={compact ? "space-y-2" : "space-y-2.5"}>
      {items.map((item) => (
        <li
          key={item.title}
          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
        >
          <ArrowRightCircle
            size={15}
            className="text-[#FF6600] shrink-0 mt-0.5"
          />
          <span>
            <strong className="text-slate-900">{item.title}:</strong>{" "}
            {item.desc}
          </span>
        </li>
      ))}
    </ul>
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

      {/* ─── 2. RECOVERY & BREAKDOWN TRUCKS SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              24/7 Fleet Recovery &amp; Assistance
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">RECOVERY</span> &amp; BREAKDOWN{" "}
              <span className="text-[#E64800]">TRUCKS</span>
            </h2>
            <TriToneDivider />
          </ScrollReveal>

          {/* OPEN RECOVERY TRUCK */}
          <div className="mb-8 bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <ScrollReveal direction="left">
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                OPEN RECOVERY TRUCK
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Recovery and breakdown response is time-critical work. Our
                recovery truck bodies are fabricated with a full-width sliding
                or tilting flatbed, giving crews a fast, safe way to load
                disabled vehicles from any angle — vehicles shown are actual
                units fabricated at our workshop.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-5">
              <ScrollReveal direction="left" className="lg:col-span-7">
                <ImageSlot
                  src="/image copy 25.png"
                  alt="Open Recovery Truck at Al Suwaidi Technical Center Workshop"
                  label="Open Recovery Truck — Main Workshop View"
                  aspectClass="aspect-[21/9] lg:aspect-auto lg:h-full lg:min-h-[260px]"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-5 flex flex-col justify-center"
              >
                <SizeMatrixTable
                  headers={["TRUCK SIZE", "OUTER SIZE"]}
                  rows={recoverySizeRows}
                />
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ScrollReveal direction="left">
                <ImageSlot
                  src="/image copy 26.png"
                  alt="Open Recovery Truck Right Side 3/4 View"
                  label="Open Recovery — Right Side View"
                  tone="orange"
                  aspectClass="aspect-[16/10] md:aspect-auto md:h-44 lg:h-52"
                />
              </ScrollReveal>
              <ScrollReveal direction="left" delay={0.06}>
                <ImageSlot
                  src="/open-recovery-rear.jpg"
                  alt="Open Recovery Truck Rear Bed View"
                  label="Open Recovery — Rear Bed View"
                  tone="orange"
                  aspectClass="aspect-[4/3] md:aspect-auto md:h-44 lg:h-52"
                />
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.06}>
                <ImageSlot
                  src="/open-recovery-side.jpg"
                  alt="Open Recovery Truck Left Side Profile"
                  label="Open Recovery — Left Side View"
                  tone="orange"
                  aspectClass="aspect-[2/1] md:aspect-auto md:h-44 lg:h-52"
                />
              </ScrollReveal>
            </div>
          </div>

          {/* CLOSED BOX RECOVERY TRUCK */}
          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <ScrollReveal direction="right">
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                CLOSED BOX RECOVERY TRUCK
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Built on a dependable Isuzu truck platform and crafted with
                premium body-building quality, this vehicle combines a sleek
                white box with black curtains, remote-controlled operation,
                T-door rear access, and protective side covers for safe,
                efficient, and professional vehicle recovery operations.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <ScrollReveal direction="left" className="lg:col-span-7">
                <ImageSlot
                  src="/closed-box-recovery-front.jpg"
                  alt="Closed Box Recovery Truck Front 3/4 View"
                  label="Closed Box Recovery Truck — Front 3/4 View"
                  aspectClass="h-60 sm:h-72 lg:h-80"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-5"
              >
                <ImageSlot
                  src="/closed-box-recovery-rear.jpg"
                  alt="Closed Box Recovery Truck Rear T-Door View"
                  label="Closed Box Recovery — Rear T-Door View"
                  tone="orange"
                  aspectClass="h-60 sm:h-72 lg:h-80"
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. CARGO TRANSPORTER TRUCKS (DROP SIDE) SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Commercial General Cargo
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">CARGO TRANSPORTER</span> TRUCKS{" "}
              <span className="text-slate-900">(DROP SIDE)</span>
            </h2>
            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
              Our drop-side cargo transporter bodies are designed for easy
              loading and unloading from any side of the vehicle — ideal for
              commercial logistics and general material transport where access
              speed matters as much as capacity. Units shown are fabricated at
              our workshop.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              {cargoDropSideBullets.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-[5px] border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 font-medium shadow-xs"
                >
                  <CheckCircle2
                    size={16}
                    className="text-orange-600 shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)] space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal direction="left" className="lg:col-span-7">
                <ImageSlot
                  src="/cargo-dropside-workshop.jpg"
                  alt="Cargo Transporter Truck Drop Side at Al Suwaidi Technical Center"
                  label="Cargo Transporter Truck (Drop Side) — Workshop View"
                  aspectClass="h-60 sm:h-72 lg:h-80"
                />
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-5"
              >
                <SizeMatrixTable
                  title="CARGO BODY SIZE (LxWxH)"
                  headers={["TRUCK SIZE", "CARGO BODY SIZE (LxWxH)"]}
                  rows={cargoDropSideRows}
                />
              </ScrollReveal>
            </div>

            <ScrollReveal
              direction="left"
              className="bg-slate-50 rounded-[5px] border border-slate-200 p-5"
            >
              <FeatureList items={cargoDropSideFeatures} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 4. CRANE-MOUNTED BODIES WITH CARGO SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Self-Loading Cargo &amp; Lifting
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">CRANE-MOUNTED</span> BODIES WITH{" "}
              <span className="text-[#E64800]">CARGO</span>
            </h2>
            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
              When a job needs both a cargo deck and on-site lifting, a
              crane-mounted body does both. We fabricate the flatbed structure
              and integrate the crane mounting so the whole unit works as one —
              the right choice for site delivery, material handling, and light
              lifting work.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              {craneBullets.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-[5px] border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm text-slate-700 font-medium"
                >
                  <CheckCircle2
                    size={16}
                    className="text-orange-600 shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)] space-y-6">
            <ScrollReveal direction="left">
              <ImageSlot
                src="/crane-cargo-main.jpg"
                alt="UNIC Crane-Mounted Cargo Truck at Al Suwaidi Technical Center"
                label="Crane-Mounted Cargo Truck — Main Workshop View"
                aspectClass="aspect-[12/5]"
              />
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.08}>
              <SizeMatrixTable
                title="CRANE WITH CARGO BODY SIZE (LxWxH)"
                headers={[
                  "TRUCK SIZE",
                  "CRANE CAPACITY",
                  "CARGO BODY SIZE (LxWxH)",
                ]}
                rows={craneSizeRows}
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <ScrollReveal direction="left" className="md:col-span-3">
                <ImageSlot
                  src="/crane-cargo-rear-34.jpg"
                  alt="UNIC Crane-Mounted Cargo Truck Rear 3/4 View"
                  label="Crane Truck — Rear 3/4 View"
                  tone="orange"
                  aspectClass="aspect-[6/5] max-w-sm mx-auto w-full md:max-w-none md:aspect-auto md:h-56 lg:h-64 xl:h-72"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="left"
                delay={0.06}
                className="md:col-span-6"
              >
                <ImageSlot
                  src="/crane-cargo-6x4.jpg"
                  alt="UNIC G1200 Crane-Mounted 6x4 Multi-Axle Truck"
                  label="Crane Truck — 6×4 Multi-Axle View"
                  tone="orange"
                  aspectClass="aspect-[2/1] md:aspect-auto md:h-56 lg:h-64 xl:h-72"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.06}
                className="md:col-span-3"
              >
                <ImageSlot
                  src="/crane-cargo-boom-rear.jpg"
                  alt="UNIC G1200 Crane Boom and Cargo Deck Rear View"
                  label="Crane Truck — Boom & Deck Rear View"
                  tone="orange"
                  aspectClass="aspect-square max-w-sm mx-auto w-full md:max-w-none md:aspect-auto md:h-56 lg:h-64 xl:h-72"
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. OPEN BODY CARGO TRUCK SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Fixed-Side Cargo Configuration
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">OPEN BODY</span> CARGO TRUCK
            </h2>
            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
              The Dianna truck body is a fixed-side cargo configuration, built
              for operators who need a secure, enclosed load area rather than
              drop-side access. It&apos;s a straightforward, durable option for
              goods that need to stay protected in transit.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              {openBodyBullets.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-[5px] border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm text-slate-700 font-medium shadow-xs"
                >
                  <CheckCircle2
                    size={16}
                    className="text-orange-600 shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {/* CARGO BOX WITH GRILLS */}
            <ScrollReveal
              direction="left"
              className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-3">
                CARGO BOX WITH GRILLS
              </h3>
              <ImageSlot
                src="/open-body-with-grills.jpg"
                alt="Open Body Cargo Box With Grills Side Profile"
                label="Cargo Box With Grills — Side Profile"
                aspectClass="aspect-[29/10]"
              />
            </ScrollReveal>

            {/* TECHNICAL SPECIFICATION BAR */}
            <ScrollReveal direction="right">
              <div className="rounded-[5px] overflow-x-auto border border-slate-300 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#FF6600] to-[#E64800] text-white text-center text-xs font-bold uppercase tracking-wider px-4 py-2">
                  TECHNICAL SPECIFICATION
                </div>
                <table className="w-full border-collapse text-center text-xs sm:text-sm">
                  <thead>
                    <tr className="font-bold uppercase tracking-wide text-slate-900">
                      {openBodySpecs.map((col, idx) => (
                        <th
                          key={col.header}
                          className={`border-b border-r last:border-r-0 border-slate-300 px-3 py-2.5 w-1/4 ${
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
                      {openBodySpecs.map((col) => (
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
            </ScrollReveal>

            {/* CARGO BOX WITHOUT GRILLS */}
            <ScrollReveal
              direction="left"
              className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]"
            >
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-3">
                CARGO BOX WITHOUT GRILLS
              </h3>
              <ImageSlot
                src="/open-body-without-grills.jpg"
                alt="Open Body Cargo Box Without Grills Side Profile"
                label="Cargo Box Without Grills — Side Profile"
                aspectClass="aspect-[31/10]"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── 6. SLIDING DOOR / BEVERAGE TRUCK SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              FMCG &amp; Beverage Distribution
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              SLIDING DOOR /{" "}
              <span className="text-[#FF6600]">BEVERAGE TRUCK</span>
            </h2>
            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              Designed for efficient and safe beverage distribution, these
              trucks feature purpose-built cargo bodies with sliding side doors,
              side-loading bays, or curtain-side access for quick loading and
              unloading.
            </p>
          </ScrollReveal>

          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)] space-y-6">
            {/* Top 3 Views */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <ScrollReveal direction="left" className="lg:col-span-5">
                <ImageSlot
                  src="/beverage-closed-sliding.jpg"
                  alt="Sliding Door Beverage Truck at Al Suwaidi Technical Center"
                  label="Beverage Truck — Closed Sliding Doors"
                  aspectClass="aspect-[2/1] lg:aspect-auto lg:h-52 xl:h-56"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="left"
                delay={0.06}
                className="lg:col-span-2"
              >
                <ImageSlot
                  src="/beverage-front-orange.jpg"
                  alt="Sliding Door Beverage Truck Front Cab View"
                  label="Beverage Truck — Front Cab View"
                  tone="orange"
                  aspectClass="aspect-[9/10] max-w-xs mx-auto w-full lg:max-w-none lg:aspect-auto lg:h-52 xl:h-56"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.06}
                className="lg:col-span-5"
              >
                <ImageSlot
                  src="/beverage-open-bays.jpg"
                  alt="Beverage Truck With Open Sliding Side Bays"
                  label="Beverage Truck — Open Side Bays"
                  aspectClass="aspect-[2/1] lg:aspect-auto lg:h-52 xl:h-56"
                />
              </ScrollReveal>
            </div>

            {/* Size Table with merged Tonnage cells */}
            <ScrollReveal direction="left">
              <div className="rounded-[5px] overflow-x-auto border border-slate-300 bg-white shadow-sm">
                <table className="w-full border-collapse text-center text-xs sm:text-sm">
                  <thead>
                    <tr className="font-bold uppercase tracking-wide text-slate-900">
                      <th className="border-b border-r border-slate-300 px-3 py-2.5 w-1/3 bg-orange-100">
                        TRUCK SIZE
                      </th>
                      <th className="border-b border-slate-300 px-3 py-2.5 w-2/3 bg-slate-100">
                        CARGO BODY SIZE (LxWxH)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {beverageSizeGroups.map((group) =>
                      group.dims.map((dim, idx) => (
                        <tr key={dim} className="bg-white">
                          {idx === 0 && (
                            <td
                              rowSpan={group.dims.length}
                              className="border-t border-r border-slate-300 px-3 py-2.5 font-bold text-slate-900 align-middle bg-slate-50/70"
                            >
                              {group.size}
                            </td>
                          )}
                          <td className="border-t border-slate-300 px-3 py-2 text-slate-800 font-medium">
                            {dim}
                          </td>
                        </tr>
                      )),
                    )}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>

            {/* Bottom 2-Column: 6 Key Features + Front ATC View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal
                direction="left"
                className="lg:col-span-6 bg-white rounded-[5px] border border-slate-200 p-5"
              >
                <FeatureList items={beverageFeatures} compact />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-6"
              >
                <ImageSlot
                  src="/beverage-front-atc.jpg"
                  alt="ATC Branded Sliding Door Beverage Truck Front View"
                  label="Beverage Truck — Front ATC Branded View"
                  tone="white"
                  fit="contain"
                  aspectClass="h-72 sm:h-96"
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 7. INSULATED DRY CARGO BOX SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Passive Thermal Protection
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">INSULATED</span> DRY CARGO BOX
            </h2>
            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              An Insulated Dry Cargo Box is an enclosed truck body designed to
              protect cargo from external heat and cold by using thermal
              insulation panels, without active refrigeration.
            </p>
          </ScrollReveal>

          <div className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)] space-y-6">
            {/* 4-Column Orange Backdrop Row */}
            <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
              <ScrollReveal direction="left" className="col-span-2 lg:col-span-5">
                <ImageSlot
                  src="/drybox-side-door.jpg"
                  alt="Insulated Dry Cargo Box With Side Access Door"
                  label="Insulated Dry Box — Side Door"
                  tone="orange"
                  aspectClass="aspect-[21/10] lg:aspect-auto lg:h-52 xl:h-56"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="left"
                delay={0.05}
                className="col-span-1 lg:col-span-2"
              >
                <ImageSlot
                  src="/drybox-open-interior.jpg"
                  alt="Insulated Dry Cargo Box Open Rear Interior"
                  label="Insulated Dry Box — Open Interior"
                  tone="orange"
                  aspectClass="aspect-[4/5] lg:aspect-auto lg:h-52 xl:h-56"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.05}
                className="col-span-1 lg:col-span-2"
              >
                <ImageSlot
                  src="/drybox-rear-doors.jpg"
                  alt="Insulated Dry Cargo Box Closed Rear Doors"
                  label="Insulated Dry Box — Rear Doors"
                  tone="orange"
                  aspectClass="aspect-[4/5] lg:aspect-auto lg:h-52 xl:h-56"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="col-span-2 lg:col-span-3"
              >
                <ImageSlot
                  src="/drybox-front-34.jpg"
                  alt="Insulated Dry Cargo Box Front 3/4 View"
                  label="Insulated Dry Box — Front 3/4"
                  tone="orange"
                  aspectClass="aspect-square max-w-xs mx-auto w-full lg:max-w-none lg:aspect-auto lg:h-52 xl:h-56"
                />
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal
                direction="left"
                className="lg:col-span-6 bg-slate-50 rounded-[5px] border border-slate-200 p-5"
              >
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 mb-3">
                  KEY FEATURES:
                </h3>
                <FeatureList items={insulatedDryBoxFeatures} compact />
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-6"
              >
                <ImageSlot
                  src="/drybox-side-profile.png"
                  alt="Insulated Dry Cargo Box Truck Side Profile"
                  label="Insulated Dry Cargo Box — Full Side Profile"
                  tone="white"
                  fit="contain"
                  aspectClass="h-56 sm:h-72"
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 8. REFRIGERATED TRUCKS SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Active Temperature-Controlled Fleet
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              REFRIGERATED <span className="text-[#FF6600]">TRUCKS</span>
            </h2>
            <TriToneDivider />

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              Refrigerated trucks (also called reefer or fridge trucks) are
              specialized vehicles with insulated bodies and powered cooling
              units built to transport temperature-sensitive freight.
            </p>
          </ScrollReveal>

          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)] space-y-6">
            {/* CORE COMPONENTS */}
            <ScrollReveal direction="left">
              <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 mb-3">
                CORE COMPONENTS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reeferComponents.map((comp) => (
                  <div
                    key={comp.title}
                    className="bg-white rounded-[5px] border border-slate-200 border-t-2 border-t-[#FF6600] p-4 shadow-xs"
                  >
                    <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wide text-slate-900 mb-1.5">
                      {comp.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {comp.desc}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* 3 Orange Backdrop Views */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ScrollReveal direction="left">
                <ImageSlot
                  src="/reefer-truck-left-34.jpg"
                  alt="Refrigerated Truck Left 3/4 View With Cooling Unit"
                  label="Refrigerated Truck — Left 3/4 View"
                  tone="orange"
                  aspectClass="aspect-square"
                />
              </ScrollReveal>
              <ScrollReveal direction="left" delay={0.06}>
                <ImageSlot
                  src="/reefer-truck-rear-curtain.jpg"
                  alt="Refrigerated Truck Open Rear Doors With Thermal Strip Curtain"
                  label="Refrigerated Truck — Open Rear Strip Curtain"
                  tone="orange"
                  aspectClass="aspect-square"
                />
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.06}>
                <ImageSlot
                  src="/reefer-truck-right-door.jpg"
                  alt="Refrigerated Truck Right Side Access Door View"
                  label="Refrigerated Truck — Right Side Door View"
                  tone="orange"
                  aspectClass="aspect-square"
                />
              </ScrollReveal>
            </div>

            {/* Bottom 2-Column: Front Reefer View + KEY USES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal direction="left" className="lg:col-span-5">
                <ImageSlot
                  src="/reefer-truck-front-white.png"
                  alt="Refrigerated Truck Front View With Roof Cooling Unit"
                  label="Refrigerated Truck — Front View with Cooling Unit"
                  tone="white"
                  fit="contain"
                  aspectClass="h-72 sm:h-96"
                />
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-7 bg-white rounded-[5px] border border-slate-200 p-5 sm:p-6"
              >
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-slate-900 mb-4">
                  KEY USES:
                </h3>
                <FeatureList items={reeferKeyUses} />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 9. CHILLER & FREEZER VANS SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <span className="inline-block px-3 py-1 rounded-[5px] bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
              Last-Mile Chilled &amp; Frozen Delivery
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">CHILLER</span> &amp;{" "}
              <span className="text-[#E64800]">FREEZER</span> VANS
            </h2>
            <TriToneDivider />
          </ScrollReveal>

          {/* CHILLER VAN */}
          <div className="mb-8 bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <ScrollReveal direction="left">
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-1">
                CHILLER VAN
              </h3>
              <p className="text-sm text-slate-600 mb-5">
                Designed to maintain cool, stable temperatures for fresh and
                temperature-sensitive goods during transportation.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <ScrollReveal direction="left" className="lg:col-span-5">
                <ImageSlot
                  src="/chiller-van-front.png"
                  alt="Chiller Van Front View with Roof Cooling Unit"
                  label="Chiller Van — Front View with Roof Unit"
                  hint="Add front chiller van image"
                  tone="white"
                  fit="contain"
                  aspectClass="h-64 sm:h-80 lg:h-[340px]"
                />
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-7 space-y-4"
              >
                <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-4 sm:p-5">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-600 mb-3">
                    KEY USES:
                  </h4>
                  <FeatureList items={chillerVanUses} compact />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <ImageSlot
                    src="/chiller-van-rear-open.jpg"
                    alt="Chiller Van Rear Open View"
                    label="Chiller — Rear Open View"
                    hint="Orange backdrop"
                    tone="orange"
                    aspectClass="aspect-square"
                  />
                  <ImageSlot
                    src="/chiller-van-side-interior.jpg"
                    alt="Chiller Van Side Interior"
                    label="Chiller — Side Interior"
                    hint="Side door view"
                    tone="orange"
                    aspectClass="aspect-square"
                  />
                  <ImageSlot
                    src="/chiller-van-roof-unit.jpg"
                    alt="Chiller Van Roof Cooling Unit & Side View"
                    label="Chiller — Roof Cooling Unit"
                    hint="Orange backdrop"
                    tone="orange"
                    aspectClass="aspect-square"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* FREEZER VAN */}
          <div className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <ScrollReveal direction="right">
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-slate-900 mb-1">
                FREEZER VAN
              </h3>
              <p className="text-sm text-slate-600 mb-5">
                Built for frozen and deep-frozen transportation, maintaining low
                temperatures to protect products throughout delivery.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <ScrollReveal
                direction="left"
                className="lg:col-span-7 order-2 lg:order-1 space-y-4"
              >
                <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-4 sm:p-5">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-600 mb-3">
                    KEY USES:
                  </h4>
                  <FeatureList items={freezerVanUses} compact />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <ImageSlot
                    src="/freezer-van-side-curtain.jpg"
                    alt="Freezer Van Side Curtain View"
                    label="Freezer — Side Curtain View"
                    hint="Side door open"
                    tone="orange"
                    aspectClass="aspect-square"
                  />
                  <ImageSlot
                    src="/freezer-van-rear-open.jpg"
                    alt="Freezer Van Rear Open Doors View"
                    label="Freezer — Rear Open Doors"
                    hint="Orange backdrop"
                    tone="orange"
                    aspectClass="aspect-square"
                  />
                  <ImageSlot
                    src="/freezer-van-full-side-open.jpg"
                    alt="Freezer Van Full Side Open View"
                    label="Freezer — Full Side Open"
                    hint="Orange backdrop"
                    tone="orange"
                    aspectClass="aspect-square"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-5 order-1 lg:order-2"
              >
                <ImageSlot
                  src="/freezer-van-front-white.png"
                  alt="Freezer Van Front View with Roof Cooling Unit"
                  label="Freezer Van — Front View with Roof Unit"
                  hint="Add front freezer van image"
                  tone="white"
                  fit="contain"
                  aspectClass="h-64 sm:h-80 lg:h-[340px]"
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 10. INSULATED & REFRIGERATED TRAILER BODIES SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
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

                <div className="bg-white rounded-[5px] border border-slate-200 p-4 space-y-2.5">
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

              {/* Right Column: Side Image Showcase + 6-Image Thumbnails */}
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-7 space-y-3"
              >
                <VehicleImageFrame className="bg-[#FF6600] aspect-[16/9]">
                  <img
                    src={activeInsulated.src}
                    alt={activeInsulated.alt}
                    className={`w-full h-full object-cover block ${VEHICLE_IMG_HOVER}`}
                  />
                  <div className="absolute bottom-3 left-3 z-[3] bg-slate-900/85 backdrop-blur-sm text-white px-3 py-1.5 rounded-[5px] text-xs font-semibold tracking-wide">
                    {activeInsulated.label}
                  </div>
                </VehicleImageFrame>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {insulatedGallery.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveInsulatedIndex(idx)}
                      aria-label={item.label}
                      className={`group relative rounded-[5px] overflow-hidden border bg-[#FF6600] h-14 sm:h-16 transition-all cursor-pointer ${
                        idx === activeInsulatedIndex
                          ? "border-orange-600 ring-2 ring-orange-300 opacity-100"
                          : "border-slate-200 opacity-75 hover:opacity-100 hover:border-orange-400"
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 11. TIPPER DUMP TRUCKS & TRAILERS SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200">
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
          <div className="mb-8 rounded-[5px] border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal direction="left" className="lg:col-span-6">
                <VehicleImageFrame className="bg-slate-100">
                  <img
                    src="/image copy 13.png"
                    alt="Hydraulic Tipper Dump Truck"
                    className={`w-full aspect-[2/1] object-cover block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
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
          <div className="rounded-[5px] border border-slate-200 bg-white p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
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
                <VehicleImageFrame className="bg-slate-100">
                  <img
                    src="/image copy 14.png"
                    alt="Heavy Tipper Dump Semi-Trailer"
                    className={`w-full aspect-[2/1] object-cover block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 12. WATER & SEWAGE TANKER TRUCKS SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">WATER</span> &amp;{" "}
              <span className="text-[#E64800]">SEWAGE</span> TANKER TRUCKS
            </h2>

            <TriToneDivider />
          </ScrollReveal>

          {/* WATER TANKER TRUCK */}
          <div className="mb-8 bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <ScrollReveal direction="left" className="lg:col-span-8">
                <VehicleImageFrame className="bg-white">
                  <img
                    src="/image copy 15.png"
                    alt="Water Tanker Truck Heavy Chassis"
                    className={`w-full h-auto block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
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
          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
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
                <VehicleImageFrame className="bg-white">
                  <img
                    src="/image copy 20.png"
                    alt="Sewage Tanker Truck Wastewater Transport"
                    className={`w-full h-auto block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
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

      {/* ─── 13. SPECIALIZED FABRICATION SECTION ─── */}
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
            <VehicleImageFrame className="bg-slate-50 mb-4">
              <img
                src="/image copy 17.png"
                alt="Mobile Workshop Truck"
                className={`w-full h-auto block ${VEHICLE_IMG_HOVER}`}
              />
            </VehicleImageFrame>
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
              <VehicleImageFrame className="bg-slate-50 mb-4">
                <img
                  src="/image copy 18.png"
                  alt="Mobile Home Trailer Caravan"
                  className={`w-full aspect-[16/10] object-cover block ${VEHICLE_IMG_HOVER}`}
                />
              </VehicleImageFrame>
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
              <VehicleImageFrame className="bg-slate-50 mb-4">
                <img
                  src="/image copy 19.png"
                  alt="Mobile Restaurant Food Truck Van"
                  className={`w-full aspect-[16/10] object-cover block ${VEHICLE_IMG_HOVER}`}
                />
              </VehicleImageFrame>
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

      {/* ─── 14. FLATBED & HIGH SIDE TRAILERS SECTION ─── */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200">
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
                  className="flex items-start gap-2.5 rounded-[5px] border border-slate-200 bg-slate-50 px-4 py-3 text-xs sm:text-sm text-slate-700 font-medium shadow-sm"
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
          <div className="mb-8 rounded-[5px] border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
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

                <VehicleImageFrame className="bg-white">
                  <img
                    src="/image copy 9.png"
                    alt="Flatbed Trailer Heavy Duty Chassis"
                    className={`w-full aspect-[3/2] object-cover block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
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
          <div className="rounded-[5px] border border-slate-200 bg-slate-50 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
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
                <VehicleImageFrame className="bg-white">
                  <img
                    src="/image copy 10.png"
                    alt="High Side Trailer Bulk Material Transport"
                    className={`w-full aspect-[3/2] object-cover block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 15. LOW BED TRAILERS & DOUBLE DECK CAR CARRIERS SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight leading-snug text-slate-900">
              <span className="text-[#FF6600]">LOW BED</span> TRAILERS &amp;{" "}
              <span className="text-[#E64800]">DOUBLE DECK CAR</span> CARRIERS
            </h2>

            <TriToneDivider />
          </ScrollReveal>

          {/* LOWBED TRAILER */}
          <div className="mb-10 bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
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
                <VehicleImageFrame className="bg-slate-50">
                  <img
                    src="/image copy 11.png"
                    alt="Lowbed Trailer Heavy Machinery Transport"
                    className={`w-full h-auto block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
              </ScrollReveal>
              <ScrollReveal
                direction="right"
                delay={0.08}
                className="lg:col-span-4"
              >
                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-5 border border-slate-200">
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
          <div className="bg-white rounded-[5px] border border-slate-200 p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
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
                <VehicleImageFrame className="bg-slate-50">
                  <img
                    src="/double-deck-car-carrier.jpg"
                    alt="Double Deck Car Carrier Multi-Vehicle Trailer"
                    className={`w-full h-auto block ${VEHICLE_IMG_HOVER}`}
                  />
                </VehicleImageFrame>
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

      {/* ─── 16. OVERVIEW & WHAT WE FABRICATE SECTION ─── */}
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

      {/* ─── 17. MUNICIPAL & UTILITY VEHICLE BODIES SECTION ─── */}
      <section className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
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

            <ScrollReveal direction="right" className="lg:col-span-7">
              <VehicleImageFrame className="bg-slate-50 p-4">
                <img
                  src="/image copy 16.png"
                  alt="Municipal Refuse and Utility Compactor Truck"
                  className={`w-full h-auto max-h-[400px] object-contain block mx-auto ${VEHICLE_IMG_HOVER}`}
                />
              </VehicleImageFrame>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

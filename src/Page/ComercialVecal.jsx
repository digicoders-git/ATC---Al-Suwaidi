import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  Wrench,
  Factory,
  Shield,
  CheckCircle,
  ArrowRight,
  Phone,
  Clock,
  Users,
  Award,
  Sparkles,
  Cog,
  HardHat,
  Zap,
  Hammer,
  Settings,
  Layers,
  Maximize2,
  FileText,
  ChevronRight,
  Download,
  Check,
  Mail,
  MapPin,
  X,
  Sliders,
  ShieldCheck,
  Flame,
} from "lucide-react";

import ServiceSooller from "../Component/ServiceSooller";

/* ─── DATA BASED ON OFFICIAL BROCHURE ─── */

const stats = [
  { value: "32+ Yrs", label: "Industry Legacy (Since 1991)", icon: Clock },
  { value: "100%", label: "GCC Axle & Road Compliant", icon: ShieldCheck },
  { value: "32-Ton", label: "Heavy Bogie Axle Rating", icon: CheckCircle },
  { value: "ISO 9001", label: "Certified Manufacturing", icon: Award },
];

const fleetChips = [
  "Flat Bed Trailer",
  "High Side Trailer",
  "Low Bed Trailer",
  "Double Deck Car Carrier",
  "Water Tanker",
  "Tipper Dump Trailer",
  "Tanker Trailer",
  "Tipper Dump Truck",
  "Tanker Truck",
  "Sewage Tanker",
  "Cargo Transporter Truck (Drop Side)",
  "Car Recovery Truck",
  "Block Crane",
  "Boom Truck",
  "Caravan (Mobile Home)",
  "Mobile Workshop Truck",
  "Mobile Restaurant Truck",
  "Open Recovery Truck",
  "Closed Box Recovery Truck",
];

const vehicles = [
  /* ─── 01. FLATBED TRAILER (Page 16) ─── */
  {
    id: "flatbed-trailer",
    title: "Flatbed Trailer",
    category: "trailers",
    subtitle: "Heavy Machinery & Structural Cargo Transport",
    image: "/Flatbed Trailer  product card.png",
    desc: "Built for the realities of GCC logistics operations. Combines a heavy-duty chassis mount with precision-welded steel body, engineered to balance payload capacity against tare weight.",
    highlights: ["12,500mm Deck Length", "32-Ton Bogie Axle", "400×200 I-Beam Chassis"],
    specs: [
      { label: "Overall Length", value: "12,500 mm" },
      { label: "Overall Width", value: "2,500 mm" },
      { label: "Main Chassis", value: "400 × 200 × 66 kg/mtr 'I' Beam" },
      { label: "Cross Members", value: "4mm Thick MS Brackets" },
      { label: "Floor Plate", value: "3mm Checkered Steel Plates" },
      { label: "Bogie Axle", value: "32 Ton Capacity Heavy Axle" },
      { label: "King Pin", value: "2-inch Heavy Forged Pin" },
      { label: "Coating", value: "2-Coat Anti-Corrosion Epoxy System" },
      { label: "Safety Lights", value: "6 Nos. Side Marker Lights each side" },
      { label: "Tyre Carrier", value: "01 No. Standard Spare Carrier" },
    ],
  },

  /* ─── 02. HIGH SIDE TRAILER (Page 16) ─── */
  {
    id: "high-side-trailer",
    title: "High Side Trailer",
    category: "trailers",
    subtitle: "Secure Bulk Material & Cargo Transportation",
    image: "/CommercialImage/High Side Trailer.png",
    desc: "High side trailer engineered for safe and efficient bulk load transportation with reinforced side wall protection, suited for desert and coastal road routes.",
    highlights: ["Tri-Axle Setup", "Welded Steel Side Walls", "Primer + 2K Topcoat"],
    specs: [
      { label: "Body Type", value: "High Side Fixed / Removable Wall" },
      { label: "Construction", value: "Heavy-Duty Welded Structural Steel" },
      { label: "Axle Configuration", value: "Tri-Axle Heavy Suspension" },
      { label: "Protective Finish", value: "Sandblast + Primer + 2K Topcoat" },
      { label: "Side Wall Height", value: "Custom (1,500mm – 2,200mm)" },
      { label: "Use Case", value: "Bulk Materials, Agricultural, Loose Cargo" },
    ],
  },

  /* ─── 03. LOW BED TRAILER (Page 17) ─── */
  {
    id: "low-bed-trailer",
    title: "Low Bed Trailer",
    category: "trailers",
    subtitle: "Heavy Equipment, Plant & Machinery Transport",
    image: "/CommercialImage/Low bed trailer (2).png",
    desc: "A low deck height keeps the center of gravity down, making it the safest choice for moving heavy construction equipment, generators, excavators, and plant machinery between sites.",
    highlights: ["Low-Profile Center of Gravity", "Heavy Underslung Axles", "Hydraulic / Manual Ramps"],
    specs: [
      { label: "Deck Height", value: "Low-Profile Design (1,150 mm from ground)" },
      { label: "Chassis Beam", value: "533 × 210 × 92 kg/m I-Beam" },
      { label: "Axle Configuration", value: "3 × 16-Ton Underslung Suspension" },
      { label: "Loading Ramps", value: "400 × 200 × 60 kg/m Heavy Ramp Frame" },
      { label: "Floor Surface", value: "5mm Heavy-Duty Checkered Steel" },
      { label: "Use Case", value: "Bulldozers, Piling Rigs, Generators, Heavy Machinery" },
    ],
  },

  /* ─── 04. DOUBLE DECK CAR CARRIER (Page 17) ─── */
  {
    id: "car-carrier",
    title: "Double Deck Car Carrier",
    category: "trailers",
    subtitle: "Multi-Vehicle Automotive Fleet Logistics",
    image: "/CommercialImage/Double deck car carrier.png",
    desc: "Purpose-built to transport multiple vehicles in a single trip. The two-level deck layout is engineered with secure certified tie-down points and safe loading ramps to maximize throughput.",
    highlights: ["Two-Level Deck System", "Multi-Vehicle Capacity", "Safe Angle Loading Ramps"],
    specs: [
      { label: "Deck Layout", value: "Two-Level Elevated Transport" },
      { label: "Capacity", value: "Multi-Vehicle (Sedans, SUVs, Pickups)" },
      { label: "Tie-Down Points", value: "Integrated Floor Wheel Chocks & Lashing" },
      { label: "Loading Ramps", value: "Hydraulic Upper Deck Tilt & Rear Ramps" },
      { label: "Use Case", value: "Vehicle Dealerships, Port Logistics, Fleet Towing" },
    ],
  },

  /* ─── 05. INSULATED REEFER TRAILER (Page 18) ─── */
  {
    id: "reefer-trailer",
    title: "Insulated & Refrigerated Reefer Trailer",
    category: "insulated",
    subtitle: "Cold Chain Logistics & Temperature-Sensitive Cargo",
    image: "/CommercialImage/Refrigerated Reefer Trailer.png",
    desc: "Insulated Dry Box and Refrigerated Trailers designed to maintain cool, stable temperatures for fresh foods, pharmaceuticals, and temperature-sensitive goods under intense GCC climate.",
    highlights: ["Polyurethane Core Sandwich Panels", "Deep Chiller to Frozen", "Stainless Floor Pan"],
    specs: [
      { label: "Body Type", value: "Insulated Refrigerated Semi-Trailer" },
      { label: "Insulation Core", value: "High-Density Injected Polyurethane (PUF)" },
      { label: "Temperature Rating", value: "+15°C to -25°C (Chilled to Sub-Zero)" },
      { label: "Interior Lining", value: "Food-Grade GRP / Stainless Steel Flooring" },
      { label: "Door Seals", value: "Multi-Lip EPDM Hermetic Gaskets" },
      { label: "Use Case", value: "Dairy, Meat, Produce, Pharma, Perishable Transport" },
    ],
  },

  /* ─── 06. REFRIGERATED BOX TRUCK (Page 18) ─── */
  {
    id: "reefer-box-truck",
    title: "Refrigerated Delivery Box Truck",
    category: "insulated",
    subtitle: "Urban Last-Mile Cold Chain Distribution",
    image: "/CommercialImage/Refrigerated Box pick up.png",
    desc: "Chassis-mounted insulated box body for fresh goods distribution across urban supermarkets, hotels, and retail stores with quick side-door access and reliable thermal efficiency.",
    highlights: ["Rigid Chassis Mounted", "Side Access Utility Door", "Lightweight Thermal Panels"],
    specs: [
      { label: "Body Type", value: "Rigid Chassis Mounted Cold Box" },
      { label: "Access Doors", value: "Double Rear Swing Doors + Side Chiller Door" },
      { label: "Cooling Unit", value: "Engine-Driven or Independent Diesel Chiller" },
      { label: "Floor Drain", value: "Self-Draining Stainless Steel Scuppers" },
      { label: "Use Case", value: "Supermarket Distribution, Catering, Bakery, Poultry" },
    ],
  },

  /* ─── 07. TIPPER DUMP TRUCK (Page 19) ─── */
  {
    id: "tipper-dump-truck",
    title: "Tipper Dump Truck",
    category: "tippers",
    subtitle: "Heavy Construction Bulk Unloading System",
    image: "/CommercialImage/Tripper Dump Truck.png",
    desc: "A hydraulic-tipping body mounted directly on a rigid chassis, built for carrying and unloading bulk construction materials like sand, aggregate, rock, and demolition waste on site.",
    highlights: ["Hydraulic Front/Underbody Hoist", "Rigid Truck Chassis Mount", "High-Tensile Wear Floor"],
    specs: [
      { label: "Body Type", value: "Hydraulic Rigid Tipper Body" },
      { label: "Chassis Fitment", value: "Direct Rigid Truck Chassis Integration" },
      { label: "Steel Grades", value: "High-Yield MS / Wear-Resistant Alloy" },
      { label: "Tailgate System", value: "Automatic Mechanical Cam-Lock Tailgate" },
      { label: "Use Case", value: "Quarries, Earthmoving, Road Construction, Demolition" },
    ],
  },

  /* ─── 08. TIPPER DUMP TRAILER (Page 19) ─── */
  {
    id: "tipper-dump-trailer",
    title: "Tipper Dump Trailer",
    category: "tippers",
    subtitle: "High-Volume Quarry & Bulk Haulage Semi-Trailer",
    image: "/CommercialImage/Tipper Dump Trailer.png",
    desc: "A trailer-based tipping solution for higher-volume material transport, ideal for contractors and quarry operators moving large quantities between sites on a regular schedule.",
    highlights: ["Heavy Semi-Trailer Chassis", "Multi-Stage Hydraulic Ram", "High-Volume Payload Tub"],
    specs: [
      { label: "Body Type", value: "Hydraulic Tipper Semi-Trailer" },
      { label: "Chassis", value: "High-Tensile Welded I-Beam Framework" },
      { label: "Tipping Cylinder", value: "Heavy-Duty Multi-Stage Front Telescopic Ram" },
      { label: "Axle System", value: "Heavy-Duty Tri-Axle Bogie Assembly" },
      { label: "Use Case", value: "Large-Scale Earthworks, Gravel, Mineral & Sand Hauling" },
    ],
  },

  /* ─── 09. WATER TANKER TRUCK (Page 20) ─── */
  {
    id: "water-tanker",
    title: "Water Tanker Truck",
    category: "tankers",
    subtitle: "Potable & Construction Water Distribution",
    image: "/CommercialImage/Tanker Truck.png",
    desc: "Designed for safe and efficient transportation of water. Features robust tank bodies, secure fittings, anti-surge baffles, and a dependable chassis mount for smooth road operation.",
    highlights: ["Anti-Surge Internal Baffles", "Heavy Epoxy Tank Lining", "High-Flow Discharge Valves"],
    specs: [
      { label: "Body Type", value: "Elliptical / Cylindrical Water Tank" },
      { label: "Chassis", value: "Heavy-Duty Truck Chassis (Rigid)" },
      { label: "Surge Protection", value: "Transverse Perforated Baffle Plates" },
      { label: "Discharge Options", value: "Gravity Dump, Pressure Spray Bar, High-Pressure Hose" },
      { label: "Internal Coating", value: "Food-Grade Anti-Bacterial Epoxy (Potable Water)" },
      { label: "Use Case", value: "Site Water Supply, Dust Suppression, Landscaping" },
    ],
  },

  /* ─── 10. SEWAGE & WASTEWATER TANKER (Page 20) ─── */
  {
    id: "sewage-tanker",
    title: "Sewage Tanker Truck",
    category: "tankers",
    subtitle: "Municipal & Industrial Liquid Waste Transportation",
    image: "/Sewage Tank.png",
    desc: "Built for collection and transportation of sewage and wastewater. Engineered for demanding municipal and industrial sanitation operations with thick steel shell and dual access manholes.",
    highlights: ["6mm Thick Steel Shell", "Dual Ø450mm Manholes", "Vacuum Suction Ready"],
    specs: [
      { label: "Tank Shell Thickness", value: "6 mm Heavy Carbon Steel" },
      { label: "Dish Ends Thickness", value: "6 mm Formed Dished Heads" },
      { label: "Baffle Plates", value: "4 Nos. Reinforced Internal Baffles" },
      { label: "Manholes", value: "2 Nos. Quick-Release (Ø450 mm)" },
      { label: "Valves", value: "3\" Suction (2 Nos.) & 4\" Delivery (4 Nos.)" },
      { label: "Level Indicator", value: "Heavy-Duty Sight Glass Level Gauge" },
      { label: "Use Case", value: "Municipal Sanitation, Sewage Disposal, Industrial Effluent" },
    ],
  },

  /* ─── 11. BULK TANKER TRAILER (Page 20) ─── */
  {
    id: "tank-trailer",
    title: "Bulk Tanker Trailer",
    category: "tankers",
    subtitle: "Long-Haul Liquid & Fuel Transport Semi-Trailer",
    image: "/CommercialImage/Tank Trailer.png",
    desc: "High-capacity trailer tanker for bulk liquid transportation over highway networks. Built with multi-compartment options, rollover protection, and anti-static grounding.",
    highlights: ["High-Volume Semi-Trailer", "Multi-Compartment Divisions", "Top Safety Walkway"],
    specs: [
      { label: "Body Type", value: "Semi-Trailer Liquid Tanker" },
      { label: "Compartments", value: "Single or Multi-Compartment Divisions" },
      { label: "Safety Features", value: "Full-Length Top Walkway with Foldable Handrails" },
      { label: "Suspension", value: "Tri-Axle Heavy-Duty Mechanical / Air Suspension" },
      { label: "Use Case", value: "Bulk Water, Fuel Distribution, Chemical Transport" },
    ],
  },

  /* ─── 12. MOBILE WORKSHOP TRUCK (Page 21) ─── */
  {
    id: "mobile-workshop",
    title: "Mobile Workshop Truck",
    category: "specialized",
    subtitle: "Self-Contained On-Site Maintenance & Field Repair",
    image: "/CommercialImage/Mobile Workshop Truck.png",
    desc: "A fully fabricated truck body designed and equipped as a mobile maintenance workshop, providing a safe, organized, and fully functional workspace for on-site inspection, repair, and technical servicing.",
    highlights: ["Integrated Workbench & Tool Racks", "Pneumatic Air Line System", "On-Board Power Generator"],
    specs: [
      { label: "Body Type", value: "Enclosed Utility Maintenance Body" },
      { label: "Interior Equipment", value: "Heavy Work Bench, Vice, Drawer Cabinets, Tool Holders" },
      { label: "Pneumatics", value: "Integrated Industrial Air Compressor & Reel Lines" },
      { label: "Power Supply", value: "Heavy-Duty Diesel Generator Set & Lighting" },
      { label: "Use Case", value: "Fleet Maintenance, Construction Plant Field Repair, Mining Support" },
    ],
  },

  /* ─── 13. MOBILE HOME TRAILER / CARAVAN (Page 21) ─── */
  {
    id: "caravan",
    title: "Mobile Home Trailer (Caravan)",
    category: "specialized",
    subtitle: "Site Office & Field Accommodation Units",
    image: "/CommercialImage/mobile home trailer.png",
    desc: "Fabricated mobile units used as site offices, staff accommodation, or mobile security stations. Insulated against harsh weather and fully towable across remote locations.",
    highlights: ["Thermal Insulated Sandwich Panels", "Towable Chassis Frame", "Fully Air-Conditioned Ready"],
    specs: [
      { label: "Structure", value: "Insulated Sandwich Panels on Structural Steel Base" },
      { label: "Mobility", value: "Towing Hitch, Jack Stands & Running Axles" },
      { label: "Interior Fit-Out", value: "Lighting, Power Sockets, Windows with Security Grilles" },
      { label: "Amenities", value: "Optional Partitioned Office, Kitchenette, Toilet Facilities" },
      { label: "Use Case", value: "Construction Site Offices, Worker Accommodation, Remote Camps" },
    ],
  },

  /* ─── 14. CAR RECOVERY & TOW TRUCK (Page 21) ─── */
  {
    id: "recovery-truck",
    title: "Car Recovery Truck (Slide Bed)",
    category: "specialized",
    subtitle: "Hydraulic Tilt-Slide Vehicle Recovery & Rescue",
    image: "/CommercialImage/Car Recovery Truck.png",
    desc: "Vehicle body designed for fast, damage-free towing and recovery of disabled vehicles. Features a hydraulic sliding deck, heavy-duty winch, and rear under-lift towing arm.",
    highlights: ["Hydraulic Tilt-Slide Platform", "Heavy Hydraulic Winch", "Low Approach Angle"],
    specs: [
      { label: "Body Type", value: "Hydraulic Rollback / Tilt-Slide Deck" },
      { label: "Winch System", value: "Industrial Hydraulic Winch with Wire Rope" },
      { label: "Wheel Lift", value: "Rear Hydraulic Under-Lift Tow Arm" },
      { label: "Deck Surface", value: "Punched / Checkered High-Traction Steel Plate" },
      { label: "Use Case", value: "Roadside Assistance, Traffic Police Rescue, Dealership Transport" },
    ],
  },

  /* ─── 15. BOOM TRUCK & CRANE BODY (Page 21) ─── */
  {
    id: "boom-truck",
    title: "Boom Truck / Block Crane Body",
    category: "specialized",
    subtitle: "Integrated Crane Subframe & Cargo Transport",
    image: "/CommercialImage/Boom Truck.png",
    desc: "Truck-mounted crane solution for lifting and material handling operations. Features a custom engineered crane subframe with hydraulic outriggers and heavy steel cargo deck.",
    highlights: ["Crane Subframe Reinforcement", "Front & Rear Outrigger Mounts", "Heavy Deck Tie-Downs"],
    specs: [
      { label: "Body Type", value: "Crane-Ready Cargo Platform" },
      { label: "Subframe", value: "Specially Reinforced Crane Mounting Chassis" },
      { label: "Outriggers", value: "Hydraulic Stabilizer Leg Sub-assemblies" },
      { label: "Deck Sides", value: "Removable or Drop-Down Steel Side Boards" },
      { label: "Use Case", value: "Concrete Block Handling, Steel Erection, Generator Transport" },
    ],
  },

  /* ─── 16. CARGO TRANSPORTER TRUCK (DROP SIDE) (Page 21) ─── */
  {
    id: "drop-side-truck",
    title: "Cargo Transporter Truck (Drop Side)",
    category: "specialized",
    subtitle: "Flexible 3-Way Loading General Cargo Body",
    image: "/CommercialImage/Cargo Transporter Truck (Drop Side).png",
    desc: "Drop-side cargo transporter designed for easy loading and unloading. Sides fold down or remove entirely for 3-way forklift access, ideal for general logistics and palletized freight.",
    highlights: ["Folding Drop Sides", "Fast Forklift Loading", "Reinforced Corner Posts"],
    specs: [
      { label: "Side Panels", value: "Fold-Down Steel Side & Tail Walls" },
      { label: "Deck Surface", value: "High-Grip Checkered Steel Flooring" },
      { label: "Lashing", value: "Perimeter Flush-Mounted Cargo Rings" },
      { label: "Headboard", value: "Heavy Cab-Protection Steel Headboard with Mesh" },
      { label: "Use Case", value: "Warehouse Freight, Construction Supplies, Building Materials" },
    ],
  },

  /* ─── 17. DIANNA TRUCK (FIXED SIDE) (Page 21) ─── */
  {
    id: "dianna-truck",
    title: "Dianna Truck (Fixed Side)",
    category: "specialized",
    subtitle: "Rigid High-Side Commercial Delivery Body",
    image: "/CommercialImage/Dianna Truck (Fixed Side).png",
    desc: "Fixed-side cargo truck body for secure goods transportation. Welded structural uprights provide exceptional strength for high-demand regional delivery operations.",
    highlights: ["Rigid Fixed Steel Walls", "High Cargo Security", "Heavy Rear Swing Gate"],
    specs: [
      { label: "Body Type", value: "Rigid Fixed-Side Box Body" },
      { label: "Wall Construction", value: "Corrugated Structural Steel Panels" },
      { label: "Tailgate", value: "Heavy-Duty Bi-Fold or Swing Tailgate" },
      { label: "Tarpaulin Hooks", value: "Perimeter Weather Protection Tie Points" },
      { label: "Use Case", value: "Municipal Hauling, General Retail Freight, Hardware Delivery" },
    ],
  },

  /* ─── 18. HYDRAULIC TAIL LIFTS (Page 21) ─── */
  {
    id: "tail-lifts",
    title: "Tail Lift Installation & Integration",
    category: "specialized",
    subtitle: "Certified Dautel / Anteo / Dhollandia Systems",
    image: "/CommercialImage/Dautel Tail Lifts.png",
    desc: "Professional installation and chassis integration of hydraulic tail lift systems. Ensures safe and efficient dockless loading and unloading with certified structural compliance.",
    highlights: ["1,500kg to 3,000kg Capacity", "Aluminium / Steel Platforms", "OEM Authorized Setup"],
    specs: [
      { label: "Supported Brands", value: "Dautel, Anteo, Dhollandia" },
      { label: "Platform Types", value: "Fold-Under, Standard Cantilever, Column Lift" },
      { label: "Hydraulics", value: "Dual Lift & Tilt Cylinders with Safety Valves" },
      { label: "Control System", value: "Dual Controls: Weatherproof Outer Box + Foot Controls" },
      { label: "Use Case", value: "Pallet Distribution, Food & Beverage, Logistics Delivery" },
    ],
  },
];

/* ─── 6 QUALITY PILLARS (From Brochure Page 23) ─── */
const qualityPillars = [
  {
    step: "01",
    title: "Material Selection",
    desc: "Structural steel grades chosen for load-bearing strength and long-term fatigue resistance under daily use.",
    icon: Layers,
  },
  {
    step: "02",
    title: "Precision Welding",
    desc: "All structural welds performed by certified fabricators, following consistent workshop procedures and strict penetration standards.",
    icon: Hammer,
  },
  {
    step: "03",
    title: "Surface Preparation",
    desc: "Sandblasting and priming before topcoat, so the finish protects the steel against aggressive corrosion — not just covers it.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Protective Coating",
    desc: "Industrial topcoat systems selected specifically for resistance to harsh GCC heat, desert humidity, and intense UV exposure.",
    icon: Shield,
  },
  {
    step: "05",
    title: "Chassis Fitment Check",
    desc: "Every body is rigorously checked against vehicle manufacturer chassis specifications before final mounting and clamping.",
    icon: Cog,
  },
  {
    step: "06",
    title: "Final Inspection",
    desc: "A thorough pre-delivery checklist covering structural integrity, hydraulic test cycles, road lighting, and finish quality.",
    icon: CheckCircle,
  },
];

export default function CommercialVehicleBodiesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = [
    { id: "all", label: "All Vehicles (18)" },
    { id: "trailers", label: "Trailers & Heavy Haulage" },
    { id: "tippers", label: "Tippers & Dumpers" },
    { id: "tankers", label: "Water & Sewage Tankers" },
    { id: "insulated", label: "Insulated & Reefer" },
    { id: "specialized", label: "Specialized & Municipal" },
  ];

  const filteredVehicles =
    activeCategory === "all"
      ? vehicles
      : vehicles.filter((v) => v.category === activeCategory);

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* ─── 1. HERO SECTION (Brand Theme from Website) ─── */}
      <header className="relative overflow-hidden mt-20 sm:mt-5 bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        {/* Background Overlay Patterns */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 rounded-full bg-white/15 backdrop-blur-md text-white px-6 mt-10 sm:mt-10 py-3 text-xs sm:text-sm font-semibold mb-8 border border-white/20 shadow-lg">
              <Truck size={18} className="text-orange-200" />
              <span>SINCE 1991 • QATAR'S PREMIER VEHICLE BODY BUILDING FACILITY</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-white mb-6">
              COMMERCIAL VEHICLE{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-200 to-white mt-2">
                BODY BUILDING & FABRICATION
              </span>
            </h1>

            {/* Subtitle from Brochure Page 15 */}
            <h2 className="text-sm sm:text-lg lg:text-xl font-semibold text-orange-200 mb-4 max-w-5xl mx-auto">
              BUILT TO WORK, NOT JUST TO LOOK THE PART
            </h2>

            {/* Description from Brochure Page 15 */}
            <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-4xl lg:max-w-5xl mx-auto mb-6 leading-relaxed font-medium">
              We transform bare truck and trailer chassis into dependable working vehicles built
              for real-world transport across Qatar and GCC. From heavy-duty flatbeds and tippers
              to tankers, recovery units, cranes, and specialized mobile workshops, every body is
              designed around the demanding job it needs to perform.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-5xl mx-auto mt-10">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 text-center"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                        <Icon className="text-orange-200" size={24} />
                      </div>
                      <div className="text-2xl sm:text-3xl font-bold text-white">
                        {stat.value}
                      </div>
                      <div className="text-xs sm:text-sm text-white/80 font-medium text-center">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Seamless scrolling brand ticker */}
        <ServiceSooller />
      </header>

      {/* ─── 2. BROCHURE OVERVIEW & CHIPS (From Brochure Page 15) ─── */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-orange-50/40 via-white to-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
              Part 02 • Commercial Vehicle Body Fabrication
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Built For Performance. <span className="text-orange-600">Ready For Work.</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Our fabrication covers logistics, construction, municipal, industrial, recovery, and
              specialized transport applications. Each build is engineered for structural strength,
              practical operation, safe load handling, and long-term durability.
            </p>
          </div>

          {/* Chips from Page 15: What we fabricate in this section */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-orange-100/80 shadow-sm max-w-6xl mx-auto mb-12">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center mb-5">
              What We Fabricate In This Section
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {fleetChips.map((chip, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-medium tracking-wide shadow-sm hover:bg-orange-600 hover:scale-105 transition-all duration-200 cursor-default"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Key Industry Advantages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="p-6 rounded-2xl bg-white border border-orange-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                <Truck size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">GCC Axle-Weight Balance</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Engineered to balance high payload capacity against tare weight so fleets move maximum cargo without exceeding axle limits.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-orange-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">Heavy Cross-Member Mounts</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Chassis subframes are securely welded, reinforced, and bolted to withstand extreme torque, vibrations, and high-frequency routes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-orange-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                <Sparkles size={24} />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">GCC Climate Protection</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Multi-stage sandblasting, epoxy primer, and 2K polyurethane topcoats formulated to resist coastal salt spray, humidity, and desert UV.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. VEHICLE CATALOG & TECHNICAL SPECIFICATIONS (Pages 16-22) ─── */}
      <section className="py-20 bg-white" id="vehicles">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
              Comprehensive Fleet Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Engineered Vehicle <span className="text-orange-600">Bodies & Trailers</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Explore our complete range of certified commercial builds with technical specifications and custom chassis configurations.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    activeCategory === c.id
                      ? "bg-orange-600 text-white shadow-md shadow-orange-500/25"
                      : "bg-white text-gray-700 border border-orange-100 hover:bg-orange-50/60"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-orange-100/80 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Image Showcase */}
                <div className="relative h-60 sm:h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-orange-50/40 p-4 flex items-center justify-center">
                  <img
                    src={vehicle.image}
                    alt={vehicle.title}
                    title={vehicle.title}
                    className="max-h-full max-w-full object-contain transform group-hover:scale-105 transition-all duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                  {/* Lightbox Trigger */}
                  <button
                    onClick={() => setLightboxImage(vehicle.image)}
                    className="absolute top-3 right-3 p-2 rounded-xl bg-black/50 backdrop-blur-md text-white hover:bg-orange-600 transition-colors shadow-md"
                    aria-label="Enlarge image"
                  >
                    <Maximize2 size={16} />
                  </button>

                  {/* Category Pill */}
                  <span className="absolute bottom-3 left-3 text-xs font-semibold px-3 py-1 rounded-full bg-orange-600 text-white uppercase tracking-wider shadow-md">
                    {vehicle.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-orange-600 transition-colors mb-1 leading-snug">
                      {vehicle.title}
                    </h3>

                    <p className="text-xs font-medium text-orange-600 mb-3">
                      {vehicle.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                      {vehicle.desc}
                    </p>

                    {/* Highlights Badges */}
                    <div className="space-y-1.5 mb-4">
                      {vehicle.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-medium text-gray-700">
                          <CheckCircle size={14} className="text-orange-500 flex-shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-orange-50 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 hover:text-orange-600 transition-colors"
                    >
                      <Sliders size={14} />
                      <span>Technical Specs</span>
                    </button>

                    <Link
                      to="/get-quote"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white text-xs font-semibold shadow-md shadow-orange-500/20 transition-all hover:scale-105"
                    >
                      <span>Inquire Now</span>
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. SPOTLIGHT: FLATBED TECHNICAL SPECIFICATIONS TABLE (Brochure Page 16) ─── */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-950 via-zinc-900 to-neutral-900 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs font-bold uppercase tracking-wider">
                  Engineering Spotlight
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  Flatbed Trailer <span className="text-orange-500">Technical Specifications</span>
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  Every flatbed chassis built at Al Suwaidi Technical Centre uses certified high-tensile steel I-beams, 4mm thick structural brackets, and heavy 32-ton bogie axles engineered to handle extreme industrial hauling demands.
                </p>

                <div className="pt-2">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10 max-w-sm">
                    <img
                      src="/Flatbed Trailer  product card.png"
                      alt="Flatbed Trailer Technical Blueprint"
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* Table from Page 16 */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-sm">
                  <div className="bg-orange-600/80 px-6 py-3.5 text-sm font-bold text-white tracking-wide flex items-center justify-between">
                    <span>Technical Parameter</span>
                    <span>Engineering Specification</span>
                  </div>
                  <div className="divide-y divide-white/10 text-xs sm:text-sm">
                    {[
                      { param: "Overall Length", spec: "12,500 mm" },
                      { param: "Overall Width", spec: "2,500 mm" },
                      { param: "Main Chassis Beam", spec: "400 × 200 × 66 kg/mtr 'I' Beam" },
                      { param: "Cross Members", spec: "4mm Thick MS Brackets" },
                      { param: "Floor Surface", spec: "3mm Checkered Steel Plates" },
                      { param: "Boogie Axle Assembly", spec: "32-Ton Heavy-Duty Capacity" },
                      { param: "King Pin", spec: "2-inch Heavy Forged Coupling Pin" },
                      { param: "Protective Painting", spec: "2-Coat Anti-Corrosive Epoxy System" },
                      { param: "Side Marker Lights", spec: "6 Nos. LED Markers Each Side" },
                      { param: "Tyre Carrier", spec: "01 No. Heavy Winch/Carrier Setup" },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        className={`flex justify-between items-center px-6 py-3 ${
                          idx % 2 === 0 ? "bg-white/[0.02]" : "bg-white/[0.06]"
                        }`}
                      >
                        <span className="font-semibold text-gray-200">{row.param}</span>
                        <span className="font-mono text-orange-400 font-bold">{row.spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. QUALITY, MATERIALS & STANDARDS (From Brochure Page 23) ─── */}
      <section className="py-20 bg-gradient-to-b from-white via-orange-50/30 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
              Brochure Page 23 • Certified Quality Assurance
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Quality, Materials & <span className="text-orange-600">Standards</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Quality in vehicle body fabrication isn't a single inspection at the end — it's a rigorous standard applied at every stage, from the steel we select to the final road check before delivery.
            </p>
          </div>

          {/* 6 Quality Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {qualityPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl sm:rounded-3xl p-6 sm:p-7 bg-white border border-orange-100/80 shadow-sm hover:shadow-xl hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-100/60 to-transparent rounded-bl-3xl pointer-events-none group-hover:from-orange-200/60 transition-all duration-300" />

                  <div>
                    {/* Step Badge & Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-110 transition-transform">
                        <Icon size={22} />
                      </div>
                      <span className="font-mono text-2xl font-black text-orange-200 group-hover:text-orange-500 transition-colors">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2.5">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 6. DIRECT QUOTE & INQUIRY BANNER ─── */}
      <section className="py-16 bg-gradient-to-br from-orange-600 via-orange-700 to-red-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-black/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            Ready to Build Your Fleet?
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-white">
            Custom Vehicle Body Solutions Tailored To Your Operation
          </h2>

          <p className="text-sm sm:text-base text-orange-100 max-w-2xl mx-auto leading-relaxed">
            Contact our engineering team in Doha, Qatar for custom chassis load calculations, fabrication blueprints, and rapid project turnaround.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-orange-600 font-bold text-sm sm:text-base shadow-xl hover:bg-orange-50 hover:scale-105 transition-all"
            >
              <Phone size={18} />
              <span>Request Custom Build Quote</span>
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-all"
            >
              <Mail size={18} />
              <span>Contact Engineering Team</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-white/20 flex flex-wrap justify-center items-center gap-6 text-xs sm:text-sm text-orange-100">
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-orange-200" />
              <span>Direct Hotline: <strong className="text-white">+974 51379369</strong> / +974 51711104</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-orange-200" />
              <span>Sales: <strong className="text-white">sales@alsuwaiditechnical.com</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-orange-200" />
              <span>Street 18, Gate 35, Industrial Area, Doha</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 7. TECHNICAL SPECIFICATIONS MODAL ─── */}
      <AnimatePresence>
        {selectedVehicle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedVehicle(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedVehicle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-100 text-orange-700 uppercase tracking-wider">
                  {selectedVehicle.category}
                </span>
                <span className="text-xs text-gray-400">ATC Engineering Specification</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                {selectedVehicle.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-6">
                {selectedVehicle.desc}
              </p>

              {/* Specs Table */}
              <div className="rounded-xl border border-gray-200 overflow-hidden mb-6">
                <div className="bg-orange-50 px-4 py-2.5 text-xs font-bold text-orange-800 uppercase tracking-wider">
                  Technical Specification Parameters
                </div>
                <div className="divide-y divide-gray-100 text-xs sm:text-sm">
                  {selectedVehicle.specs.map((s, idx) => (
                    <div
                      key={idx}
                      className={`flex justify-between items-center px-4 py-2.5 ${
                        idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                      }`}
                    >
                      <span className="font-medium text-gray-600">{s.label}</span>
                      <span className="font-semibold text-gray-900 text-right">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3">
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <Link
                  to="/get-quote"
                  className="px-5 py-2.5 rounded-xl bg-orange-600 text-white text-sm font-semibold shadow-md shadow-orange-500/20 hover:bg-orange-700 transition-colors"
                >
                  Inquire This Build
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── 8. IMAGE LIGHTBOX MODAL ─── */}
      <AnimatePresence>
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] w-full p-2 bg-white/10 rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center"
            >
              <img
                src={lightboxImage}
                alt="Enlarged Vehicle View"
                className="max-h-[80vh] max-w-full object-contain rounded-xl"
              />
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/70 text-white hover:bg-orange-600 transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

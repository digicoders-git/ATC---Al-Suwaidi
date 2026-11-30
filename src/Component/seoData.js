// SEO metadata mapping from public/SEO/saudi.pdf
export const defaultSEO = {
  title: "Al Suwaidi Technical Center | Engineering & Industrial Services Qatar",
  description:
    "Al Suwaidi Technical Center is a trusted engineering and industrial services company in Qatar, offering fabrication, structural engineering, precision machining, vehicle body building, pump systems and technical solutions.",
  keywords:
    "Al Suwaidi Technical Center, Technical Services Qatar, Engineering Company Qatar, Industrial Services Qatar, Fabrication Qatar, Structural Engineering Qatar, Precision Machining Qatar, Gear Manufacturing Qatar, Vehicle Body Building Qatar, Pump Systems Qatar, Mechanical Engineering Qatar, Industrial Solutions Doha, Technical Services Company in Qatar, Engineering Company in Doha, Industrial Fabrication Qatar, Precision Machining Qatar, Industrial Engineering Solutions Qatar, Structural Engineering Services Qatar",
};

export const seoData = {
  "/": defaultSEO,

  "/about": {
    title: "About Us | Al Suwaidi Technical Center Qatar",
    description:
      "Learn about Al Suwaidi Technical Center, a Qatar-based company providing engineering, fabrication, machining and industrial technical services.",
    keywords:
      "About Us Qatar, Engineering Company, Industrial Services, Technical Expertise, Fabrication.",
  },

  "/services": {
    title: "Engineering & Industrial Services in Qatar | Al Suwaidi",
    description:
      "Explore Al Suwaidi Technical Center's engineering and industrial services in Qatar, including steel fabrication, engine repair, gear milling, hydraulic and marine services.",
    keywords:
      "Industrial Services Qatar, Engineering, Fabrication, Repair, Maintenance",
  },

  "/services/steel-fabrication": {
    title: "Steel Fabrication Services in Qatar | Al Suwaidi",
    description:
      "Al Suwaidi Technical Center provides professional steel fabrication services in Qatar, delivering quality metal structures and customized industrial fabrication solutions.",
    keywords:
      "Steel Fabrication Qatar, Metal Works, Structural Steel, Welding Services",
  },

  "/services/vehicle-bodies": {
    title: "Vehicle Body Building in Qatar | Al Suwaidi",
    description:
      "Al Suwaidi Technical Center offers professional vehicle body building and fabrication services in Qatar, providing customized solutions for commercial and industrial vehicles.",
    keywords:
      "Vehicle Bodies Qatar, Truck Body Building, Vehicle Fabrication, Custom Vehicle Bodies",
  },

  "/services/engine-repair": {
    title: "Engine Repair Services in Qatar | Al Suwaidi",
    description:
      "Al Suwaidi Technical Center provides professional engine repair and maintenance services in Qatar, ensuring reliable solutions for industrial and mechanical engines.",
    keywords:
      "Engine Repair Qatar, Engine Maintenance, Mechanical Engine Services",
  },

  "/services/gears-milling": {
    title: "Gear Milling Services in Qatar | Al Suwaidi",
    description:
      "Al Suwaidi Technical Center offers professional gear milling services in Qatar, providing precision gear cutting, machining and custom gear manufacturing solutions.",
    keywords:
      "Gear Milling Qatar, Gear Cutting, Gear Manufacturing, Precision Machining",
  },

  "/services/bearings": {
    title: "Bearing Services in Qatar | Al Suwaidi Technical Center",
    description:
      "Al Suwaidi Technical Center provides quality bearing solutions and technical services in Qatar, supporting industrial machinery and mechanical equipment.",
    keywords:
      "Bearings Qatar, Industrial Bearings, Bearing Solutions, Bearing Services",
  },

  "/services/wheels-repair": {
    title: "Wheel Repair Services in Qatar | Al Suwaidi",
    description:
      "Al Suwaidi Technical Center offers professional wheel repair services in Qatar, providing reliable wheel maintenance, restoration and repair solutions.",
    keywords:
      "Wheel Repair Qatar, Wheel Restoration, Wheel Maintenance, Wheel Services",
  },

  "/services/cabinets": {
    title: "Industrial Cabinets in Qatar | Al Suwaidi",
    description:
      "Al Suwaidi Technical Center provides industrial cabinet fabrication and customized cabinet solutions in Qatar for commercial and industrial applications.",
    keywords:
      "Industrial Cabinets Qatar, Metal Cabinets, Cabinet Fabrication, Custom Cabinets",
  },

  "/services/marine-services": {
    title: "Marine Services in Qatar | Al Suwaidi Technical Center",
    description:
      "Al Suwaidi Technical Center offers professional marine services in Qatar, providing reliable marine engineering, maintenance, repair and technical solutions.",
    keywords:
      "Marine Services Qatar, Marine Repair, Marine Engineering, Boat Maintenance",
  },

  "/services/hydraulic-services": {
    title: "Hydraulic Services in Qatar | Al Suwaidi Technical Center",
    description:
      "Al Suwaidi Technical Center provides professional hydraulic services in Qatar, including hydraulic system repair, maintenance and technical solutions for industrial equipment.",
    keywords:
      "Hydraulic Services Qatar, Hydraulic Repair, Hydraulic Systems, Maintenance",
  },

  "/services/laser-cutting": {
    title: "Advanced Laser Cutting Technology & Services in Qatar | Al Suwaidi",
    description:
      "Professional CNC laser cutting services in Qatar by Al Suwaidi Technical Center. High precision cutting for stainless steel, carbon steel, aluminium, brass, architectural screens, gates, and industrial parts.",
    keywords:
      "Laser Cutting Qatar, Advanced Laser Cutting Technology Doha, CNC Metal Cutting Qatar, Sheet Metal Laser Cutting, Architectural Laser Screens, Pipe Laser Cutting, Al Suwaidi Technical Center",
  },

  "/project": {
    title: "Our Projects in Qatar | Al Suwaidi Technical Center",
    description:
      "Explore Al Suwaidi Technical Center's completed projects in Qatar, showcasing engineering expertise, industrial solutions, fabrication and technical services.",
    keywords:
      "Engineering Projects Qatar, Industrial Projects, Fabrication Projects",
  },

  "/gallery": {
    title: "Our Gallery | Industrial & Engineering Work in Qatar",
    description:
      "Explore the Al Suwaidi Technical Center gallery featuring industrial projects, steel fabrication, engineering work, machinery and technical services in Qatar.",
    keywords:
      "Industrial Gallery Qatar, Engineering Work, Fabrication Photos",
  },

  "/our-story": {
    title: "Our Story | Al Suwaidi Technical Center Qatar",
    description:
      "Discover the story of Al Suwaidi Technical Center, our journey, engineering expertise and commitment to delivering quality industrial and technical services in Qatar.",
    keywords:
      "Al Suwaidi Qatar, Our Story, Engineering Company, Industrial Services",
  },

  "/blog": {
    title: "Engineering & Industrial Blog in Qatar | Al Suwaidi",
    description:
      "Read the latest updates, industry insights, engineering tips and technical articles from Al Suwaidi Technical Center, covering fabrication, machinery and industrial services in Qatar.",
    keywords:
      "Engineering Blog Qatar, Industrial News, Technical Tips, Fabrication",
  },

  "/contact": {
    title: "Contact Al Suwaidi Technical Center | Qatar",
    description:
      "Contact Al Suwaidi Technical Center in Qatar for professional engineering, steel fabrication, mechanical repair and industrial services. Get in touch with our team today.",
    keywords:
      "Contact Al Suwaidi, Engineering Qatar, Industrial Services, Technical Support",
  },

  "/careers": {
    title: "Careers in Qatar | Join Al Suwaidi Technical Center",
    description:
      "Explore career opportunities at Al Suwaidi Technical Center in Qatar. Join our team and grow your career in engineering, fabrication and industrial services.",
    keywords:
      "Careers Qatar, Engineering Jobs, Technical Jobs, Industrial Jobs",
  },

  "/get-quote": {
    title: "Get a Quote | Al Suwaidi Technical Center Qatar",
    description:
      "Request a custom quote for industrial fabrication, vehicle bodies, machine shop, hydraulic or marine engineering services in Qatar.",
    keywords:
      "Get Quote Qatar, Engineering Quote Doha, Industrial Fabrication Quote Al Suwaidi",
  },
};

// Aliases for common alternative URLs
seoData["/projects"] = seoData["/project"];
seoData["/career"] = seoData["/careers"];
seoData["/quote"] = seoData["/get-quote"];
seoData["/quotes"] = seoData["/get-quote"];
seoData["/get-qouto"] = seoData["/get-quote"];


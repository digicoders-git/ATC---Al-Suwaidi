import { FaStar } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

export default function Testimonials() {
  const reviews = [
    {
      name: "DEBAJ",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-debaj.jpg",
      comment:
        "Partnered with us for fabrication and heavy engineering works as listed in the company brochure — scope included structural steel and machining support. ",
    },
    {
      name: "Black Cat Engineering",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-blackcat.jpg",
      comment:
        "Worked on engineering and fabrication tasks, leveraging our welding, die-making and machining capabilities. ",
    },
    {
      name: "Eversendai",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-eversendai.jpg",
      comment:
        "Engaged on industrial fabrication projects — the brochure highlights heavy fabrication and structural works performed for similar clients.",
    },
    {
      name: "Gulf Lights",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-gulflights.jpg",
      comment:
        "Provided fabrication and assembly support for lighting/infrastructure components as part of our fabrication services. ",
    },
    {
      name: "Sino Hydro",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-sinohydro.jpg",
      comment:
        "Participated in large-scale industrial projects requiring strict QA and coordination — aligned with services listed (fabrication, machining). ",
    },
    {
      name: "Qalex",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-qalex.jpg",
      comment:
        "Client engagement covered steel fabrication and related machining works as described in the brochure's services section.",
    },
    {
      name: "Wood Group",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-woodgroup.jpg",
      comment:
        "Supplied fabricated components and machining services per technical drawings and specifications. ",
    },
    {
      name: "Keppel Seghers",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-keppel.jpg",
      comment:
        "Worked on projects demanding strict safety and quality adherence; services used included welding, sandblasting & painting. ",
    },
         { name: "AUTO XPERT",
      company: "Doha, Qatar",
      rating: 5,
      img: "/client-eversendai.jpg",
      comment:
        "Engaged on industrial fabrication projects — the brochure highlights heavy fabrication and structural works performed for similar clients",
    },
    
  ];

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-white to-gray-50 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <ScrollReveal direction="left" className="text-center mb-8 md:mb-9">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Clientele &{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Brochure Highlights
            </span>
          </h2>
          <p className="mt-3 text-base md:text-lg text-gray-600 max-w-3xl mx-auto font-normal">
            Trusted by leading engineering and industrial organizations across Qatar.
          </p>
        </ScrollReveal>

        {/* Grid layout (NO SCROLL) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {reviews.map((item, index) => (
            <ScrollReveal
              key={index}
              index={index}
              delay={(index % 3) * 0.03}
              as="article"
              className="group relative bg-white border border-gray-200/80 hover:border-orange-300 rounded-[5px] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Accent Line on Hover */}
              <span className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div>
                {/* Client info */}
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="relative w-11 h-11 rounded-none bg-gradient-to-br from-orange-500 to-red-500 text-white font-semibold text-base flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                    <span className="pointer-events-none">{item.name.charAt(0)}</span>
                    <img
                      src={item.img}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="absolute inset-0 z-10 w-full h-full object-cover bg-white"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base md:text-[17px] font-semibold text-gray-900 group-hover:text-orange-600 transition-colors truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-500 font-normal">{item.company}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 text-amber-400 text-sm mb-3">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>

              {/* Comment */}
              <p className="text-gray-600 text-sm leading-relaxed font-normal flex-1">
                “{item.comment.trim()}”
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

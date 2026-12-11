import { Globe, Mail, Phone, Building2, Sparkles, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

export default function GroupCompanies() {
  const companies = [
    {
      name: "Al Suwaidi Paper Factory",
      website: "https://www.alsuwaidipaper.com",
      phone: "4418 0179",
    },
    {
      name: "Al Noor Manufacturing Industries Paper Company",
      email: "corepipe@alsuwaidipaper.com",
      phone: "4418 0197",
    },
    {
      name: "Artisian District Food Factory",
      website: "https://www.artisiandistrict.qa",
      phone: "4469 4369",
    },
    {
      name: "Italian Bakery",
      email: "info@italianbakery.qa",
      phone: "4469 4369",
    },
    {
      name: "Classic Transport",
      email: "hussain.ali@alsuwaidipaper.com",
      phone: "5025 0207",
    },
    {
      name: "Classic Logistic",
      email: "classic.logistics2k18@gmail.com",
      phone: "5025 0207",
    },
    {
      name: "Al Suwaidi Tire Re-Trading",
      email: "al.suwaidi.tire@gmail.com",
      phone: "4460 3035",
    },
  ];

  return (
    <section
      className="py-10 md:py-12 bg-white relative overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-12 left-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-12 right-10 w-80 h-80 bg-red-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center mb-8 md:mb-10"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 shadow-sm">
            <Sparkles className="text-orange-600" size={14} />
            <span className="text-orange-700 font-semibold text-xs uppercase tracking-wider">
              Corporate Network
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-3 leading-tight tracking-tight">
            <span className="text-gray-900">Our </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              Group of Companies
            </span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            A diversified business group operating across manufacturing,
            logistics, food production, and industrial services in Qatar.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {companies.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={bidirectionalViewport}
              transition={{ delay: (index % 3) * 0.03, duration: 0.55, ease: SCROLL_EASE }}
              style={{ willChange: "transform, opacity" }}
              className={`group relative ${
                index === companies.length - 1 && companies.length % 3 === 1
                  ? "sm:col-span-2 lg:col-span-1 lg:col-start-2"
                  : ""
              }`}
            >
              <div className="relative bg-white rounded-[5px] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] hover:-translate-y-1.5 transition-all duration-300 border border-gray-200/80 hover:border-orange-300 h-full flex flex-col justify-between overflow-hidden">
                {/* Accent bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-red-500" />

                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <Building2 className="text-white" size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors leading-snug mb-2">
                      {company.name}
                    </h3>
                    <div className="w-10 h-0.5 bg-gradient-to-r from-orange-500 to-red-500" />
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-2.5">
                  {company.website && (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2.5 rounded-none bg-orange-50/70 hover:bg-orange-100/80 transition-all duration-200 border border-orange-200/70 hover:border-orange-300 group/link"
                    >
                      <div className="w-7 h-7 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                        <Globe size={14} className="text-white" />
                      </div>
                      <span className="text-gray-700 group-hover/link:text-gray-900 transition-colors flex-1 text-sm font-normal">
                        Visit Website
                      </span>
                      <ArrowUpRight size={15} className="text-gray-500 group-hover/link:text-orange-600 transition-colors" />
                    </a>
                  )}

                  {company.email && (
                    <a
                      href={`mailto:${company.email}`}
                      className="flex items-center gap-3 p-2.5 rounded-none bg-orange-50/70 hover:bg-orange-100/80 transition-all duration-200 border border-orange-200/70 hover:border-orange-300 group/link"
                    >
                      <div className="w-7 h-7 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                        <Mail size={14} className="text-white" />
                      </div>
                      <span className="text-gray-700 group-hover/link:text-gray-900 transition-colors flex-1 text-sm break-all font-normal">
                        {company.email}
                      </span>
                    </a>
                  )}

                  <a
                    href={`tel:${company.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 p-2.5 rounded-none bg-orange-50/70 hover:bg-orange-100/80 transition-all duration-200 border border-orange-200/70 hover:border-orange-300 group/link"
                  >
                    <div className="w-7 h-7 rounded-none bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                      <Phone size={14} className="text-white" />
                    </div>
                    <span className="text-gray-700 group-hover/link:text-gray-900 transition-colors flex-1 text-sm font-normal">
                      {company.phone}
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
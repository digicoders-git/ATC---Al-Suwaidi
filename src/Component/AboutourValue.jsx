import { motion } from "framer-motion";
import { FaShieldAlt, FaHandshake, FaAward, FaUsers, FaHeart, FaStar } from "react-icons/fa";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

export default function WhoWeAre() {
  const values = [
    {
      icon: FaShieldAlt,
      title: "Integrity",
      text: "Honest communication and responsible execution",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: FaHandshake,
      title: "Reliability",
      text: "Delivering what we commit, every time",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: FaAward,
      title: "Quality",
      text: "Consistent standards across all works",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: FaUsers,
      title: "Safety",
      text: "Protecting people, assets, and environments",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: FaHeart,
      title: "Commitment",
      text: "Long-term partnerships over short-term gains",
      color: "from-red-500 to-orange-500",
    },
  ];

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center mb-8 md:mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-4 py-1.5 rounded-none mb-4">
            <FaStar className="text-orange-600 text-xs" />
            <span className="text-orange-700 font-semibold text-xs uppercase tracking-wider">
              Our Foundation
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">
            <span className="text-gray-900">Who We Are &amp; </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              Our Values
            </span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            Engineering excellence built on strong foundations and unwavering principles
          </p>
        </motion.div>

        {/* Main Content Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="relative group mb-10 md:mb-12"
        >
          <div className="relative bg-white rounded-[5px] shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-orange-500 to-red-500" />

            <div className="p-6 md:p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md shrink-0">
                  <FaUsers className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Who We Are</h3>
                  <div className="h-0.5 w-14 bg-gradient-to-r from-orange-500 to-red-500 mt-1.5" />
                </div>
              </div>

              <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base font-normal">
                <p>
                  Al Suwaidi Technical Center is an engineering-driven organization
                  focused on solving practical challenges through sound technical
                  judgment and hands-on expertise. We believe that strong engineering
                  solutions are built on careful planning, skilled execution, and
                  accountability at every stage.
                </p>

                <p>
                  Rather than focusing on volume, we focus on quality, reliability,
                  and long-term value. This approach has helped us earn the trust of
                  clients who rely on us for critical engineering and technical
                  works.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 tracking-tight">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Core Values</span>
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto font-normal">
              These values have remained constant since our establishment in 1991
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.75, delay: (index % 3) * 0.06, ease: SCROLL_EASE }}
                className="group relative"
              >
                <div className="relative bg-white rounded-[5px] overflow-hidden p-5 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] hover:-translate-y-1.5 transition-all duration-300 border border-gray-200/80 hover:border-orange-300 text-center h-full flex flex-col justify-between">
                  <span className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div>
                    <div
                      className={`w-12 h-12 mx-auto mb-4 rounded-none bg-gradient-to-br ${value.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}
                    >
                      <value.icon className="text-white text-xl" />
                    </div>

                    <h4 className="text-base font-semibold text-gray-900 mb-2">
                      {value.title}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-normal">
                      {value.text}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-1.5">
                    <div className={`h-0.5 w-10 bg-gradient-to-r ${value.color}`} />
                    <div className={`h-0.5 w-4 bg-gradient-to-r ${value.color} opacity-50`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="mt-8 md:mt-10 text-center"
        >
          <div className="bg-orange-50/70 rounded-[5px] p-6 border border-orange-200/80 shadow-sm">
            <p className="text-gray-700 text-sm md:text-base font-medium max-w-3xl mx-auto">
              &quot;Our commitment to these values ensures that every project we undertake reflects our dedication to excellence, integrity, and long-term partnership with our clients.&quot;
            </p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <div className="h-0.5 w-12 bg-gradient-to-r from-orange-500 to-red-500" />
              <FaStar className="text-orange-500 text-xs" />
              <div className="h-0.5 w-12 bg-gradient-to-r from-orange-500 to-red-500" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

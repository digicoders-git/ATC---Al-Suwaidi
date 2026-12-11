import { FaBullseye, FaFlagCheckered } from "react-icons/fa";
import { motion } from "framer-motion";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

export default function VisionMission() {
  return (
    <section
      className="relative py-10 md:py-12 bg-gradient-to-b from-gray-50 to-white text-black overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          viewport={bidirectionalViewport}
          className="text-center mb-8 md:mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
              Vision &amp; Mission
            </span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg mt-3 max-w-2xl mx-auto font-normal">
            Building Excellence Through Quality, Innovation &amp; Reliability
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            viewport={bidirectionalViewport}
            className="relative group h-full"
          >
            <div className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] hover:-translate-y-1.5 border border-gray-200/80 hover:border-orange-300 transition-all duration-300 h-full flex flex-col">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-600" />
              <div className="flex items-center justify-center w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-600 shadow-md mb-5">
                <FaBullseye className="text-xl text-white" />
              </div>

              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
                Our Vision
              </h3>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed flex-grow font-normal">
                To be Qatar&apos;s most trusted and innovative industrial engineering
                and fabrication partner — delivering world-class solutions with
                a commitment to quality, reliability, and safety. We strive to
                lead technological advancement and support Qatar&apos;s national
                industrial development.
              </p>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 55 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: SCROLL_EASE, delay: 0.08 }}
            viewport={bidirectionalViewport}
            className="relative group h-full"
          >
            <div className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] hover:-translate-y-1.5 border border-gray-200/80 hover:border-orange-300 transition-all duration-300 h-full flex flex-col">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-600" />
              <div className="flex items-center justify-center w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-600 shadow-md mb-5">
                <FaFlagCheckered className="text-xl text-white" />
              </div>

              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
                Our Mission
              </h3>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed flex-grow font-normal">
                To provide exceptional engineering, fabrication, and technical
                services using advanced technology, skilled teams, and strict
                quality assurance. We aim to deliver durable, efficient, and
                cost-effective solutions while ensuring customer satisfaction,
                safety excellence, and sustainable growth.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

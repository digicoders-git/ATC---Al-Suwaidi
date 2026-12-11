import React from "react";
import { motion } from "framer-motion";
import { FaHandshake, FaUsers, FaQuoteLeft, FaCheckCircle, FaStar } from "react-icons/fa";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

export default function CustomerCommitment() {
  const commitments = [
    "Clear communication throughout the project",
    "Timely and well-planned execution", 
    "Attention to detail and quality control",
    "Ongoing support and long-term cooperation"
  ];

  const peopleValues = [
    "Employee retention and development",
    "Safe and respectful work environments",
    "Knowledge sharing and skill enhancement", 
    "Teamwork across all levels"
  ];

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-8 md:space-y-10">
        {/* Customer Commitment Section */}
        <motion.div
          initial={{ opacity: 0, x: -55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
        >
          <div className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 lg:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md shrink-0">
                <FaHandshake className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Customer Commitment</h2>
                <div className="h-0.5 w-16 bg-gradient-to-r from-orange-500 to-red-500 mt-1.5" />
              </div>
            </div>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 font-normal">
              Customer satisfaction is central to everything we do. We work closely with our clients to understand their operational needs and deliver solutions that are practical, efficient, and dependable.
            </p>

            <div className="mb-6">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Our commitment includes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {commitments.map((commitment, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <FaCheckCircle className="text-orange-500 mt-1 flex-shrink-0 text-sm" />
                    <span className="text-gray-700 text-sm md:text-base font-normal">{commitment}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-orange-50/70 rounded-[5px] p-5 border border-orange-200/80">
              <p className="text-gray-700 text-sm md:text-base font-medium italic text-center">
                "We measure our success not only by project completion, but by lasting client relationships."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Managing Director Message */}
        <motion.div
          initial={{ opacity: 0, x: 55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
        >
          <div className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 lg:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-200/80">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-4 py-1.5 rounded-none mb-4">
                <FaQuoteLeft className="text-orange-600 text-xs" />
                <span className="text-orange-700 font-semibold text-xs uppercase tracking-wider">
                  Leadership Message
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">
                Message from the <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Managing Director</span>
              </h2>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md">
                  <FaUsers className="text-white text-xl" />
                </div>
              </div>

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Rashid Abdullah Al Suwaidi</h3>
                <p className="text-sm font-semibold text-orange-600">Managing Director</p>
                <p className="text-xs text-gray-500 mt-0.5">Al Suwaidi Technical Center</p>
              </div>

              <blockquote className="text-gray-700 text-sm md:text-base leading-relaxed space-y-3 italic font-normal bg-orange-50/40 border-l-4 border-orange-500 p-5 md:p-6">
                <p>
                  "Since the establishment of Al Suwaidi Technical Center in 1991, our journey has been guided by a clear commitment to quality workmanship, reliability, and responsible engineering practices."
                </p>
                <p>
                  "What began as a small technical workshop has grown steadily into a trusted industrial engineering and technical services organization. This growth has been achieved through consistent performance, disciplined execution, and the trust of our clients built over many years."
                </p>
                <p>
                  "Our focus has always been on delivering practical and dependable engineering solutions that perform effectively in real operating conditions. We place strong emphasis on maintaining high standards, investing in our people, and continuously improving our processes to meet evolving industry requirements."
                </p>
                <p>
                  "As we look toward the future, we remain committed to engineering excellence, continuous improvement, and long-term partnerships, ensuring that Al Suwaidi Technical Center continues to be a reliable partner for our clients."
                </p>
              </blockquote>

              <div className="mt-6 flex items-center justify-center gap-2">
                <div className="h-0.5 w-12 bg-gradient-to-r from-orange-500 to-red-500" />
                <FaStar className="text-orange-500 text-xs" />
                <div className="h-0.5 w-12 bg-gradient-to-r from-orange-500 to-red-500" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Our People Section */}
        <motion.div
          initial={{ opacity: 0, x: -55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
        >
          <div className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 lg:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md shrink-0">
                <FaUsers className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Our People</h2>
                <div className="h-0.5 w-16 bg-gradient-to-r from-orange-500 to-red-500 mt-1.5" />
              </div>
            </div>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 font-normal">
              Our people are our strongest asset. The experience, skill, and dedication of our team directly reflect the quality of work we deliver.
            </p>

            <div className="mb-6">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">We place strong emphasis on:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {peopleValues.map((value, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <FaCheckCircle className="text-orange-500 mt-1 flex-shrink-0 text-sm" />
                    <span className="text-gray-700 text-sm md:text-base font-normal">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-orange-50/70 rounded-[5px] p-5 border border-orange-200/80">
              <p className="text-gray-700 text-sm md:text-base font-medium italic text-center">
                "By investing in our people, we ensure continuity, consistency, and technical excellence."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
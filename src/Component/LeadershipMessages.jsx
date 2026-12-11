import React from "react";
import { motion } from "framer-motion";
import { FaQuoteLeft, FaUser, FaBriefcase, FaRocket, FaCheckCircle, FaStar, FaAward } from "react-icons/fa";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

export default function LeadershipMessages() {
  const messages = [
    {
      name: "K. P. Karthik",
      title: "Manager",
      icon: FaBriefcase,
      message: "Our strength lies in disciplined execution and attention to detail. Every project we handle is approached with a clear understanding of technical requirements, safety, and quality expectations. At Al Suwaidi Technical Center, we continuously work to improve our processes, develop our team, and deliver reliable engineering solutions that our clients can depend on.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "K. C. Prashannah",
      title: "BUISNESS DEVELOPMENT EXECUTIVE",
      icon: FaUser,
      message: "Client relationships are built on trust, communication, and consistent delivery. My focus is on understanding client needs clearly and ensuring that our solutions align with their operational goals. We aim to create long-term partnerships by being responsive, transparent, and dependable at every stage of engagement.",
      color: "from-green-500 to-emerald-500",
    }
  ];

  const futureGoals = [
    "Continuous improvement of engineering practices",
    "Investment in skilled manpower and systems",
    "Sustainable growth through long-term partnerships"
  ];

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center mb-8 md:mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-4 py-1.5 rounded-none mb-4">
            <FaQuoteLeft className="text-orange-600 text-xs" />
            <span className="text-orange-700 font-semibold text-xs uppercase tracking-wider">
              Leadership Insights
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">
            <span className="text-gray-900">Messages from Our </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              Leadership Team
            </span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            Insights and perspectives from our experienced leaders on our mission and future direction
          </p>
        </motion.div>

        {/* Leadership Messages */}
        <div className="space-y-6 md:space-y-8 mb-10 md:mb-12">
          {messages.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -55 : 55 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={bidirectionalViewport}
              transition={{ duration: 0.75, delay: index * 0.08, ease: SCROLL_EASE }}
              className="group relative"
            >
              <div className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] hover:-translate-y-1 transition-all duration-300 border border-gray-200/80 hover:border-orange-300">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${leader.color}`} />
                <div className="flex flex-col lg:flex-row gap-6 items-start">
                  <div className="flex-shrink-0 text-center lg:text-left lg:w-64">
                    <div
                      className={`w-14 h-14 mx-auto lg:mx-0 mb-3 rounded-none bg-gradient-to-br ${leader.color} flex items-center justify-center shadow-md`}
                    >
                      <leader.icon className="text-white text-xl" />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-1">{leader.name}</h3>
                    <p className={`text-xs sm:text-sm font-semibold bg-gradient-to-r ${leader.color} bg-clip-text text-transparent mb-3`}>
                      {leader.title}
                    </p>

                    <div className={`h-0.5 w-12 mx-auto lg:mx-0 bg-gradient-to-r ${leader.color}`} />
                  </div>

                  <div className="flex-1">
                    <div className="relative bg-gray-50/70 p-5 border-l-2 border-orange-500">
                      <FaQuoteLeft className="text-xl text-orange-300 mb-2" />
                      <blockquote className="text-gray-700 text-sm md:text-base leading-relaxed italic font-normal">
                        &quot;{leader.message}&quot;
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Looking Ahead Section */}
        <motion.div
          initial={{ opacity: 0, x: -55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="mb-10"
        >
          <div className="relative bg-orange-50/50 rounded-[5px] p-6 md:p-8 lg:p-10 border border-orange-200/80 shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-white border border-orange-200 px-4 py-1.5 rounded-none mb-4">
                <FaRocket className="text-orange-600 text-xs" />
                <span className="text-orange-700 font-semibold text-xs uppercase tracking-wider">
                  Future Vision
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 tracking-tight">
                Looking <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Ahead</span>
              </h3>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl mx-auto font-normal">
                As industries evolve and project demands become more complex, Al Suwaidi Technical Center remains committed to strengthening its capabilities while staying true to its core values.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {futureGoals.map((goal, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[5px] p-5 shadow-[0_6px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 text-center border border-gray-200/80"
                >
                  <div className="w-11 h-11 mx-auto mb-3 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md">
                    <FaCheckCircle className="text-white text-lg" />
                  </div>

                  <p className="text-gray-800 text-sm md:text-base font-medium leading-relaxed">{goal}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-700 text-sm md:text-base font-medium mb-4 max-w-3xl mx-auto">
                With a strong foundation built since 1991, we continue our journey with confidence, responsibility, and purpose.
              </p>

              <div className="flex items-center justify-center gap-2">
                <div className="h-0.5 w-12 bg-gradient-to-r from-orange-500 to-red-500" />
                <FaStar className="text-orange-500 text-xs" />
                <div className="h-0.5 w-12 bg-gradient-to-r from-orange-500 to-red-500" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Company Footer */}
        <motion.div
          initial={{ opacity: 0, x: 55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center"
        >
          <div className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-200/80">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md">
                <FaAward className="text-white text-xl" />
              </div>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                AL SUWAIDI TECHNICAL CENTER
              </span>
            </h3>

            <p className="text-base md:text-lg text-gray-600 mb-5 font-normal">
              Industrial Engineering &amp; Technical Works
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm md:text-base font-semibold text-gray-800">
              <span className="flex items-center gap-2">
                <FaAward className="text-orange-500" />
                Experience
              </span>

              <span className="hidden sm:block text-gray-400">•</span>

              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-orange-500" />
                Precision
              </span>

              <span className="hidden sm:block text-gray-400">•</span>

              <span className="flex items-center gap-2">
                <FaStar className="text-orange-500" />
                Reliability
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

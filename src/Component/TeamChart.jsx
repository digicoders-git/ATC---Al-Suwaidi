import React from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaUsers,
  FaCrown,
  FaBriefcase,
  FaCalculator,
  FaCogs,
  FaHardHat,
} from "react-icons/fa";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

export default function TeamChart() {
  const leadership = [
    {
      name: "Rashid Abdullah Al Suwaidi",
      title: "Managing Director",
      icon: FaCrown,
      tier: "Executive Head",
      variant: "dark",
    },
    {
      name: "K.P. Karthik",
      title: "Manager",
      icon: FaBriefcase,
      tier: "Management",
      variant: "brand",
    },
    {
      name: "K.C. Prashannah",
      title: "Business Development Executive",
      icon: FaUser,
      tier: "Business Development",
      variant: "light",
    },
  ];

  const departments = [
    {
      title: "Accountants",
      icon: FaCalculator,
      color: "from-blue-500 to-cyan-500",
      borderColor: "border-t-blue-500",
      lineColor: "border-blue-300",
      tickColor: "bg-blue-400",
      members: [
        "Shanker Kasinadhan",
        "Ahmad Elhaj",
        "Nanikaji Kshetri",
        "Cherry D",
      ],
    },
    {
      title: "Engineers",
      icon: FaCogs,
      color: "from-emerald-500 to-green-600",
      borderColor: "border-t-emerald-500",
      lineColor: "border-emerald-300",
      tickColor: "bg-emerald-400",
      members: ["S. Dharmalingam", "M. Anbazhagan", "N. Deva Srinivasan"],
    },
    {
      title: "Foremen",
      icon: FaHardHat,
      color: "from-orange-500 to-red-500",
      borderColor: "border-t-orange-500",
      lineColor: "border-orange-300",
      tickColor: "bg-orange-400",
      members: [
        "M. Yousuf",
        "Manu Mehu",
        "K. Balasupprmaniyan",
        "M. Siva Kumar",
      ],
    },
  ];

  return (
    <section
      className="py-12 md:py-14 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden"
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
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-4 py-1.5 rounded-none mb-3">
            <FaUsers className="text-orange-600 text-xs" />
            <span className="text-orange-700 font-semibold text-xs uppercase tracking-wider">
              Our Team
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-2.5 tracking-tight">
            <span className="text-gray-900">Meet Our </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              Leadership Team
            </span>
          </h2>

          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Experienced leadership and specialized departments connected in a unified reporting structure
          </p>
        </motion.div>

        {/* Unified Leadership & Department Chart Board */}
        <div className="bg-white border border-gray-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-5 sm:p-8 md:p-10">
          {/* Leadership Vertical Chain */}
          <div className="flex flex-col items-center">
            {leadership.map((leader, index) => {
              const Icon = leader.icon;
              const isDark = leader.variant === "dark";
              const isBrand = leader.variant === "brand";

              return (
                <div key={index} className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={bidirectionalViewport}
                    transition={{ delay: index * 0.04, duration: 0.55, ease: SCROLL_EASE }}
                    style={{ willChange: "transform, opacity" }}
                    className={`relative rounded-[5px] px-6 py-4 min-w-[260px] sm:min-w-[320px] text-center transition-[border-color,box-shadow] duration-300 ${
                      isDark
                        ? "bg-gradient-to-r from-slate-900 to-slate-800 text-white border-t-4 border-orange-500 shadow-[0_8px_24px_rgba(15,23,42,0.2)]"
                        : isBrand
                          ? "bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-[0_8px_24px_rgba(234,88,12,0.25)]"
                          : "bg-orange-50/70 text-gray-900 border border-orange-200 border-t-4 border-t-orange-500 shadow-[0_6px_20px_rgba(234,88,12,0.1)]"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-none flex items-center justify-center shrink-0 ${
                          isDark || isBrand
                            ? "bg-white/15 text-white"
                            : "bg-gradient-to-br from-orange-500 to-red-500 text-white"
                        }`}
                      >
                        <Icon className="text-base" />
                      </div>
                      <div className="text-left">
                        <div
                          className={`text-[10px] uppercase tracking-wider font-semibold ${
                            isDark
                              ? "text-orange-400"
                              : isBrand
                                ? "text-orange-100"
                                : "text-orange-600"
                          }`}
                        >
                          {leader.title}
                        </div>
                        <h3
                          className={`text-sm sm:text-base font-bold leading-snug ${
                            isDark || isBrand ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {leader.name}
                        </h3>
                      </div>
                    </div>
                  </motion.div>

                  {index < leadership.length - 1 && (
                    <div className="flex flex-col items-center">
                      <div className="w-0.5 h-6 bg-orange-500" />
                    </div>
                  )}
                </div>
              );
            })}

            <div className="w-0.5 h-7 bg-orange-500" />
          </div>

          {/* Desktop Horizontal T-Branch Bar */}
          <div className="hidden md:block relative h-8">
            <div
              className="absolute top-0 h-0.5 bg-orange-500"
              style={{ left: "16.6667%", right: "16.6667%" }}
            />
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-orange-500 -translate-x-1/2"
              style={{ left: "16.6667%" }}
            />
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-orange-500 -translate-x-1/2"
              style={{ left: "50%" }}
            />
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-orange-500 -translate-x-1/2"
              style={{ left: "83.3333%" }}
            />
          </div>

          {/* 3 Department Sub-Trees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-6">
            {departments.map((dept, index) => {
              const DeptIcon = dept.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={bidirectionalViewport}
                  transition={{ delay: index * 0.08, duration: 0.75, ease: SCROLL_EASE }}
                  className="flex flex-col"
                >
                  <div
                    className={`bg-white rounded-[5px] border border-gray-200 ${dept.borderColor} border-t-4 p-4 shadow-[0_6px_18px_rgba(0,0,0,0.06)] flex items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-none bg-gradient-to-br ${dept.color} flex items-center justify-center shadow-sm shrink-0`}
                      >
                        <DeptIcon className="text-white text-base" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-gray-900">
                          {dept.title}
                        </h4>
                        <p className="text-xs text-gray-500 font-normal">
                          {dept.members.length} Team Members
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={`ml-5 pl-4 pt-3 border-l-2 ${dept.lineColor} space-y-2.5`}>
                    {dept.members.map((member, memberIndex) => (
                      <div key={memberIndex} className="relative flex items-center">
                        <span
                          className={`absolute -left-4 top-1/2 -translate-y-1/2 w-4 h-0.5 ${dept.tickColor}`}
                        />
                        <div className="w-full bg-slate-50 hover:bg-white rounded-[5px] border border-gray-200/80 hover:border-orange-300 px-3.5 py-2.5 shadow-xs hover:shadow-md transition-all duration-200 flex items-center gap-2.5">
                          <div
                            className={`w-7 h-7 rounded-none bg-gradient-to-br ${dept.color} flex items-center justify-center flex-shrink-0`}
                          >
                            <FaUser className="text-white text-[11px]" />
                          </div>
                          <p className="text-gray-800 text-sm font-medium truncate">
                            {member}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

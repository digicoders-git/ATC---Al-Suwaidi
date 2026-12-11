import React from "react";
import {
  CheckCircle,
  Award,
  TrendingUp,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";

export default function Introduction() {
  const coreOperations = [
    "Manufacturing of Kahramaa Cabinets",
    "Vehicle Body Building & Modification",
    "Steel Fabrication Works",
    "Design & Engineering Services",
    "Maintenance & Repair Services",
    "Lathe & Machining Works",
    "Engine Repairing & Re-boring",
    "Wheel, Bearing & Bush Pressing",
    "Sheet Metal Works (Shearing, Bending, Rolling & Punching)",
    "Gear manufacturing, milling & power transmission works",
    "Bearing, shaft & precision fitment services",
    "Wheel, rim, bearing & bush pressing services",


  ];

  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-br from-white via-orange-50/30 to-white relative overflow-hidden"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-96 h-96 bg-gradient-to-br from-orange-200/25 to-red-200/25 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-br from-orange-100/20 to-amber-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Badge */}
        <ScrollReveal direction="left" className="text-center mb-8 md:mb-9">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-600 px-4 py-1.5 rounded-none shadow-sm mb-4">
            <Sparkles size={15} />
            <span className="font-semibold text-xs uppercase tracking-wider">
              Who We Are
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Introduction
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 items-start">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            {/* Main Introduction Card */}
            <ScrollReveal direction="left" className="bg-white rounded-[5px] p-6 md:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 transition-all duration-300 relative overflow-hidden group">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />

              {/* Icon */}
              <div className="relative mb-5">
                <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                  <Award className="text-white" size={24} />
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <p className="text-gray-700 text-base md:text-[17px] leading-relaxed mb-5 font-normal">
                  We are proud to introduce{" "}
                  <span className="font-semibold text-orange-600">
                    Al Suwaidi Technical Center
                  </span>{" "}
                  as one of the most diverse and reliable suppliers of steel
                  engineering solutions in Qatar. With a long-standing history
                  in lathe works, logistic vehicle body manufacturing, and
                  Kahramaa box fabrications, we have established ourselves as
                  leaders in the engineering sector.
                </p>

                {/* Decorative Line */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="h-0.5 w-16 bg-gradient-to-r from-orange-500 to-red-500"></div>
                  <div className="h-0.5 w-8 bg-gradient-to-r from-orange-500 to-red-500 opacity-60"></div>
                  <div className="h-0.5 w-4 bg-gradient-to-r from-orange-500 to-red-500 opacity-30"></div>
                </div>

                <p className="text-gray-600 text-sm md:text-base leading-relaxed font-normal">
                  We are confident in our ability to deliver customized
                  solutions that meet the highest standards of international
                  quality and excellence.
                </p>
              </div>
            </ScrollReveal>

            {/* CTA Card */}
            <ScrollReveal direction="left" delay={0.05} className="bg-gradient-to-br from-orange-600 to-red-600 rounded-[5px] p-6 md:p-8 shadow-[0_10px_30px_rgba(234,88,12,0.25)] text-white relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                ></div>
              </div>

              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp size={24} />
                  <h3 className="text-xl md:text-2xl font-bold">Our Commitment</h3>
                </div>

                <p className="text-white/95 text-sm md:text-base leading-relaxed mb-6 font-normal">
                  We look forward to the opportunity to demonstrate how Al
                  Suwaidi Technical Center can help optimize your profits
                  through capital engineering asset acquisition and equipment
                  procurement in the near future.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Get Started */}
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-white text-orange-600 px-5 py-2.5 rounded-none text-sm font-medium shadow-md hover:scale-105 transition-transform duration-300"
                  >
                    Get Started
                    <ArrowRight size={16} />
                  </Link>

                  {/* Download Company Profile */}
                  <a
                    href="/ATC Company Profile.pdf"
                    download
                    className="inline-flex items-center gap-2 border border-white/80 text-white px-5 py-2.5 rounded-none text-sm font-medium hover:bg-white hover:text-orange-600 transition-all duration-300"
                  >
                    Download Profile
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Content - Core Operations */}
          <ScrollReveal direction="right" delay={0.04} className="bg-white rounded-[5px] p-6 md:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 transition-[border-color,box-shadow] duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md">
                <CheckCircle className="text-white" size={20} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                Core Operations
              </h3>
            </div>

            <p className="text-gray-600 mb-5 text-sm md:text-base font-normal">
              For your quick reference, our core operations include:
            </p>

            <ul className="space-y-3">
              {coreOperations.map((operation, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 group hover:translate-x-1 transition-transform duration-200"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-sm mt-0.5">
                    <CheckCircle className="text-white" size={13} />
                  </div>
                  <span className="text-gray-700 text-sm md:text-[15px] leading-relaxed font-normal">
                    {operation}
                  </span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

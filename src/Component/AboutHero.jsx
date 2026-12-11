// src/components/AboutHero.jsx
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  Factory,
  Users,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ServiceSooller from "./ServiceSooller";

export default function AboutHero() {
  return (
    <div
      className="bg-gradient-to-b from-slate-50 to-white text-slate-800"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* HERO SECTION */}
      <header className="relative overflow-hidden mt-16 sm:mt-[72px] bg-slate-900">
        {/* Background Group Image */}
        <img
          src="/atc_groupicture_A40I5341.jpg.jpeg"
          alt="Al Suwaidi Technical Center Team"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Brand Gradient & Readability Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/70 via-orange-700/70 to-red-600/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/25"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <Sparkles size={15} className="text-orange-200" />
              ESTABLISHED 1991 - LEADING INDUSTRIAL SOLUTIONS PROVIDER
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              ABOUT AL SUWAIDI
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-100 to-white mt-1.5">
                TECHNICAL CENTER
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-4 max-w-3xl mx-auto"
            >
              Engineering Strength Built on People, Purpose, and Performance
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-4 leading-relaxed font-normal"
            >
              Since 1991, Al Suwaidi Technical Center has grown from a modest technical workshop into a trusted name in Qatar's engineering and industrial landscape. Our journey has been shaped not only by the services we deliver, but by the values we uphold, the people we invest in, and the relationships we build.
            </motion.p>

            {/* Additional Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="text-sm sm:text-base text-white/80 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              With over three decades of experience, we are proud to be recognized as a reliable engineering partner for clients across logistics, infrastructure, utilities, and industrial sectors. Our success is rooted in discipline, consistency, and a commitment to doing work that lasts.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="/ATC Company Profile.pdf"
                download
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white text-orange-600 font-semibold text-sm hover:bg-orange-50 hover:scale-105 transition-all shadow-lg"
              >
                <span>VIEW COMPANY PROFILE</span>
                <ArrowRight size={17} />
              </a>
            </motion.div>
          </div>
        </div>
        <ServiceSooller />
      </header>
    </div>
  );
}

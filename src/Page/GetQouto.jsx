import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Sparkles,
  Award,
  ArrowRight,
  Clock,
  Users,
  MessageCircle,
  Video,
  Calendar,
  Zap,
  ShieldCheck,
  Briefcase,
} from "lucide-react";
import GetDemoSection from "../Component/GetDemoSection";
import ScrollReveal, {
  bidirectionalViewport,
  SCROLL_EASE,
} from "../Component/ScrollReveal";

const GetQuotePage = () => {
  // Handle quick action clicks
  const handleQuickAction = (action) => {
    switch (action) {
      case "emergency":
        window.open("tel:+97444601087", "_self");
        break;
      case "consultation":
        window.open("https://calendly.com/alsuwaidi-technical", "_blank");
        break;
      case "tour":
        window.open(
          "mailto:info@alsuwaiditechnical.com?subject=Factory Tour Request",
          "_self"
        );
        break;
      default:
        break;
    }
  };

  // Handle team member contact
  const handleTeamContact = () => {
    window.open("tel:+97444601087", "_self");
  };

  const contactMethods = [
    {
      id: "phone",
      title: "Direct Phone Line",
      description: "Speak directly with our technical experts for fast support",
      icon: Phone,
      accent: "from-orange-500 to-red-500",
      badgeText: "Call Us",
      details: "+974 44601087",
      subLines: ["Tel: +974 44601087", "Cell: +974 51711104"],
      action: "Call Now",
      actionIcon: Phone,
      actionLink: "tel:+97444601087",
      external: false,
    },
    {
      id: "whatsapp",
      title: "WhatsApp Business",
      description: "Quick chat with our engineering team & share drawings",
      icon: MessageSquare,
      accent: "from-emerald-500 to-green-600",
      badgeText: "Instant Chat",
      details: "+974 51711104",
      subLines: ["Send drawings & get instant quote"],
      action: "Start Chat",
      actionIcon: MessageCircle,
      actionLink: "https://wa.me/97451711104",
      external: true,
    },
    {
      id: "email",
      title: "Email Inquiry",
      description: "Send detailed project specs and BOQ requirements",
      icon: Mail,
      accent: "from-blue-500 to-cyan-600",
      badgeText: "Email Us",
      details: "sales@alsuwaiditechnical.com",
      subLines: [
        "info@alsuwaiditechnical.com",
        "suwaidigroup@yahoo.com",
      ],
      action: "Send Email",
      actionIcon: Mail,
      actionLink: "mailto:sales@alsuwaiditechnical.com",
      external: false,
    },
    {
      id: "visit",
      title: "Visit Our Facility",
      description: "10,000 SQM manufacturing & fabrication facility in Doha",
      icon: MapPin,
      accent: "from-slate-700 to-slate-900",
      badgeText: "Location",
      details: "Street No. 18, Gate No. 35",
      subLines: ["P.O. Box 40600, Industrial Area, Doha"],
      action: "Get Directions",
      actionIcon: MapPin,
      actionLink: "https://maps.app.goo.gl/14Age5hyyfUxqd4W8?g_st=aw",
      external: true,
    },
  ];

  const expertTeam = [
    {
      name: "Rashid Al Suwaidi",
      role: "Managing Director",
      exp: "32+ years",
      contact: "+974 44601087",
      specialization: "Industrial Engineering",
    },
    {
      name: "K.P. Karthik",
      role: "General Manager",
      exp: "20+ years",
      contact: "+974 44601087",
      specialization: "Quality Control",
    },
    {
      name: "S. Dharmalingam",
      role: "Engineering Head",
      exp: "18+ years",
      contact: "+974 44601087",
      specialization: "Technical Design",
    },
  ];

  const quickActions = [
    {
      key: "emergency",
      tag: "Urgent Support",
      title: "Emergency Project",
      desc: "Immediate response for critical breakdowns and urgent fabrication works.",
      action: "Call Now",
      accent: "from-orange-500 to-red-600",
      icon: Zap,
    },
    {
      key: "consultation",
      tag: "Live Meeting",
      title: "Technical Consultation",
      desc: "Book an online engineering review for drawings, tolerances, and scope.",
      action: "Book Online",
      accent: "from-blue-500 to-cyan-600",
      icon: Video,
    },
    {
      key: "tour",
      tag: "Industrial Area, Doha",
      title: "Plant Visit",
      desc: "Schedule a guided tour of our 10,000 SQM workshop and machining bays.",
      action: "Schedule Tour",
      accent: "from-emerald-500 to-green-600",
      icon: Calendar,
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Contact",
      desc: "Reach out via phone, email, or WhatsApp with your project scope or technical drawings.",
    },
    {
      step: "02",
      title: "Technical Discussion",
      desc: "Detailed engineering review of material specs, tolerances, and standards with our team.",
    },
    {
      step: "03",
      title: "Quote & Planning",
      desc: "Receive transparent pricing, delivery timeline, and a structured execution plan.",
    },
  ];

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* HERO SECTION */}
      <section className="relative overflow-hidden mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        <div className="absolute inset-0 bg-black/15" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <Sparkles size={14} className="text-orange-200" />
              GET INSTANT QUOTE FROM EXPERTS
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              GET YOUR CUSTOM{" "}
              <span className="text-orange-200">QUOTE INSTANTLY</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Connect Directly with Our Engineering &amp; Fabrication Specialists
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Skip the forms and waiting time. Get direct access to our
              engineering team for immediate project consultation, technical
              discussions, and competitive pricing for your industrial needs.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-3.5 justify-center mb-10"
            >
              <a
                href="tel:+97444601087"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none bg-white text-orange-600 font-bold text-sm sm:text-base shadow-lg hover:bg-orange-50 transition-all"
              >
                <Phone size={18} />
                <span>Call Now: +974 44601087</span>
              </a>

              <a
                href="https://wa.me/97451711104"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-bold text-sm sm:text-base hover:bg-white/20 transition-all"
              >
                <MessageSquare size={18} />
                <span>WhatsApp Chat</span>
              </a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 max-w-4xl mx-auto"
            >
              {[
                { value: "32+", label: "Years Experience", icon: Award },
                { value: "80+", label: "Expert Team", icon: Users },
                {
                  value: "ISO 9001",
                  label: "Certified Quality",
                  icon: ShieldCheck,
                },
                { value: "24/7", label: "Support Available", icon: Clock },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md rounded-[5px] p-4 sm:p-5 border border-white/20 hover:bg-white/15 transition-all text-center"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-none bg-white/20 flex items-center justify-center">
                      <stat.icon className="text-orange-100" size={20} />
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-white/85 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* UNIFIED CONTACT METHODS SECTION */}
      <section className="py-10 md:py-12 bg-white border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-none mb-3">
              Contact Methods
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Choose Your Contact Method
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Multiple direct ways to connect instantly with our fabrication and
              engineering team
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactMethods.map((method, idx) => (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ delay: (idx % 4) * 0.03, duration: 0.55, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative bg-white rounded-[5px] overflow-hidden border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(234,88,12,0.12)] transition-[border-color,box-shadow] duration-300 flex flex-col p-6"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${method.accent}`}
                />

                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-none bg-gradient-to-br ${method.accent} flex items-center justify-center shadow-sm`}
                  >
                    <method.icon className="text-white" size={22} />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-none">
                    {method.badgeText}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                  {method.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {method.description}
                </p>

                <div className="mb-5 pt-3 border-t border-slate-100 space-y-1 flex-grow">
                  <p className="text-sm font-bold text-orange-600 break-words">
                    {method.details}
                  </p>
                  {method.subLines.map((line) => (
                    <p
                      key={line}
                      className="text-xs text-slate-500 break-words leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <a
                  href={method.actionLink}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noopener noreferrer" : undefined}
                  className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-none text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 transition-all shadow-sm"
                >
                  <method.actionIcon size={16} />
                  <span>{method.action}</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERT TEAM SECTION */}
      <section className="py-10 md:py-12 bg-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-none mb-3">
              Leadership &amp; Engineering
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Meet Our Expert Team
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Direct consultation with specialists in industrial fabrication,
              machining &amp; quality control
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {expertTeam.map((expert, idx) => (
              <motion.div
                key={expert.name}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ delay: (idx % 3) * 0.03, duration: 0.55, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group bg-white rounded-[5px] border border-slate-200 hover:border-orange-400 shadow-[0_6px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(234,88,12,0.12)] transition-[border-color,box-shadow] duration-300 p-6 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-5 pb-4 border-b border-slate-100">
                  <div className="w-14 h-14 shrink-0 rounded-none bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center text-white text-xl font-bold shadow-sm">
                    {expert.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-slate-900 truncate">
                      {expert.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-orange-600">
                      {expert.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 mb-6 text-xs sm:text-sm text-slate-600 flex-grow">
                  <div className="flex items-center gap-2.5">
                    <Briefcase size={15} className="text-orange-500 shrink-0" />
                    <span>
                      Specialization:{" "}
                      <strong className="text-slate-800">
                        {expert.specialization}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock size={15} className="text-orange-500 shrink-0" />
                    <span>
                      Experience:{" "}
                      <strong className="text-slate-800">{expert.exp}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone size={15} className="text-orange-500 shrink-0" />
                    <span className="font-medium text-slate-800">
                      {expert.contact}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleTeamContact(expert.name)}
                  className="mt-auto w-full py-2.5 px-4 rounded-none font-semibold text-sm text-white bg-slate-900 hover:bg-orange-600 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone size={15} />
                  <span>Schedule Call</span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO CTA BANNER */}
      <GetDemoSection />

      {/* IMMEDIATE ASSISTANCE & 3-STEP PROCESS */}
      <section className="py-10 md:py-12 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Quick Actions */}
          <div>
            <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-7">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-none mb-2.5">
                Fast Track Options
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Need Immediate Assistance?
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {quickActions.map((item, idx) => (
                <ScrollReveal
                  key={item.key}
                  index={idx}
                  delay={(idx % 3) * 0.06}
                  className="h-full flex"
                >
                  <button
                    type="button"
                    onClick={() => handleQuickAction(item.key)}
                    className="group relative text-left bg-slate-50 hover:bg-white rounded-[5px] overflow-hidden border border-slate-200 hover:border-orange-400 p-6 shadow-[0_6px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_30px_rgba(234,88,12,0.12)] transition-all cursor-pointer flex flex-col w-full"
                  >
                    <div
                      className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accent}`}
                    />
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-11 h-11 rounded-none bg-gradient-to-br ${item.accent} flex items-center justify-center text-white shadow-sm`}
                      >
                        <item.icon size={20} />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 flex-grow">
                      {item.desc}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 group-hover:translate-x-1 transition-transform">
                      <span>{item.action}</span>
                      <ArrowRight size={16} />
                    </span>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* 3-Step Process */}
          <div className="bg-slate-50 rounded-[5px] border border-slate-200 p-6 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
            <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-orange-600 bg-white border border-orange-200 px-3 py-1 rounded-none mb-2.5">
                How It Works
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                Our Simple 3-Step Process
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                From first contact to final delivery — simple, clear, and
                transparent
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {processSteps.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={bidirectionalViewport}
                  transition={{ delay: (idx % 3) * 0.03, duration: 0.55, ease: SCROLL_EASE }}
                  style={{ willChange: "transform, opacity" }}
                  className="bg-white rounded-[5px] border border-slate-200 hover:border-orange-400 p-6 shadow-sm hover:shadow-md transition-[border-color,box-shadow] flex flex-col"
                >
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-11 h-11 shrink-0 rounded-none bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetQuotePage;

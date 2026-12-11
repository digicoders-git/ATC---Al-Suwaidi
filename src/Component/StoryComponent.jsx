import React from "react";
import { motion } from "framer-motion";
import {
  Building,
  TrendingUp,
  Cog,
  Shield,
  Users,
  Award,
  CheckCircle,
  Target,
  Star
} from "lucide-react";
import { bidirectionalViewport, SCROLL_EASE } from "./ScrollReveal";

const storyData = [
  {
    title: "Our Humble Beginnings",
    icon: Building,
    content: "In the early years, the company operated as a small but dedicated workshop, delivering fabrication works, mechanical repairs, and essential technical services. Every assignment—regardless of size—was treated with equal responsibility, attention to detail, and commitment to safety. Through consistent performance and dependable delivery, the company gradually earned the trust of its clients. These early relationships played a critical role in shaping Al Suwaidi Technical Center's reputation for integrity, workmanship, and technical competence."
  },
  {
    title: "Growing Alongside Industry",
    icon: TrendingUp,
    content: "As Qatar's industrial, construction, and transportation sectors expanded, the complexity and scale of projects increased. Al Suwaidi Technical Center responded by progressively enhancing its technical capabilities, expanding workshop facilities, and investing in skilled manpower and modern equipment. This period of growth was guided by a clear strategy — to develop in line with industry needs rather than rapid expansion. Over time, the company established a diversified and integrated service portfolio, enabling it to support a wide range of technical and engineering requirements under one roof.",
    services: [
      "Fabrication & Structural Engineering Solutions",
      "Commercial Vehicle Body Building & Special Purpose Vehicles",
      "Engine Reconditioning & Drivetrain Services",
      "Precision Machining, Gear Manufacturing & Power Transmission Services",
      "Bearing, Shaft & Precision Fitment Services",
      "Wheel & Rotating Component Repair Services",
      "Cabinet Manufacturing (KAHRAMAA Approved)",
      "Marine, Shipyard & Heavy Equipment Engineering Services",
      "Hydraulic & Pump Systems"
    ],
    note: "This integrated capability allows clients to reduce coordination efforts, minimize downtime, and maintain consistent quality across multiple services."
  },
  {
    title: "Engineering Excellence at the Core",
    icon: Cog,
    content: "Engineering discipline and technical accuracy form the backbone of every operation at Al Suwaidi Technical Center. The company follows a structured and methodical approach to ensure quality, safety, and long-term performance. Each project is executed through clearly defined stages:",
    stages: [
      "Detailed planning and technical assessment",
      "Engineering evaluation and design support",
      "Precision fabrication, machining, and repair",
      "Controlled assembly, finishing, and installation",
      "Inspection, testing, and quality verification"
    ],
    note: "This approach ensures that every solution delivered is suitable for demanding operational environments, where reliability and durability are critical."
  },
  {
    title: "Building Systems, Standards, and Trust",
    icon: Shield,
    content: "As operations expanded, Al Suwaidi Technical Center recognized the importance of formal systems and standardized procedures. In 2015, the company implemented structured quality management systems, safety protocols, and documented operating procedures to improve consistency, traceability, and compliance. These systems strengthened internal processes, improved service delivery, and enhanced client confidence. The company's commitment to quality was further reinforced in 2022 with the achievement of ISO 9001:2015 certification, confirming compliance with international quality management standards."
  },

  {
    title: "Our People and Expertise",
    icon: Users,
    content: "The strength of Al Suwaidi Technical Center lies in its skilled workforce and experienced leadership. Engineers, technicians, and workshop professionals work together with a shared commitment to quality, safety, and performance. Continuous skill development, practical training, and knowledge sharing ensure that the team remains capable of handling evolving technical challenges."
  },
  {
    title: "Commitment to Quality, Safety, and Reliability",
    icon: Award,
    content: "Quality and safety are integral to all operations. The company maintains strong quality control practices, safe working methods, and continuous monitoring to ensure compliance with client requirements and industry standards.",
    commitments: [
      "Delivering consistent quality across all services",
      "Maintaining safe and controlled work environments",
      "Providing practical and cost-effective engineering solutions",
      "Building long-term client partnerships based on trust"
    ]
  },
  {
    title: "Looking Forward",
    icon: Target,
    content: "With a strong foundation built since 1991, Al Suwaidi Technical Center continues to strengthen its technical capabilities, adopt improved processes, and expand services in line with future industry requirements. The company moves forward with the same values that defined its beginning — integrity, reliability, and engineering excellence—while remaining focused on delivering long-term value to its clients."
  }
];

export default function StoryComponent() {
  return (
    <section
      className="py-10 md:py-12 bg-gradient-to-b from-white to-slate-50 overflow-x-clip"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center mb-8 md:mb-10"
        >
          <span className="inline-block mb-3 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider">
            OUR JOURNEY
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Building Excellence{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Since 1991
            </span>
          </h2>
        </motion.div>

        {/* Story Sections */}
        <div className="space-y-6 md:space-y-8">
          {storyData.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={bidirectionalViewport}
              transition={{ duration: 0.55, delay: 0.02, ease: SCROLL_EASE }}
              style={{ willChange: "transform, opacity" }}
              className="relative bg-white rounded-[5px] overflow-hidden p-6 md:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-gray-200/80 hover:border-orange-300 transition-[border-color,box-shadow] duration-300"
            >
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />

              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-md flex items-center justify-center shrink-0">
                  <section.icon size={22} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                  {section.title}
                </h3>
              </div>

              <p className="text-sm md:text-base text-slate-700 leading-relaxed mb-5 font-normal">
                {section.content}
              </p>

              {/* Services List */}
              {section.services && (
                <div className="mb-5">
                  <h4 className="text-base font-semibold text-slate-900 mb-3">
                    Today, the company's services include:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {section.services.map((service, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle size={16} className="text-orange-600 flex-shrink-0 mt-1" />
                        <span className="text-sm md:text-base text-slate-700 font-normal">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stages List */}
              {section.stages && (
                <div className="mb-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {section.stages.map((stage, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle size={16} className="text-orange-600 flex-shrink-0 mt-1" />
                        <span className="text-sm md:text-base text-slate-700 font-normal">{stage}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Industries List */}
              {section.industries && (
                <div className="mb-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {section.industries.map((industry, i) => (
                      <div key={i} className="bg-slate-50 rounded-[5px] p-5 border border-gray-200">
                        <h5 className="font-semibold text-slate-900 mb-1.5">{industry.name}</h5>
                        <p className="text-slate-600 text-sm font-normal">{industry.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Commitments List */}
              {section.commitments && (
                <div className="mb-5">
                  <h4 className="text-base font-semibold text-slate-900 mb-3">
                    Key commitments include:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {section.commitments.map((commitment, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle size={16} className="text-orange-600 flex-shrink-0 mt-1" />
                        <span className="text-sm md:text-base text-slate-700 font-normal">{commitment}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Note */}
              {section.note && (
                <div className="bg-orange-50/70 border-l-4 border-orange-500 p-4 rounded-[5px]">
                  <p className="text-sm md:text-base text-slate-700 italic font-normal">{section.note}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={bidirectionalViewport}
          transition={{ duration: 0.75, ease: SCROLL_EASE }}
          className="text-center mt-10 bg-gradient-to-r from-orange-600 to-red-600 rounded-[5px] p-8 md:p-10 text-white shadow-lg"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Star size={24} className="text-orange-200" />
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">AL SUWAIDI TECHNICAL CENTER</h3>
            <Star size={24} className="text-orange-200" />
          </div>
          <p className="text-base md:text-lg mb-2 font-normal">Industrial Engineering & Technical Works</p>
          <p className="text-sm md:text-base text-orange-100 font-medium">Experience. Precision. Reliability.</p>
        </motion.div>
      </div>
    </section>
  );
}
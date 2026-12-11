import React, { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaAward,
  FaUsers,
  FaShieldAlt,
  FaTools,
  FaPaperPlane,
  FaCheckCircle,
  FaFax,
  FaMobile,
  FaIndustry,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ScrollReveal from "./ScrollReveal";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/contact/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast.success('Message sent successfully! We will get back to you soon.');
        setIsSubmitted(true);
        setFormData({ name: "", email: "", mobile: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 6000);
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      toast.error('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whyChooseUs = [
    {
      icon: FaAward,
      title: "32+ Years Experience",
      description:
        "Over three decades of excellence in industrial engineering and fabrication",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: FaUsers,
      title: "80+ Skilled Professionals",
      description:
        "Expert team of engineers, technicians, and project managers",
      color: "from-red-500 to-orange-600",
    },
    {
      icon: FaShieldAlt,
      title: "ISO 9001:2015 Certified",
      description: "Quality management system ensuring consistent excellence",
      color: "from-orange-600 to-red-600",
    },
    {
      icon: FaTools,
      title: "10,000 SQM Facility",
      description: "State-of-the-art manufacturing and testing facilities",
      color: "from-red-600 to-orange-500",
    },
  ];

  return (
    <div className="bg-white" style={{ fontFamily: "'Roboto', sans-serif" }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <FaPhone size={13} className="text-orange-200" />
              GET IN TOUCH WITH OUR EXPERTS
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              CONTACT AL SUWAIDI
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-100 to-white mt-1.5">
                TECHNICAL CENTER
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Ready to Transform Your Industrial Vision into Reality?
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Connect with our expert engineering team for world-class industrial solutions. From heavy-duty fabrication to precision manufacturing, we deliver excellence tailored to your specific project requirements.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3 justify-center mb-10"
            >
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("contact-form")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none bg-white text-orange-600 font-semibold text-sm shadow-lg hover:bg-orange-50 transition-all cursor-pointer"
              >
                <FaPaperPlane size={14} />
                <span>Send Message</span>
              </button>

              <a
                href="tel:+97444601087"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-semibold text-sm hover:bg-white/20 transition-all"
              >
                <span>Call Now: +974 44601087</span>
                <FaPhone size={14} />
              </a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-4xl mx-auto"
            >
              {[
                { value: "32+", label: "Years Experience", icon: FaAward },
                { value: "80+", label: "Expert Team", icon: FaUsers },
                { value: "24/7", label: "Support Available", icon: FaClock },
                { value: "98%", label: "Client Satisfaction", icon: FaShieldAlt },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md rounded-[5px] p-4 sm:p-5 border border-white/20 hover:bg-white/15 transition-all"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="p-2.5 rounded-none bg-white/15">
                      <stat.icon className="text-orange-200" size={18} />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-white/85 font-normal text-center">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards Section */}
      <section className="py-10 md:py-12 bg-gradient-to-br from-white to-slate-50 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <ScrollReveal direction="left" className="mb-8 text-center">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 px-4 py-1.5 rounded-none text-xs font-semibold uppercase tracking-wider mx-auto mb-3">
              QUICK CONTACT
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Get In{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                Touch
              </span>
            </h2>
            <p className="mt-2.5 text-slate-600 max-w-2xl mx-auto text-sm md:text-base font-normal">
              Multiple ways to reach our expert team for immediate assistance
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* CALL */}
            <ScrollReveal index={0} className="group relative bg-white rounded-[5px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300">
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="p-6 flex flex-col items-center text-center h-full">
                <div className="w-12 h-12 mb-4 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <FaPhone className="text-lg text-white" />
                </div>
                <h3 className="text-slate-900 font-semibold mb-2 text-lg">
                  Call Us
                </h3>
                <a href="tel:+97444601087" className="text-slate-600 hover:text-orange-600 text-sm transition-colors">
                  Tel: +974 44601087
                </a>
                <a href="tel:+97451711104" className="text-orange-600 hover:underline text-sm font-medium mt-1">
                  Cell: +974 51711104
                </a>
              </div>
            </ScrollReveal>

            {/* ADDRESS */}
            <ScrollReveal index={1} delay={0.02} className="group relative bg-white rounded-[5px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300">
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="p-6 flex flex-col items-center text-center h-full">
                <div className="w-12 h-12 mb-4 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <FaMapMarkerAlt className="text-lg text-white" />
                </div>
                <h3 className="text-slate-900 font-semibold mb-2 text-lg">
                  Visit Us
                </h3>
                <p className="text-slate-600 text-sm">P.O. Box No: 40600</p>
                <p className="text-orange-600 text-sm font-medium mt-1">
                  Zone: 57, Street: 18, Gate: 35
                </p>
              </div>
            </ScrollReveal>

            {/* EMAIL */}
            <ScrollReveal index={2} delay={0.04} className="group relative bg-white rounded-[5px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300">
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="p-6 flex flex-col items-center text-center h-full">
                <div className="w-12 h-12 mb-4 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <FaEnvelope className="text-lg text-white" />
                </div>
                <h3 className="text-slate-900 font-semibold mb-2 text-lg">
                  Email Us
                </h3>
                <a href="mailto:info@alsuwaiditechnical.com" className="text-slate-600 hover:text-orange-600 text-xs sm:text-sm break-all transition-colors">
                  info@alsuwaiditechnical.com
                </a>
                <a href="mailto:sales@alsuwaiditechnical.com" className="text-slate-600 hover:text-orange-600 text-xs sm:text-sm break-all font-medium mt-1 transition-colors">
                  sales@alsuwaiditechnical.com
                </a>
                <a href="mailto:suwaidigroup@yahoo.com" className="text-orange-600 hover:underline text-xs sm:text-sm break-all font-medium mt-1">
                  suwaidigroup@yahoo.com
                </a>
              </div>
            </ScrollReveal>

            {/* WORKING HOURS */}
            <ScrollReveal index={3} delay={0.06} className="group relative bg-white rounded-[5px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300">
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="p-6 flex flex-col items-center text-center h-full">
                <div className="w-12 h-12 mb-4 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <FaClock className="text-lg text-white" />
                </div>
                <h3 className="text-slate-900 font-semibold mb-2 text-lg">
                  Working Hours
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm">Sunday - Thursday</p>
                <p className="text-slate-600 text-xs sm:text-sm">7:00 am to 12:00 pm</p>
                <p className="text-slate-600 text-xs sm:text-sm">2:30 pm to 6:00 pm</p>
                <p className="text-orange-600 text-xs sm:text-sm font-semibold mt-2">
                  Ramadan timing
                </p>
                <p className="text-slate-600 text-xs sm:text-sm">7:00 am to 12:00 pm</p>
                <p className="text-slate-600 text-xs sm:text-sm">8:00 pm to 10:00 pm</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-10 md:py-12 bg-slate-50/60 border-y border-slate-200/70 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <ScrollReveal direction="right" className="text-center mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 px-4 py-1.5 rounded-none mb-3">
              <FaAward className="text-orange-600 text-xs" />
              <span className="text-orange-700 font-semibold text-xs uppercase tracking-wider">
                Why Choose Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              Why Partner with{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Al Suwaidi
              </span>
            </h2>

            <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto font-normal">
              Three decades of engineering excellence, cutting-edge facilities,
              and unwavering commitment to quality
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <ScrollReveal
                key={index}
                index={index}
                delay={(index % 4) * 0.02}
                className="group relative bg-white rounded-[5px] overflow-hidden p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-none flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform duration-300`}
                >
                  <item.icon className="text-xl text-white" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  {item.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-10 md:py-12 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Left Side - Contact Information */}
            <ScrollReveal direction="left" className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
                  Let's Start Your{" "}
                  <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    Next Project
                  </span>
                </h2>

                <p className="text-sm md:text-base text-gray-600 leading-relaxed font-normal">
                  Ready to transform your industrial vision into reality? Our
                  team of experts is standing by to discuss your project
                  requirements and provide tailored solutions.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <div className="group flex items-start gap-4 p-5 bg-white rounded-[5px] border border-gray-200/80 border-l-4 border-l-orange-500 shadow-[0_4px_16px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_26px_rgba(0,0,0,0.1)] transition-all duration-300">
                  <div className="w-11 h-11 bg-gradient-to-br from-orange-500 to-red-500 rounded-none flex items-center justify-center flex-shrink-0 shadow-sm">
                    <FaMapMarkerAlt className="text-white text-lg" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                      Our Location
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      AL SUWAIDI TECHNICAL CENTER
                      <br />
                      P.O. Box No: 40600, East Industrial Area, Zone: 57
                      <br />
                      Street No: 18, Gate No: 35, Doha – Qatar
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 bg-white rounded-[5px] border border-gray-200/80 border-l-4 border-l-orange-500 shadow-[0_4px_16px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_26px_rgba(0,0,0,0.1)] transition-all duration-300">
                  <div className="w-11 h-11 bg-gradient-to-br from-red-500 to-orange-500 rounded-none flex items-center justify-center flex-shrink-0 shadow-sm">
                    <FaPhone className="text-white text-lg" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                      Phone Numbers
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      Tel:{" "}
                      <a href="tel:+97444601087" className="hover:text-orange-600 font-medium">
                        +974 44601087
                      </a>
                      <br />
                      Cell:{" "}
                      <a href="tel:+97451711104" className="hover:text-orange-600 font-medium">
                        +974-51711104
                      </a>
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 bg-white rounded-[5px] border border-gray-200/80 border-l-4 border-l-orange-500 shadow-[0_4px_16px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_26px_rgba(0,0,0,0.1)] transition-all duration-300">
                  <div className="w-11 h-11 bg-gradient-to-br from-orange-600 to-red-600 rounded-none flex items-center justify-center flex-shrink-0 shadow-sm">
                    <FaEnvelope className="text-white text-lg" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                      Email Address
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal break-all">
                      info@alsuwaiditechnical.com
                      <br />
                      sales@alsuwaiditechnical.com
                      <br />
                      suwaidigroup@yahoo.com
                    </p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="p-5 bg-orange-50/60 rounded-[5px] border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wider">
                    Follow Us
                  </h4>

                  <div className="flex items-center gap-3">
                    {[
                      {
                        icon: FaFacebook,
                        href: "https://www.facebook.com/share/1JqUbVkVuF/?mibextid=wwXIfr",
                        label: "Facebook",
                      },
                      {
                        icon: FaInstagram,
                        href: "https://www.instagram.com/alsuwaiditechnicalcenter",
                        label: "Instagram",
                      },
                      {
                        icon: FaWhatsapp,
                        href: "https://wa.me/97451711104",
                        label: "WhatsApp",
                      },
                    ].map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="w-10 h-10 rounded-none flex items-center justify-center text-white bg-gradient-to-br from-orange-600 to-red-600 shadow-md hover:scale-105 hover:shadow-lg transition-all duration-200"
                      >
                        <social.icon className="text-base" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Side - Contact Form */}
            <ScrollReveal direction="right" delay={0.08} className="bg-white p-6 md:p-8 rounded-[5px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-gray-200/80 border-t-4 border-t-orange-500">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Send Us a Message
                </h3>
                <p className="text-sm text-gray-600 font-normal">
                  Fill out the form below and we'll get back to you within 24
                  hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50/70 border border-gray-200 rounded-none focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm text-gray-900 outline-none"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50/70 border border-gray-200 rounded-none focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm text-gray-900 outline-none"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50/70 border border-gray-200 rounded-none focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm text-gray-900 outline-none"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2.5 bg-slate-50/70 border border-gray-200 rounded-none focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm text-gray-900 resize-none outline-none"
                    placeholder="Tell us about your project requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full py-3 px-6 rounded-none font-medium text-sm sm:text-base shadow-md transition-all duration-200 cursor-pointer ${
                    isSubmitted
                      ? "bg-green-600 text-white"
                      : isSubmitting
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white hover:shadow-lg"
                  }`}
                >
                  {isSubmitted ? (
                    <span className="flex items-center justify-center gap-2">
                      <FaCheckCircle />
                      Message Sent Successfully!
                    </span>
                  ) : isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <FaPaperPlane size={14} />
                      Send Message
                    </span>
                  )}
                </button>
              </form>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  By submitting this form, you agree to our privacy policy and
                  terms of service.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default ContactUs;

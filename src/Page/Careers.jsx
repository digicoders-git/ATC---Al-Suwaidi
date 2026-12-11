import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  MapPin,
  Clock,
  Award,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  Briefcase,
  GraduationCap,
  DollarSign,
  Calendar,
  Send,
  User,
  FileText,
  Upload,
  X,
  ZoomIn,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal, { bidirectionalViewport, SCROLL_EASE } from "../Component/ScrollReveal";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";

const companyImages = [
  {
    id: 1,
    src: "/atc_groupicture_A40I5327.jpg",
    alt: "Al Suwaidi Technical Center Main Facility",
  },
  {
    id: 2,
    src: "/atc_groupicture_A40I5370 copy.jpg",
    alt: "Professional Engineering Workshop",
  },
];

const benefits = [
  {
    icon: DollarSign,
    title: "Competitive Salary",
    description:
      "Market-competitive compensation packages with performance bonuses",
  },
  {
    icon: Award,
    title: "Professional Development",
    description:
      "Training programs and certification opportunities for career growth",
  },
  {
    icon: Users,
    title: "Team Environment",
    description: "Collaborative work culture with experienced professionals",
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    description: "Flexible working hours and annual leave benefits",
  },
];

const stats = [
  { value: "80+", label: "Team Members", icon: Users },
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "98%", label: "Employee Satisfaction", icon: CheckCircle },
  { value: "ISO 9001:2015", label: "Quality Standards", icon: Award },
];

export default function CareersPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    coverLetter: "",
    resume: null,
  });

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";
    const onKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight") {
        const nextIdx = (currentImageIndex + 1) % companyImages.length;
        setCurrentImageIndex(nextIdx);
        setSelectedImage(companyImages[nextIdx]);
      }
      if (e.key === "ArrowLeft") {
        const prevIdx =
          currentImageIndex === 0
            ? companyImages.length - 1
            : currentImageIndex - 1;
        setCurrentImageIndex(prevIdx);
        setSelectedImage(companyImages[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedImage, currentImageIndex]);

  const handleInputChange = (e) => {
    if (e.target.type === "file") {
      setFormData({
        ...formData,
        [e.target.name]: e.target.files[0],
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % companyImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(companyImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex =
      currentImageIndex === 0
        ? companyImages.length - 1
        : currentImageIndex - 1;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(companyImages[prevIndex]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("fullName", formData.fullName);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phoneNumber", formData.phoneNumber);
      formDataToSend.append("coverLetter", formData.coverLetter);

      if (formData.resume) {
        formDataToSend.append("resume", formData.resume);
      }

      console.log("Submitting to API...");
      const response = await fetch(
        `${import.meta.env.VITE_BASE_URL}/job-application/create`,
        {
          method: "POST",
          body: formDataToSend,
        },
      );

      console.log("Response status:", response.status);
      const result = await response.json();
      console.log("API Response:", result);

      if (result.success) {
        toast.success(
          "Application submitted successfully! We will contact you soon.",
        );
        setFormData({
          fullName: "",
          email: "",
          phoneNumber: "",
          coverLetter: "",
          resume: null,
        });
        // Reset file input
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = "";
      } else {
        toast.error(`Error: ${result.message || "Unknown error occurred"}`);
      }
    } catch (error) {
      console.error("Error submitting application:", error);
      toast.error(
        `Network Error: ${error.message}. Please check if the API server is running on localhost:3300`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="bg-gradient-to-b from-slate-50 to-white text-slate-800"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* HERO SECTION */}
      <header className="relative overflow-hidden mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-none bg-white/15 backdrop-blur-md text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5 border border-white/25 shadow-md"
            >
              <Briefcase size={14} className="text-orange-200" />
              JOIN OUR TEAM
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              BUILD YOUR CAREER
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-100 to-white mt-1.5">
                WITH AL SUWAIDI
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Join Qatar's Leading Technical Engineering Company
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Be part of a dynamic team that has been delivering engineering
              excellence for over 32 years. We offer exciting career
              opportunities in a collaborative environment with competitive
              benefits and professional growth opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3 justify-center mb-10"
            >
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-none bg-white text-orange-600 font-semibold text-sm shadow-lg hover:bg-orange-50 transition-all"
              >
                <span>Apply Now</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-4xl mx-auto"
            >
              {stats.map((stat) => (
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
        <ServiceSooller />
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12 space-y-12 overflow-x-clip">
        {/* COMPANY PICTURES SECTION */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-8"
          >
            <span className="inline-block mb-3 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider">
              UNITED WORKFORCE
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              OUR{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                TEAM
              </span>
            </h2>
          </motion.div>

          {/* Company Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {companyImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.55, delay: index * 0.04, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative bg-white rounded-[5px] overflow-hidden border border-gray-200/80 hover:border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 cursor-pointer"
                onClick={() => openLightbox(image, index)}
              >
                <span className="absolute top-0 left-0 right-0 z-10 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' alignment-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3ECompany Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <span className="text-white text-sm font-medium">{image.alt}</span>
                  <ZoomIn className="text-white" size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            style={{ willChange: "transform, opacity" }}
            className="text-center mb-8"
          >
            <span className="inline-block mb-3 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider">
              WHY JOIN US
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              Employee{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Benefits
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base font-normal">
              We value our employees and provide comprehensive benefits for
              professional and personal growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.55, delay: (index % 4) * 0.03, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative bg-white rounded-[5px] overflow-hidden p-6 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300"
              >
                <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4 shadow-md group-hover:scale-105 transition-transform">
                  <benefit.icon className="text-white" size={22} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* APPLICATION FORM SECTION */}
        <section id="apply">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-8"
          >
            <span className="inline-block mb-3 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 font-semibold tracking-wider text-xs uppercase">
              JOIN OUR TEAM
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              Submit Your{" "}
              <span className="bg-gradient-to-r from-orange-600 via-red-500 to-orange-700 bg-clip-text text-transparent">
                Application
              </span>
            </h2>
            <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
              Ready to start your career with us? Fill out the form below and
              we'll get back to you within 24 hours
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: 55 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={bidirectionalViewport}
              transition={{ duration: 0.75, ease: SCROLL_EASE }}
              className="relative bg-white rounded-[5px] overflow-hidden p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-gray-200/80 border-t-4 border-t-orange-500"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-none font-semibold text-sm shadow-md mb-3">
                  <Send size={15} />
                  Application Form
                </div>
                <p className="text-gray-600 text-sm font-normal">
                  Please fill in all required fields marked with *
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative group">
                      <User
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                        size={17}
                      />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm bg-slate-50/70 focus:bg-white outline-none"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative group">
                      <Mail
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                        size={17}
                      />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm bg-slate-50/70 focus:bg-white outline-none"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative group">
                      <Phone
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                        size={17}
                      />
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm bg-slate-50/70 focus:bg-white outline-none"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium text-sm mb-1.5">
                      Upload CV/Resume *
                    </label>
                    <div className="relative group">
                      <Upload
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors pointer-events-none"
                        size={17}
                      />
                      <input
                        type="file"
                        name="resume"
                        onChange={handleInputChange}
                        required
                        accept=".pdf,.doc,.docx"
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-xs sm:text-sm bg-slate-50/70 focus:bg-white outline-none file:mr-3 file:py-1 file:px-3 file:rounded-none file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1.5">
                      Please upload your CV in PDF, DOC, or DOCX format (Max 5MB)
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium text-sm mb-1.5">
                    Cover Letter / Additional Information
                  </label>
                  <div className="relative group">
                    <FileText
                      className="absolute left-3.5 top-3 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                      size={17}
                    />
                    <textarea
                      name="coverLetter"
                      value={formData.coverLetter}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm bg-slate-50/70 focus:bg-white resize-none outline-none"
                      placeholder="Tell us about yourself, your skills, and why you're interested in joining Al Suwaidi Technical..."
                    />
                  </div>
                </div>

                <div className="text-center pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex items-center justify-center gap-2.5 px-8 py-3 text-white font-medium text-sm sm:text-base rounded-none shadow-md transition-all duration-200 cursor-pointer ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 hover:shadow-lg"
                    }`}
                  >
                    <Send size={16} />
                    <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                  <p className="text-gray-500 mt-3 text-xs">
                    By submitting this form, you agree to our privacy policy
                    and terms of service.
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="overflow-x-clip">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-8"
          >
            <span className="inline-block mb-3 px-4 py-1.5 rounded-none bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              Contact Our{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                HR Team
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base font-normal">
              Have questions about career opportunities? Our HR team is here to
              help you find the right position
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Call */}
            <ScrollReveal
              index={0}
              className="group relative bg-white rounded-[5px] overflow-hidden p-6 text-center shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300"
            >
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4 shadow-md">
                <Phone className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 text-xs mb-3">
                Speak directly with our HR team
              </p>
              <div className="space-y-1 text-sm">
                <a
                  href="tel:+97444601087"
                  className="block text-orange-600 font-medium hover:underline"
                >
                  +974 4460 1087
                </a>
                <a
                  href="tel:+97451711104"
                  className="block text-orange-600 font-medium hover:underline"
                >
                  +974 5171 1104
                </a>
              </div>
            </ScrollReveal>

            {/* Email */}
            <ScrollReveal
              index={1}
              delay={0.02}
              className="group relative bg-white rounded-[5px] overflow-hidden p-6 text-center shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300"
            >
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4 shadow-md">
                <Mail className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 text-xs mb-3">
                Send your resume and inquiries
              </p>
              <div className="space-y-1">
                <a
                  href="mailto:careers@alsuwaiditechnical.com"
                  className="block text-orange-600 font-medium hover:underline text-xs sm:text-sm break-all"
                >
                  careers@alsuwaiditechnical.com
                </a>
                <a
                  href="mailto:info@alsuwaiditechnical.com"
                  className="block text-orange-600 font-medium hover:underline text-xs sm:text-sm break-all"
                >
                  info@alsuwaiditechnical.com
                </a>
              </div>
            </ScrollReveal>

            {/* Visit */}
            <ScrollReveal
              index={2}
              delay={0.04}
              className="group relative bg-white rounded-[5px] overflow-hidden p-6 text-center shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300"
            >
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4 shadow-md">
                <MapPin className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 text-xs mb-3">
                Come for an in-person interview
              </p>
              <div className="text-gray-700 text-xs sm:text-sm space-y-0.5 font-normal">
                <p>Street No. 18, Gate No. 35</p>
                <p>P.O. Box – 40600</p>
                <p>Industrial Area, Doha, Qatar</p>
              </div>
            </ScrollReveal>

            {/* Hours */}
            <ScrollReveal
              index={3}
              delay={0.06}
              className="group relative bg-white rounded-[5px] overflow-hidden p-6 text-center shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300"
            >
              <span className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
              <div className="w-12 h-12 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4 shadow-md">
                <Clock className="text-white" size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Office Hours
              </h3>
              <p className="text-gray-600 text-xs mb-3">Available for interviews</p>
              <div className="text-gray-700 text-xs sm:text-sm space-y-0.5 font-normal">
                <p>Sunday - Thursday</p>
                <p>7:00 AM - 5:00 PM</p>
                <p className="text-xs text-gray-500 mt-1">
                  Friday - Saturday: Closed
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <ToastContainer position="top-right" autoClose={5000} theme="light" />

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-[5px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-orange-600 to-red-600 px-5 py-3 text-white flex items-center justify-between">
              <span className="text-sm sm:text-base font-semibold truncate">
                {selectedImage.alt}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="p-1.5 bg-white/20 hover:bg-white/30 rounded-none transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative bg-slate-950 flex items-center justify-center">
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/50 hover:bg-orange-600 rounded-none text-white transition cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/50 hover:bg-orange-600 rounded-none text-white transition cursor-pointer"
              >
                <ArrowRight size={20} />
              </button>

              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

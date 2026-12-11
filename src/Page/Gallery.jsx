import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  X,
  ZoomIn,
  Download,
  Share2,
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Users,
  Award,
  Camera,
  Image as ImageIcon,
  Grid3X3,
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal, { bidirectionalViewport, SCROLL_EASE } from "../Component/ScrollReveal";
import ServiceSooller from "../Component/ServiceSooller";
import GetDemoSection from "../Component/GetDemoSection";

const workshopImages = [
  {
    id: 1,
    src: "/our workshop/file_zip/A40I4416 (1).jpg",
    caption: "Advanced machining and fabrication facilities"
  },
  {
    id: 2,
    src: "/our workshop/file_zip/A40I4418 (1).jpg",
    caption: "Heavy-duty workshop equipped for industrial projects"
  },
  {
    id: 3,
    src: "/our workshop/file_zip/A40I4420.jpg",
    caption: "Precision tools and controlled working environments"
  },
  {
    id: 4,
    src: "/our workshop/file_zip/atc_groupicture_A40I5304.jpg",
    caption: "Advanced machining and fabrication facilities"
  },
  {
    id: 5,
    src: "/our workshop/file_zip/atc_groupicture_A40I5317.jpg",
    caption: "Heavy-duty workshop equipped for industrial projects"
  },
  {
    id: 6,
    src: "/our workshop/file_zip/main 2.jpg",
    caption: "Precision tools and controlled working environments"
  },
  {
    id: 7,
    src: "/our workshop/file_zip/main.jpg",
    caption: "Advanced machining and fabrication facilities"
  }
];

const teamImages = [
  {
    id: 1,
    src: "/our team/file_zip/atc_groupicture_A40I5327.jpg",
    caption: "Our skilled technical team at ATC headquarters"
  },
  {
    id: 2,
    src: "/our team/file_zip/atc_groupicture_A40I5341.jpg",
    caption: "Dedicated professionals delivering engineering excellence"
  },
  {
    id: 3,
    src: "/our team/file_zip/atc_groupicture_A40I5345.jpg",
    caption: "Teamwork that powers precision since 1991"
  },
  {
    id: 4,
    src: "/our team/file_zip/atc_groupicture_A40I5370.jpg",
    caption: "United workforce committed to quality and safety"
  },
  {
    id: 5,
    src: "/our team/file_zip/atc_groupicture_A40I5397 (1).jpg",
    caption: "Professional team driving innovation and excellence"
  }
];

const galleryImages = [

  {
    id: 5,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.32.53 (1).jpeg",
    title: "Vehicle Body Manufacturing",
    category: "Commercial Vehicles",
    description: "Commercial vehicle body manufacturing process",
    caption: "Precision gear manufacturing and assembly"
  },
  {
    id: 6,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.32.53 (2).jpeg",
    title: "Engine Reconditioning",
    category: "Engine Repair",
    description: "Engine reconditioning and repair services",
    caption: "Marine and heavy equipment engineering solutions"
  },


  {
    id: 9,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.32.54.jpeg",
    title: "Wheel Repair Services",
    category: "Wheel Services",
    description: "Wheel alignment and repair services",
    caption: "Marine and heavy equipment engineering solutions"
  },

  {
    id: 11,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.32.55.jpeg",
    title: "Marine Engineering",
    category: "Marine Services",
    description: "Marine and shipyard engineering services",
  },
  {
    id: 12,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.32.56.jpeg",
    title: "Hydraulic Systems",
    category: "Hydraulic Services",
    description: "Hydraulic pump and system services",
  },

  {
    id: 18,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.32.59.jpeg",
    title: "Industrial Projects",
    category: "Projects",
    description: "Large scale industrial project execution",
  },


  {
    id: 21,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.01 (1).jpeg",
    title: "Custom Fabrication",
    category: "Custom Work",
    description: "Custom fabrication and engineering solutions",
  },

  {
    id: 23,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.01.jpeg",
    title: "Installation Services",
    category: "Installation",
    description: "Professional installation and commissioning",
  },
  {
    id: 24,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.02 (1).jpeg",
    title: "Repair Operations",
    category: "Repair Services",
    description: "Comprehensive repair and restoration services",
  },

  {
    id: 26,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.03 (1).jpeg",
    title: "Manufacturing Process",
    category: "Manufacturing",
    description: "Advanced manufacturing processes and techniques",
  },
  {
    id: 27,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.03 (2).jpeg",
    title: "Quality Standards",
    category: "Quality",
    description: "Maintaining highest quality standards",
  },

  {
    id: 29,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.04 (1).jpeg",
    title: "Technical Expertise",
    category: "Expertise",
    description: "Technical expertise and skilled craftsmanship",
  },


  {
    id: 33,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.06.jpeg",
    title: "Advanced Technology",
    category: "Technology",
    description: "Advanced technology and modern equipment",
  },

  {
    id: 35,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.07.jpeg",
    title: "Precision Work",
    category: "Precision",
    description: "Precision work and attention to detail",
  },

  {
    id: 37,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.08.jpeg",
    title: "Innovation",
    category: "Innovation",
    description: "Innovation in engineering and manufacturing",
  },


  {
    id: 41,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.10.jpeg",
    title: "Future Ready",
    category: "Future",
    description: "Future-ready solutions and technologies",
  },
  {
    id: 42,
    src: "/gallery Image/WhatsApp Image 2026-01-20 at 17.33.11.jpeg",
    title: "Success Stories",
    category: "Success",
    description: "Success stories and achievements over 32+ years",
  },
];

const stats = [
  { value: "3500+", label: "Projects Completed", icon: Award },
  { value: "32+", label: "Years Experience", icon: Clock },
  { value: "80+", label: "Team Members", icon: Users },
  { value: "ISO 9001:2015", label: "Certified Quality", icon: Award },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTeamImage, setIsTeamImage] = useState(false);
  const [isWorkshopImage, setIsWorkshopImage] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            videoRef.current.play();
          } else if (videoRef.current) {
            videoRef.current.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  const categories = ["All", ...new Set(galleryImages.map((img) => img.category))];

  const filteredImages =
    selectedCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";
    const onKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === "Escape") {
        setSelectedImage(null);
        setIsTeamImage(false);
        setIsWorkshopImage(false);
      }
      if (e.key === "ArrowRight") {
        const imageArray = isTeamImage
          ? teamImages
          : isWorkshopImage
            ? workshopImages
            : filteredImages;
        const nextIdx = (currentImageIndex + 1) % imageArray.length;
        setCurrentImageIndex(nextIdx);
        setSelectedImage(imageArray[nextIdx]);
      }
      if (e.key === "ArrowLeft") {
        const imageArray = isTeamImage
          ? teamImages
          : isWorkshopImage
            ? workshopImages
            : filteredImages;
        const prevIdx =
          currentImageIndex === 0 ? imageArray.length - 1 : currentImageIndex - 1;
        setCurrentImageIndex(prevIdx);
        setSelectedImage(imageArray[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedImage, currentImageIndex, isTeamImage, isWorkshopImage, filteredImages]);

  const openLightbox = (image, index, isTeam = false, isWorkshop = false) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
    setIsTeamImage(isTeam);
    setIsWorkshopImage(isWorkshop);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setIsTeamImage(false);
    setIsWorkshopImage(false);
  };

  const nextImage = () => {
    const imageArray = isTeamImage
      ? teamImages
      : isWorkshopImage
        ? workshopImages
        : filteredImages;
    const nextIndex = (currentImageIndex + 1) % imageArray.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(imageArray[nextIndex]);
  };

  const prevImage = () => {
    const imageArray = isTeamImage
      ? teamImages
      : isWorkshopImage
        ? workshopImages
        : filteredImages;
    const prevIndex =
      currentImageIndex === 0 ? imageArray.length - 1 : currentImageIndex - 1;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(imageArray[prevIndex]);
  };

  return (
    <div
      className="bg-gradient-to-b from-slate-50 to-white text-slate-800"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* HERO SECTION */}
      <header className="relative overflow-hidden mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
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
              <Camera size={14} className="text-orange-200" />
              GALLERY
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4 tracking-tight"
            >
              OUR WORK
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-yellow-100 to-white mt-1.5">
                IN PICTURES
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm sm:text-base lg:text-lg font-semibold text-orange-100 mb-3 max-w-3xl mx-auto"
            >
              Showcasing Our Engineering Excellence & Quality Craftsmanship
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto mb-7 leading-relaxed font-normal"
            >
              Discover our journey of over 32 years, reflecting engineering
              expertise, precision-driven execution, and consistent quality
              standards that define our work across diverse operations.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3 justify-center mb-10"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none bg-white text-orange-600 font-semibold text-sm shadow-lg hover:bg-orange-50 transition-all"
              >
                <Phone size={15} />
                <span>Contact Us</span>
              </Link>

              <a
                href="#gallery"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none border border-white/40 bg-white/10 backdrop-blur-sm text-white font-semibold text-sm hover:bg-white/20 transition-all"
              >
                <ImageIcon size={15} />
                <span>View Gallery</span>
              </a>
            </motion.div>

            {/* Stats Grid */}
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

      {/* Video Section */}
      <section className="py-10 md:py-12 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <ScrollReveal direction="left" className="relative rounded-[5px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-gray-200/80 bg-black">
            <span className="absolute top-0 left-0 right-0 z-10 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
            <video
              ref={videoRef}
              className="w-full h-[320px] sm:h-[420px] md:h-[520px] object-cover"
              controls
              muted
              preload="metadata"
            >
              <source src="/VID-20260116-WA0000.mp4" type="video/mp4" />
              <p className="flex items-center justify-center h-full text-gray-500">
                Your browser does not support the video tag.
              </p>
            </video>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 pb-12 space-y-12 overflow-x-clip">
        {/* OUR TEAM Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              OUR{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                TEAM
              </span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base leading-relaxed font-normal">
              Our strength lies in our people. Meet the skilled engineers, technicians, and professionals who drive quality, safety, and precision in every project.
            </p>
          </motion.div>

          {/* Team Images Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {teamImages.map((team, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.55, delay: (index % 3) * 0.03, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative bg-white rounded-[5px] overflow-hidden border border-gray-200/80 hover:border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 cursor-pointer"
                onClick={() => openLightbox(team, index, true)}
              >
                <span className="absolute top-0 left-0 right-0 z-10 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={team.src}
                    alt={team.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' alignment-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3ETeam Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <span className="text-white text-xs sm:text-sm font-medium pr-2">{team.caption}</span>
                  <ZoomIn className="text-white shrink-0" size={18} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Team Description */}
          <ScrollReveal direction="right" className="bg-orange-50/60 rounded-[5px] overflow-hidden p-6 md:p-7 border border-orange-200/80 border-l-4 border-l-orange-500 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
              Unified Technical Workforce at Al Suwaidi Technical Centre
            </h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed text-center max-w-4xl mx-auto font-normal">
              A proud gathering of our skilled professionals across all departments standing at the heart of our facility. These images represents the strength, discipline, and teamwork behind Al Suwaidi Technical Centre's operations—driving precision engineering, fabrication, and mechanical services with commitment to quality and safety.
            </p>
          </ScrollReveal>
        </section>

        {/* OUR WORKSHOP Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.55, ease: SCROLL_EASE }}
            style={{ willChange: "transform, opacity" }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              OUR{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                WORKSHOP
              </span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base leading-relaxed font-normal">
              Our fully equipped workshop is designed to handle complex engineering, machining, fabrication, and repair works under one roof.
            </p>
          </motion.div>

          {/* Workshop Images Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {workshopImages.map((workshop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.55, delay: (index % 3) * 0.03, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative bg-white rounded-[5px] overflow-hidden border border-gray-200/80 hover:border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 cursor-pointer"
                onClick={() => openLightbox(workshop, index, false, true)}
              >
                <span className="absolute top-0 left-0 right-0 z-10 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={workshop.src}
                    alt={workshop.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' alignment-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3EWorkshop Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <span className="text-white text-xs sm:text-sm font-medium pr-2">{workshop.caption}</span>
                  <ZoomIn className="text-white shrink-0" size={18} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Workshop Description */}
          <ScrollReveal direction="left" className="bg-orange-50/60 rounded-[5px] overflow-hidden p-6 md:p-7 border border-orange-200/80 border-l-4 border-l-orange-500 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
              Our Workshop at Al Suwaidi Technical Centre
            </h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed text-center max-w-4xl mx-auto font-normal">
              A comprehensive view of our fully equipped workshop where engineering expertise meets advanced machinery. This facility houses dedicated sections for fabrication, precision machining, engine reconditioning, gear manufacturing, hydraulic systems, vehicle body building, and heavy equipment servicing. The workshop reflects our commitment to operational efficiency, safety standards, and quality workmanship—serving as the backbone of reliable, high-performance industrial and mechanical solutions delivered to our clients.
            </p>
          </ScrollReveal>
        </section>

        {/* OUR PROJECTS GALLERY */}
        <section id="gallery">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={bidirectionalViewport}
            transition={{ duration: 0.75, ease: SCROLL_EASE }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              OUR{" "}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                PROJECTS
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base font-normal">
              Our fully equipped workshop is designed to handle complex engineering, machining, fabrication, and repair works under one roof.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-none text-xs font-medium border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-orange-600 to-red-500 text-white border-transparent shadow-sm"
                      : "bg-white text-slate-600 border-gray-200 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={bidirectionalViewport}
                transition={{ duration: 0.55, delay: (index % 4) * 0.02, ease: SCROLL_EASE }}
                style={{ willChange: "transform, opacity" }}
                className="group relative bg-white rounded-[5px] overflow-hidden border border-gray-200/80 hover:border-orange-300 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 cursor-pointer"
                onClick={() => openLightbox(image, index)}
              >
                <span className="absolute top-0 left-0 right-0 z-10 h-1 bg-gradient-to-r from-orange-500 to-red-500" />
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' alignment-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3EProject Image%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="flex justify-between items-start">
                    <span className="px-2 py-0.5 bg-orange-600 text-white text-[11px] font-medium">
                      {image.category}
                    </span>
                    <ZoomIn className="text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="text-white text-sm font-semibold">{image.title}</h3>
                    {image.description && (
                      <p className="text-white/80 text-xs mt-0.5 line-clamp-2">{image.description}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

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
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 px-5 py-3 text-white flex items-center justify-between">
              <div className="min-w-0 pr-3">
                <h3 className="text-sm sm:text-base font-semibold truncate">
                  {selectedImage.title || selectedImage.caption}
                </h3>
                {(selectedImage.category || selectedImage.description) && (
                  <p className="text-xs text-orange-100 truncate">
                    {selectedImage.category
                      ? `${selectedImage.category}${selectedImage.description ? ` — ${selectedImage.description}` : ""}`
                      : selectedImage.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="p-1.5 bg-white/20 hover:bg-white/30 rounded-none transition cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Image + Arrows */}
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
                alt={selectedImage.title || selectedImage.caption}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
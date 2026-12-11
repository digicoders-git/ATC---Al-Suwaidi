import React, { useState, useEffect } from "react";
import {
  Award,
  ArrowRight,
  Phone,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  CheckCircle,
  ThumbsUp,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [playing, setPlaying] = useState(true);

  const heroSlides = [
    {
      id: 1,
      heading: "Steel Structure Specialists Since 1991",
      title: "Industrial Steel Structure Solutions",
      subtitle: "Built with Strength & Precision",
      description:
        "High-quality steel structures designed for warehouses, factories, and industrial buildings. Engineered for durability, safety, and long-term performance.",
      image: "/Slider1.jpeg",
    },
    {
      id: 2,
      heading: "Steel Structure Specialists Since 1991",
      title: "Advanced Steel Fabrication Work",
      subtitle: "Precision in Every Detail",
      description:
        "Professional steel fabrication including cutting, welding, and assembly, ensuring strong and reliable industrial construction.",
      image: "/Slider3.jpg",
    },
    {
      id: 3,
      heading: "Precision Gear Manufacturing Specialists",
      title: "Gear Manufacturing & Power Transmission Solutions",
      subtitle: "From Design to Execution",
      description:
        "High-precision gear milling and hobbing services engineered for smooth power transfer, accurate load distribution, and long-term mechanical reliability in industrial and heavy-duty applications.",
      image: "/Slider31.jpg",
    },
    {
      id: 4,
      heading: "Marine & Shipyard Engineering Specialists",
      title: "Marine, Shipyard & Heavy Equipment Engineering Services",
      subtitle: "From Design to Execution",
      description:
        "Specialized machining, repair, and engineering support for marine vessels and shipyard equipment, delivering durability, precision, and reliable performance in demanding marine environments",
      image: "/Slider4.jpg",
    },
    {
      id: 5,
      heading: "Special Purpose Vehicle Fabrication Experts",
      title: "Commercial Vehicle Body Building Solutions",
      subtitle: "From Design to Execution",
      description:
        "Custom-built tanker trucks and special purpose vehicle bodies engineered for durability, safety, and reliable performance in harsh desert and industrial operating conditions",
      image: "/dcxbcdbxchsxb.jpeg",
    },
  ];

  // Autoplay
  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [playing, heroSlides.length]);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);

  const prevSlide = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length,
    );

  return (
    <div style={{ fontFamily: "'Roboto', sans-serif" }}>
      {/* ================= HERO SLIDER ================= */}
      <section className="relative h-[78vh] mt-16 sm:mt-[72px] min-h-[540px] overflow-hidden bg-slate-900">
        {heroSlides.map((slide, index) => {
          const shouldLoad =
            index === 0 ||
            index === currentSlide ||
            index === (currentSlide + 1) % heroSlides.length ||
            index === (currentSlide - 1 + heroSlides.length) % heroSlides.length;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                currentSlide === index
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Background Image */}
              {shouldLoad && (
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding={index === 0 ? "sync" : "async"}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/55 to-black/40" />

            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 w-full">
                <div className="max-w-xl lg:max-w-2xl text-white">
                  <div
                    className={`transition-all duration-1000 ${
                      currentSlide === index
                        ? "translate-y-0 opacity-100"
                        : "translate-y-10 opacity-0"
                    }`}
                  >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-xs font-medium mb-4">
                      <Award size={14} />
                      {/* Steel Structure Specialists Since 1991 */}
                      {slide.heading}
                    </div>

                    {index === 0 ? (
                      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold mb-4 leading-tight">
                        {slide.title}
                      </h1>
                    ) : (
                      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold mb-4 leading-tight">
                        {slide.title}
                      </h2>
                    )}

                    <p className="text-sm sm:text-base md:text-[17px] text-gray-200 mb-6 leading-relaxed font-normal">
                      {slide.description}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href="#services"
                        className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-orange-600 to-red-500 rounded-lg text-xs sm:text-sm font-semibold hover:scale-105 transition"
                      >
                        VIEW SERVICES
                        <ArrowRight size={16} />
                      </a>

                      <a
                        href="tel:+97444601087"
                        className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-white/10 border border-white/30 rounded-lg text-xs sm:text-sm font-semibold hover:bg-white/20 transition"
                      >
                        <Phone size={16} />
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        })}

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex gap-3 z-20">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-3 rounded-full transition-all ${
                currentSlide === i ? "w-10 bg-orange-500" : "w-3 bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 rounded-full text-white z-20"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={nextSlide}
          className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 rounded-full text-white z-20"
        >
          <ChevronRight />
        </button>

        {/* Play / Pause */}
        <button
          onClick={() => setPlaying(!playing)}
          className="hidden md:block absolute top-4 right-4 p-3 bg-white/10 rounded-full text-white z-20"
        >
          {playing ? <Pause /> : <Play />}
        </button>
      </section>

      {/* ================= STATS BAR ================= */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {[
              {
                value: "3500+",
                label: "Projects Completed",
                icon: <CheckCircle className="text-green-400" />,
              },
              {
                value: "98%",
                label: "Client Satisfaction",
                icon: <ThumbsUp className="text-blue-400" />,
              },
              {
                value: "80+",
                label: "Team members",
                icon: <Users className="text-orange-400" />,
              },
              {
                value: "32+",
                label: "Years Experience",
                icon: <Award className="text-yellow-400" />,
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                  {item.icon}
                  <span className="text-2xl md:text-4xl font-bold text-white">
                    {item.value}
                  </span>
                </div>
                <span className="text-gray-300 text-sm md:text-base">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Slider;

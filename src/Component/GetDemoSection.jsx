import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ScrollReveal from "./ScrollReveal";

export default function GetDemoSection() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BASE_URL}/demo/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      if (response.ok) {
        toast.success(
          "Demo request submitted successfully! We will contact you soon.",
        );
        setFormData({ name: "", email: "", mobile: "", message: "" });
        setOpen(false);
      } else {
        toast.error("Failed to submit demo request. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting demo request:", error);
      toast.error("Error submitting request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div style={{ fontFamily: "'Roboto', sans-serif" }}>
      <section className="py-10 md:py-12 bg-gradient-to-r from-orange-600 via-orange-700 to-red-600 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-black/10 rounded-full blur-2xl pointer-events-none" />

        <ScrollReveal direction="left" className="max-w-3xl mx-auto px-6 relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2.5 tracking-tight">
            Experience Our Solution Live
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-orange-100 mb-5 max-w-2xl mx-auto leading-relaxed font-normal">
            Book a personalized demo and see how our platform can transform your
            workflow.
          </p>

          <button
            onClick={() => setOpen(true)}
            className="px-6 py-3 bg-white text-orange-600 font-semibold text-sm sm:text-base rounded-none shadow-lg hover:shadow-xl hover:scale-105 transition-all hover:bg-orange-50 cursor-pointer"
          >
            Get Demo
          </button>
        </ScrollReveal>
      </section>

      {open && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 min-h-screen"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-[5px] shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100 animate-in overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-orange-600 to-red-500 text-white p-6 rounded-none">
              <button
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 w-8 h-8 rounded-none bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
              <h3 className="text-xl md:text-2xl font-bold mb-1.5">Request a Demo</h3>
              <p className="text-orange-100 text-sm font-normal">
                Fill the details below and our team will contact you shortly.
              </p>
            </div>

            {/* Form */}
            <div className="p-6">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none text-sm"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none text-sm"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none text-sm"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all outline-none resize-none text-sm"
                    placeholder="Write your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 font-medium text-sm rounded-none shadow-lg transition-all transform cursor-pointer ${
                    isSubmitting
                      ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                      : "bg-gradient-to-r from-orange-600 to-red-500 text-white hover:from-orange-700 hover:to-red-600 hover:shadow-xl"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Submitting...
                    </div>
                  ) : (
                    "Submit Request"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={5000} theme="light" />

      <style>{`
        @keyframes animate-in {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(-10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-in {
          animation: animate-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, User, Loader2, AlertCircle, ArrowRight, BookOpen, Clock } from "lucide-react";
import { applySEO } from "../Component/SEOManager";
import ScrollReveal from "../Component/ScrollReveal";

const API_BASE = import.meta.env.VITE_BASE_URL || "http://localhost:3300";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`${API_BASE}/blog/get/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Blog nahi mila");
        return res.json();
      })
      .then((data) => {
        const item = data.data || data.blog || data;
        setBlog(item);
        if (item?.heading) {
          applySEO({
            title: `${item.heading} | Al Suwaidi Technical Center Qatar`,
            description: item.description?.slice(0, 160) || "Read this article from Al Suwaidi Technical Center.",
            keywords: "Al Suwaidi Blog, Engineering Qatar, Industrial News",
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const getImageUrl = (image) => {
    if (!image) return null;
    if (typeof image === "string") return image.startsWith("http") ? image : `${API_BASE}/${image.replace(/^\//, "")}`;
    if (image.path) return image.path;
    return null;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  // Loading
  if (loading) return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4 mt-16 sm:mt-[72px] bg-slate-50"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <Loader2 className="animate-spin text-orange-500" size={48} />
      <p className="text-gray-500 font-medium text-base">Article load ho raha hai...</p>
    </div>
  );

  // Error
  if (error) return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4 mt-16 sm:mt-[72px] bg-slate-50"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      <AlertCircle className="text-red-500" size={48} />
      <p className="text-gray-700 font-bold text-xl">Article nahi mila</p>
      <p className="text-gray-500 text-sm">{error}</p>
      <Link to="/blog" className="mt-3 inline-flex items-center gap-2 px-6 py-2.5 rounded-none bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium hover:shadow-lg transition">
        <ArrowLeft size={16} /> Back to Blog
      </Link>
    </div>
  );

  const imageUrl = getImageUrl(blog?.image);

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Roboto', sans-serif" }}>

      {/* HERO BANNER */}
      <section className="relative mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-black/10" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-16">
          {/* Back */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-white/15 backdrop-blur border border-white/25 text-white text-xs sm:text-sm font-medium hover:bg-white/25 transition mb-8"
          >
            <ArrowLeft size={15} /> Back to Blog
          </Link>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            {blog?.author && (
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur rounded-none px-3.5 py-1 border border-white/20">
                <div className="w-5 h-5 rounded-none bg-white/25 flex items-center justify-center">
                  <User size={11} className="text-white" />
                </div>
                <span className="text-white text-xs sm:text-sm font-medium">{blog.author}</span>
              </div>
            )}
            {blog?.createdAt && (
              <div className="flex items-center gap-1.5 text-orange-100 text-xs sm:text-sm">
                <Calendar size={13} />
                {formatDate(blog.createdAt)}
              </div>
            )}
            <div className="flex items-center gap-1.5 text-orange-100 text-xs sm:text-sm">
              <Clock size={13} />
              {Math.max(1, Math.ceil((blog?.description?.length || 0) / 1000))} min read
            </div>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
            {blog?.heading}
          </h1>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-14 overflow-x-clip">

        {/* Featured Image — overlapping hero */}
        {imageUrl && (
          <ScrollReveal direction="left" className="relative -mt-8 mb-8 rounded-[5px] overflow-hidden shadow-[0_12px_34px_rgba(0,0,0,0.16)] border-4 border-white">
            <img
              src={imageUrl}
              alt={blog?.heading}
              className="w-full h-64 md:h-[400px] object-cover"
              onError={(e) => { e.currentTarget.parentElement.style.display = "none"; }}
            />
          </ScrollReveal>
        )}

        {/* Article Card */}
        <ScrollReveal direction="right" className="bg-white rounded-[5px] shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-200/80 overflow-hidden">

          {/* Article header strip */}
          <div className="h-1 bg-gradient-to-r from-orange-500 to-red-500" />

          <div className="p-6 md:p-10">
            {/* Article label */}
            <div className="flex items-center gap-2 mb-5">
              <BookOpen className="text-orange-500" size={17} />
              <span className="text-orange-600 font-semibold text-xs uppercase tracking-wider">Article</span>
            </div>

            {/* Description / Body */}
            <div className="prose max-w-none">
              <p className="text-gray-700 text-base md:text-[17px] leading-relaxed whitespace-pre-line font-normal">
                {blog?.description}
              </p>
            </div>
          </div>

          {/* Author footer */}
          {blog?.author && (
            <div className="border-t border-slate-100 px-6 md:px-10 py-5 bg-slate-50 flex items-center gap-4">
              <div className="w-11 h-11 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md flex-shrink-0">
                <User size={18} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm sm:text-base">{blog.author}</p>
                <p className="text-xs sm:text-sm text-slate-500">Al Suwaidi Technical Centre</p>
              </div>
              {blog?.createdAt && (
                <span className="ml-auto text-xs text-slate-400 flex items-center gap-1">
                  <Calendar size={11} /> {formatDate(blog.createdAt)}
                </span>
              )}
            </div>
          )}
        </ScrollReveal>

        {/* CTA Banner */}
        <ScrollReveal direction="left" className="mt-10 bg-gradient-to-br from-orange-600 via-orange-700 to-red-600 rounded-[5px] p-8 text-center text-white relative overflow-hidden shadow-lg">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <h3 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">Ready to Work With Us?</h3>
          <p className="text-orange-100 mb-6 max-w-lg mx-auto text-sm md:text-base font-normal">
            Qatar's most trusted engineering partner — 32+ years of precision, quality and reliability.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-none bg-white text-orange-600 font-semibold hover:bg-orange-50 transition shadow-md text-sm"
            >
              Get a Free Quote <ArrowRight size={15} />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-none border border-white/40 text-white font-semibold hover:bg-white/10 transition text-sm"
            >
              <ArrowLeft size={15} /> More Articles
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}

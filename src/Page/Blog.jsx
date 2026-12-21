import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Search, Calendar, Loader2, AlertCircle,
  User, BookOpen
} from "lucide-react";
import ScrollReveal from "../Component/ScrollReveal";

const API_BASE = import.meta.env.VITE_BASE_URL || "http://localhost:3300";
const SORO_EMBED_URL =
  "https://app.trysoro.com/api/embed/4e08bfe8-12f6-42bc-a968-5c5ba1951166";

/* ─── MAIN BLOG PAGE ─── */
export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/blog/get`)
      .then((r) => { if (!r.ok) throw new Error("Failed to fetch data from server"); return r.json(); })
      .then((d) => { setBlogs(Array.isArray(d) ? d : d.data || d.blogs || []); setLoading(false); })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, []);

  // Load Soro embedded blog script whenever the /blog page mounts
  useEffect(() => {
    const container = document.getElementById("soro-blog");
    if (container) container.innerHTML = "";

    const existing = document.querySelector('script[data-soro-embed="true"]');
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.src = SORO_EMBED_URL;
    script.defer = true;
    script.dataset.soroEmbed = "true";
    document.body.appendChild(script);

    return () => {
      script.remove();
      if (container) container.innerHTML = "";
    };
  }, []);

  const getImageUrl = (image) => {
    if (!image) return null;
    if (typeof image === "string") return image.startsWith("http") ? image : `${API_BASE}/${image.replace(/^\//, "")}`;
    if (image.path) return image.path;
    return null;
  };

  const formatDate = (d) =>
    d ? new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "";

  const filtered = blogs.filter((b) =>
    b.heading?.toLowerCase().includes(search.toLowerCase()) ||
    b.description?.toLowerCase().includes(search.toLowerCase()) ||
    b.author?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "'Roboto', sans-serif" }}>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden mt-16 sm:mt-[72px] bg-gradient-to-br from-orange-600 via-orange-700 to-red-600">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-orange-400/25 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-red-500/25 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-black/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 lg:py-20 text-center text-white">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/15 backdrop-blur border border-white/25 text-xs font-semibold uppercase tracking-wider">
            <BookOpen size={14} /> KNOWLEDGE HUB
          </span>

          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            <span className="block bg-gradient-to-r from-white via-orange-100 to-white bg-clip-text text-transparent">
              Engineering Insights
            </span>
            <span className="block text-orange-100 mt-1.5 text-lg sm:text-2xl font-semibold">
              From Qatar's Most Trusted Technical Centre
            </span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-orange-100 leading-relaxed font-normal">
            Expert articles on fabrication, machining, vehicle engineering, marine services and more — straight from our workshop floor.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-lg mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
            <input
              type="text"
              placeholder="Search articles by title, author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-5 py-3.5 rounded-none bg-white text-gray-800 font-normal shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-300 text-sm"
            />
          </div>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="py-10 md:py-12 bg-gradient-to-br from-slate-50 to-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 md:px-8">

          {!loading && !error && (
            <ScrollReveal direction="left" className="text-center mb-8 md:mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Latest <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Articles</span>
              </h2>
              <div className="mt-2.5 w-14 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto" />
              <p className="mt-3 text-slate-500 text-sm font-normal">{filtered.length} article{filtered.length !== 1 ? "s" : ""} found</p>
            </ScrollReveal>
          )}

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader2 className="animate-spin text-orange-500" size={44} />
              <p className="text-gray-500 font-medium text-sm sm:text-base">Loading articles...</p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <AlertCircle className="text-red-500" size={44} />
              <p className="text-gray-700 font-semibold text-lg">Failed to load articles</p>
              <p className="text-gray-500 text-sm">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-2 px-6 py-2.5 rounded-none bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium hover:shadow-lg transition cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Blog Grid */}
          {!loading && !error && (
            <>
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-500 text-base font-medium bg-white border border-gray-200 p-8 shadow-sm">
                  {blogs.length === 0 ? "No articles published yet." : "No matching articles found."}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                  {filtered.map((blog, idx) => {
                    const imageUrl = getImageUrl(blog.image);
                    return (
                      <ScrollReveal
                        key={blog._id}
                        index={idx}
                        delay={(idx % 3) * 0.03}
                        as="article"
                        className="group relative bg-white rounded-[5px] overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-[border-color,box-shadow] duration-300 border border-gray-200/80 hover:border-orange-300 flex flex-col"
                      >
                        <span className="absolute top-0 left-0 right-0 z-10 h-1 bg-gradient-to-r from-orange-500 to-red-500" />

                        {/* Image */}
                        <div className="relative overflow-hidden h-52 bg-gradient-to-br from-orange-50 to-red-50 flex-shrink-0 border-b border-gray-100">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={blog.heading}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <BookOpen className="text-orange-300" size={40} />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                          {/* Author badge */}
                          {blog.author && (
                            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm rounded-none px-2.5 py-1 shadow-sm">
                              <div className="w-4 h-4 rounded-none bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                                <User size={9} className="text-white" />
                              </div>
                              <span className="text-xs font-medium text-gray-800">{blog.author}</span>
                            </div>
                          )}
                        </div>

                        {/* Card Content */}
                        <div className="p-5 md:p-6 flex flex-col flex-1">
                          {blog.createdAt && (
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-2">
                              <Calendar size={12} />
                              {formatDate(blog.createdAt)}
                            </div>
                          )}

                          <h2 className="text-base font-semibold text-slate-900 leading-snug mb-2 group-hover:text-orange-600 transition-colors line-clamp-2">
                            {blog.heading}
                          </h2>

                          <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3 flex-1 font-normal">
                            {blog.description}
                          </p>

                          <div className="border-t border-slate-100 pt-4 mt-auto">
                            <Link
                              to={`/blog/${blog._id}`}
                              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-none bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium hover:shadow-lg transition-all duration-200"
                            >
                              Read Full Article
                              <ArrowRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}

              {/* CTA */}
              <ScrollReveal direction="right" className="mt-12 bg-gradient-to-br from-orange-600 via-orange-700 to-red-600 rounded-[5px] p-8 md:p-10 text-center text-white relative overflow-hidden shadow-lg">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
                <h3 className="text-2xl md:text-3xl font-bold mb-2.5 tracking-tight">Ready to Start Your Project?</h3>
                <p className="text-orange-100 mb-6 max-w-xl mx-auto text-sm sm:text-base font-normal">
                  Al Suwaidi Technical Centre — 32+ years of engineering excellence in Qatar.
                </p>
                <Link
                  to="/get-quote"
                  className="inline-flex items-center gap-2.5 px-7 py-3 rounded-none bg-white text-orange-600 text-sm sm:text-base font-semibold shadow-lg hover:bg-orange-50 transition"
                >
                  Get a Free Quote <ArrowRight size={16} />
                </Link>
              </ScrollReveal>
            </>
          )}

          {/* Soro Online Articles Embed */}
          <div className="mt-12 pt-10 border-t border-slate-200">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                Featured <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Online Articles</span>
              </h2>
              <div className="mt-2.5 w-14 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 mx-auto" />
            </div>
            <div id="soro-blog"></div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { BookOpen, Search, X, ArrowRight, Clock } from 'lucide-react';
import { insightsList } from '@/data/blogsData';

const FILTER_CATS = [
  "All",
  "Income Tax",
  "GST Advisory",
  "Corporate Law",
  "Audit & Assurance",
  "Energy & Power",
  "Tax Advisory",
  "NRI Services",
  "Trademark & IP",
  "Business Compliance",
  "Pillar Pages"
];

const BLOG_IMAGES = [
  "/images/blogs/accounting-automobile-shock.jpg",
  "/images/blogs/accounting-energy-disruption.jpg",
  "/images/home/why-ethical.jpg",
  "/images/home/why-global.jpg",
  "/images/home/why-partnering.jpg",
  "/images/home/why-robust.jpg",
  "/images/home/why-tailored.jpg",
  "/images/service-income-tax.png",
  "/images/service-gst-advisory.png",
  "/images/service-corporate-law.png",
  "/why-card-advisory.png",
  "/why-card-industry.png",
  "/why-card-partnership.png",
  "/why-card-regulatory.png",
  "/why-card-technology.png",
  "/why-card-trackrecord.png",
  "/careers-why-join.png",
  "/team image.jpg",
];

const getBlogImage = (tag: string, slug: string, index: number = 0, heroImage?: string) => {
  if (heroImage) return heroImage;
  const lowerTag = tag.toLowerCase();
  if (lowerTag.includes("gst")) return "/images/service-gst-advisory.png";
  if (lowerTag.includes("tax")) return "/images/service-income-tax.png";
  return "/images/service-corporate-law.png";
};

export default function BlogHubPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(13);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = '/blog?subscribed=1';
  };

  // Helper matcher for category pills
  const matchesCategory = (postTag: string, filterCat: string) => {
    if (filterCat === "All") return true;
    if (filterCat === "Income Tax") return postTag === "Income Tax" || postTag === "Tax Advisory";
    if (filterCat === "GST Advisory") return postTag === "GST" || postTag === "GST Advisory";
    if (filterCat === "Corporate Law") return postTag === "Company Registration" || postTag === "Corporate Law" || postTag === "MCA Compliance";
    if (filterCat === "Audit & Assurance") return postTag === "Audit";
    if (filterCat === "Energy & Power") return postTag === "Energy" || postTag === "Chemicals";
    if (filterCat === "Tax Advisory") return postTag === "Tax Advisory";
    if (filterCat === "NRI Services") return postTag === "NRI Services";
    if (filterCat === "Trademark & IP") return postTag === "Trademark";
    if (filterCat === "Business Compliance") return postTag === "Business Compliance" || postTag === "MCA Compliance";
    if (filterCat === "Pillar Pages") return postTag === "Pillar Pages";
    return postTag.toLowerCase().includes(filterCat.toLowerCase());
  };

  const filteredBlogs = useMemo(() => {
    return insightsList.filter((post) => {
      const isMatched = matchesCategory(post.tag, selectedCategory);
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = !query ||
        post.title.toLowerCase().includes(query) ||
        post.desc.toLowerCase().includes(query) ||
        post.tag.toLowerCase().includes(query);
      return isMatched && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const isDefaultView = selectedCategory === "All" && !searchQuery.trim();

  // Top hero post for dark banner
  const topHeroPost = insightsList[0];

  // Grid distribution for "Latest stories"
  const heroLeftPost = filteredBlogs[0];
  const heroRightPosts = filteredBlogs.slice(1, 3);
  const middleTwoColPosts = filteredBlogs.slice(3, 7);
  const bottomThreeColPosts = filteredBlogs.slice(7, visibleCount);

  return (
    <div className="bg-[#fcfcfd] min-h-screen text-slate-900 font-sans pb-0" suppressHydrationWarning>

      {/* ── TOP HERO BANNER (Matching Screenshot Design) ── */}
      <section className="bg-[#0B1E36] text-white pt-28 sm:pt-32 pb-16 sm:pb-20 px-6 overflow-hidden relative min-h-[420px] flex items-center">
        {/* Background Image of Top Hero Post */}
        {topHeroPost && (
          <div className="absolute inset-0 z-0">
            <Image
              src={topHeroPost.heroImage || getBlogImage(topHeroPost.tag, topHeroPost.slug, 1, topHeroPost.heroImage)}
              alt={topHeroPost.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-40"
            />
            {/* Gradient Scrim for exact legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36] via-[#0B1E36]/90 to-[#0B1E36]/60" />
          </div>
        )}

        {/* Ambient Glows */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/25 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/20 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          {topHeroPost && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Category Pill + Date + Large Title */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-wider">
                    {topHeroPost.tag || "BUSINESS COMPLIANCE"}
                  </span>
                  <span className="text-white/40 text-xs">•</span>
                  <span className="text-slate-300 text-xs sm:text-sm font-light">
                    {topHeroPost.date}
                  </span>
                  <span className="text-white/40 text-xs">•</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-300 text-xs sm:text-sm font-light">
                    <Clock className="w-3.5 h-3.5 text-white/80" />
                    <span>{topHeroPost.readingTime || "5 min read"}</span>
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-[1.12]">
                  <Link href={`/blog/${topHeroPost.slug}`} className="hover:text-blue-100 transition-colors">
                    {topHeroPost.title.includes(':') ? (
                      <>
                        <span className="font-bold">{topHeroPost.title.substring(0, topHeroPost.title.indexOf(':') + 1)}</span>{' '}
                        <span className="font-normal italic text-white">{topHeroPost.title.substring(topHeroPost.title.indexOf(':') + 1).trim()}</span>
                      </>
                    ) : (
                      <span className="font-bold">{topHeroPost.title}</span>
                    )}
                  </Link>
                </h1>
              </div>

              {/* Right Column: Description + Divider Line + Author Card */}
              <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 space-y-6">
                <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                  {topHeroPost.desc}
                </p>

                <div className="w-full h-[1px] bg-white/15" />

                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full overflow-hidden border border-white/30 shrink-0">
                    <Image
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60"
                      alt={topHeroPost.author || "CA. Rahul B. Kavale"}
                      width={44}
                      height={44}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                      ARTICLE WRITTEN BY
                    </span>
                    <span className="text-sm font-bold text-white block leading-tight">
                      {topHeroPost.author || "CA. Rahul B. Kavale"}
                    </span>
                    <span className="text-xs text-slate-300 font-light block mt-0.5">
                      Founder &amp; Managing Partner
                    </span>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </section>

      {/* ── BREADCRUMB STRIP BAR WITH SEARCH INPUT IN THE SAME LINE ── */}
      <div className="py-3.5 border-b border-slate-200/80 bg-slate-50/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Breadcrumb items={[{ label: 'Blog & Insights' }]} plain />

          {/* Search Bar in the same line */}
          <div className="relative w-full sm:w-80 flex-shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm border border-slate-200 rounded-full bg-white text-slate-900 shadow-2xs placeholder-slate-400 focus:outline-none focus:border-[#2251ff] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── HORIZONTAL CATEGORY FILTER STRIP (Pills Only) ── */}
      <div className="border-b border-slate-200/60 bg-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2 sm:gap-2.5 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none]">
          {FILTER_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(13);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0B1E36] text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── LATEST STORIES SECTION (Full Width Grid) ── */}
      <section id="latest-stories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="space-y-8">
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 rounded-3xl border border-dashed border-slate-300 max-w-lg mx-auto bg-white p-8">
            <BookOpen size={40} className="mx-auto mb-3 text-slate-400" />
            <h3 className="text-base font-bold text-slate-900">No Stories Found</h3>
            <p className="text-xs text-slate-500 mt-1">We couldn&apos;t find any articles matching &quot;{searchQuery}&quot;.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 px-5 py-2 text-xs font-semibold rounded-full bg-slate-900 text-white hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Clear Search Filters
            </button>
          </div>
        ) : isDefaultView ? (
          <>
            {/* ── 1. HERO ROW (Large left card + 2 right stacked cards) ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

              {/* Left Large Card (Cols 1-7) */}
              {heroLeftPost && (
                <article className="lg:col-span-7 group flex flex-col cursor-pointer">
                  <Link href={`/blog/${heroLeftPost.slug}`} className="block">
                    <div className="relative w-full aspect-[16/9] max-h-64 sm:max-h-72 rounded-none overflow-hidden bg-slate-100 shadow-xs">
                      <Image
                        src={getBlogImage(heroLeftPost.tag, heroLeftPost.slug, 0, heroLeftPost.heroImage)}
                        alt={heroLeftPost.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    </div>
                    <div className="mt-2.5">
                      <h3 className="text-lg sm:text-xl font-bold font-serif text-slate-900 group-hover:text-[#1A3355] transition-colors leading-snug tracking-tight">
                        {heroLeftPost.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-normal mt-1 flex items-center gap-1.5">
                        <span>{heroLeftPost.date}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{heroLeftPost.readingTime || "5 min read"}</span>
                        </span>
                      </p>
                    </div>
                  </Link>
                </article>
              )}

              {/* Right Stacked 2 Cards (Cols 8-12) */}
              <div className="lg:col-span-5 flex flex-col space-y-4">
                {heroRightPosts.map((post, idx) => (
                  <article key={post.slug} className="group flex flex-col cursor-pointer">
                    <Link href={`/blog/${post.slug}`} className="block">
                      <div className="relative w-full aspect-[16/8.5] h-24 sm:h-28 rounded-none overflow-hidden bg-slate-100 shadow-xs">
                        <Image
                          src={getBlogImage(post.tag, post.slug, idx + 1, post.heroImage)}
                          alt={post.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                      </div>
                      <div className="mt-1.5">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#1A3355] transition-colors leading-snug line-clamp-2 tracking-tight">
                          {post.title}
                        </h3>
                        <p className="text-[10px] text-slate-500 font-normal mt-0.5 flex items-center gap-1.5">
                          <span>{post.date}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5 text-slate-400" />
                            <span>{post.readingTime || "5 min read"}</span>
                          </span>
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>

            </div>


            {/* ── 2. MIDDLE 2-COLUMN GRID (2 Cards per Row) ── */}
            {middleTwoColPosts.length > 0 && (
              <div className="pt-6 mt-8 border-t border-slate-200/60">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {middleTwoColPosts.map((post, idx) => (
                    <article key={post.slug} className="group flex flex-col cursor-pointer">
                      <Link href={`/blog/${post.slug}`} className="block">
                        <div className="relative w-full aspect-[16/9] max-h-48 sm:max-h-56 rounded-none overflow-hidden bg-slate-100 shadow-xs">
                          <Image
                            src={getBlogImage(post.tag, post.slug, idx + 3, post.heroImage)}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover group-hover:scale-103 transition-transform duration-500"
                          />
                        </div>
                        <div className="mt-2.5">
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#1A3355] transition-colors leading-snug line-clamp-2 tracking-tight">
                            {post.title}
                          </h3>
                          <p className="text-xs text-slate-500 font-normal mt-1 flex items-center gap-1.5">
                            <span>{post.date}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              <span>{post.readingTime || "5 min read"}</span>
                            </span>
                          </p>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}


            {/* ── 3. BOTTOM 3-COLUMN GRID (3 Cards per Row) ── */}
            {bottomThreeColPosts.length > 0 && (
              <div className="pt-6 mt-8 border-t border-slate-200/60">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                  {bottomThreeColPosts.map((post, idx) => (
                    <article key={post.slug} className="group flex flex-col cursor-pointer">
                      <Link href={`/blog/${post.slug}`} className="block">
                        <div className="relative w-full aspect-[16/9] max-h-44 sm:max-h-48 rounded-none overflow-hidden bg-slate-100 shadow-xs">
                          <Image
                            src={getBlogImage(post.tag, post.slug, idx + 5, post.heroImage)}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover group-hover:scale-103 transition-transform duration-500"
                          />
                        </div>
                        <div className="mt-2.5">
                          <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#1A3355] transition-colors leading-snug line-clamp-2 tracking-tight">
                            {post.title}
                          </h3>
                          <p className="text-[11px] text-slate-500 font-normal mt-1 flex items-center gap-1.5">
                            <span>{post.date}</span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400" />
                              <span>{post.readingTime || "5 min read"}</span>
                            </span>
                          </p>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          /* ── SEARCH / FILTER ACTIVE GRID VIEW ── */
          <div>
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Showing {filteredBlogs.length} results
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredBlogs.slice(0, visibleCount).map((post, idx) => (
                <article key={post.slug} className="group flex flex-col cursor-pointer">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="relative w-full aspect-[16/9] max-h-44 sm:max-h-48 rounded-none overflow-hidden bg-slate-100 shadow-xs">
                      <Image
                        src={getBlogImage(post.tag, post.slug, idx, post.heroImage)}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    </div>
                    <div className="mt-2.5">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#0B1E36] mb-1">
                        {post.tag}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#1A3355] transition-colors leading-snug line-clamp-2 tracking-tight">
                        {post.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-normal mt-1 flex items-center gap-1.5">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{post.readingTime || "5 min read"}</span>
                        </span>
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Load More Button */}
        {filteredBlogs.length > visibleCount && (
          <div className="text-center pt-8">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="inline-flex items-center justify-center px-6 py-2 rounded-full border border-slate-300/90 hover:border-slate-900 bg-white hover:bg-slate-900 text-slate-800 hover:text-white text-xs sm:text-sm font-medium transition-all shadow-2xs cursor-pointer"
            >
              Load more
            </button>
          </div>
        )}

        </div>
      </section>

      {/* ── NEWSLETTER STRIP (With Blue Ambient Gradient Clouds) ── */}
      <section className="bg-[#0B1E36] text-white py-16 relative overflow-hidden border-t border-white/15">
        {/* Blue Ambient Gradient Clouds */}
        <div className="absolute -top-24 -left-20 w-[500px] h-[500px] bg-blue-600/35 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[450px] h-[450px] bg-indigo-500/30 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] bg-sky-500/25 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Insights, every month — <em className="italic font-normal text-[#3b82f6]">direct to your inbox.</em>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-light">
            Partner viewpoints on tax, audit, advisory and compliance — practical guidance and executive briefs.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="you@company.com"
              required
              className="flex-grow px-5 py-3 rounded-full text-xs bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-white"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-[#2251ff] hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md hover:shadow-blue-500/30"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}

export { insightsList };

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, ArrowRight, Clock } from 'lucide-react';
import { insightsList } from '@/data/blogsData';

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
];

const getBlogImage = (tag: string, slug: string, index: number = 0, heroImage?: string) => {
  if (heroImage) return heroImage;
  if (slug === "accounting-automobile-shock") return "/images/blogs/accounting-automobile-shock.jpg";
  if (slug === "accounting-energy-disruption") return "/images/blogs/accounting-energy-disruption.jpg";
  if (slug === "gulf-energy-fourth-oil-shock") return "/images/blogs/accounting-energy-disruption.jpg";

  const lowerTag = tag.toLowerCase();
  const lowerSlug = slug.toLowerCase();

  if (lowerTag.includes("gst") || lowerSlug.includes("gst")) return "/images/service-gst-advisory.png";
  if (lowerTag.includes("tax") || lowerSlug.includes("tax") || lowerSlug.includes("itr")) return "/images/service-income-tax.png";
  if (lowerTag.includes("company") || lowerTag.includes("mca") || lowerSlug.includes("company") || lowerSlug.includes("corporate") || lowerSlug.includes("llp")) return "/images/service-corporate-law.png";
  if (lowerTag.includes("audit") || lowerSlug.includes("audit")) return "/why-card-trackrecord.png";

  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash << 5) - hash + slug.charCodeAt(i);
    hash |= 0;
  }
  const imgIdx = Math.abs(hash + index) % BLOG_IMAGES.length;
  return BLOG_IMAGES[imgIdx];
};

export default function BlogsSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/blog?search=${encodeURIComponent(searchQuery.trim())}`;
    } else {
      window.location.href = '/blog';
    }
  };

  const featuredLeft = insightsList[0];
  const featuredRight = insightsList.slice(1, 3);
  const middleTwoCol = insightsList.slice(3, 5);
  const bottomThreeCol = insightsList.slice(5, 8);

  return (
    <section id="news" className="bg-[#fcfcfd] py-14 sm:py-20 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header (Prominent Latest Blogs Title + Description + Search Bar) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-10 border-b border-slate-200/80">

          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight">
              Latest <span className="relative inline-block"><em className="text-[#2251ff]">Blogs</em></span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 font-sans max-w-2xl leading-relaxed">
              Expert perspectives on tax regulations, compliance, corporate law, and financial growth.
            </p>
          </div>

          {/* Right Search Input Box */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80 flex-shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 text-sm border border-slate-200 rounded-xl bg-white text-slate-900 shadow-sm placeholder-slate-400 focus:outline-none focus:border-[#2251ff] focus:ring-2 focus:ring-[#2251ff]/10 transition-all"
            />
          </form>

        </div>

        {/* Hero Grid matching reference layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Left Column - Large Featured Card (Cols 1-7) */}
          {featuredLeft && (
            <article className="lg:col-span-7 group flex flex-col cursor-pointer">
              <Link href={`/blog/${featuredLeft.slug}`} className="block">
                <div className="relative w-full aspect-[16/9] max-h-80 sm:max-h-96 rounded-none overflow-hidden bg-slate-100 shadow-sm">
                  <Image
                    src={getBlogImage(featuredLeft.tag, featuredLeft.slug, 0, featuredLeft.heroImage)}
                    alt={featuredLeft.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-slate-900 group-hover:text-[#2251ff] transition-colors leading-snug tracking-tight">
                    {featuredLeft.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2 flex items-center gap-2">
                    <span>{featuredLeft.date}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{featuredLeft.readingTime || "5 min read"}</span>
                    </span>
                  </p>
                </div>
              </Link>
            </article>
          )}

          {/* Right Column - 2 Stacked Cards (Cols 8-12) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {featuredRight.map((post, idx) => (
              <article key={post.slug} className="group flex flex-col cursor-pointer">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="relative w-full aspect-[16/8.5] h-32 sm:h-36 rounded-none overflow-hidden bg-slate-100 shadow-sm">
                    <Image
                      src={getBlogImage(post.tag, post.slug, idx + 1, post.heroImage)}
                      alt={post.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>
                  <div className="mt-2.5">
                    <h3 className="text-base sm:text-lg font-bold font-serif text-slate-900 group-hover:text-[#2251ff] transition-colors leading-snug line-clamp-2 tracking-tight">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1 flex items-center gap-1.5">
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

        {/* 2-Column Grid Row Below Hero Section */}
        {middleTwoCol.length > 0 && (
          <div className="pt-8 mt-10 border-t border-slate-200/60">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {middleTwoCol.map((post, idx) => (
                <article key={post.slug} className="group flex flex-col cursor-pointer">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="relative w-full aspect-[16/9] max-h-56 sm:max-h-64 rounded-none overflow-hidden bg-slate-100 shadow-sm">
                      <Image
                        src={getBlogImage(post.tag, post.slug, idx + 3, post.heroImage)}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    </div>
                    <div className="mt-3">
                      <h3 className="text-lg sm:text-xl font-bold font-serif text-slate-900 group-hover:text-[#2251ff] transition-colors leading-snug line-clamp-2 tracking-tight">
                        {post.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1.5 flex items-center gap-1.5">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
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

        {/* 3-Column Grid Row Below the 2-Column Row */}
        {bottomThreeCol.length > 0 && (
          <div className="pt-8 mt-10 border-t border-slate-200/60">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {bottomThreeCol.map((post, idx) => (
                <article key={post.slug} className="group flex flex-col cursor-pointer">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="relative w-full aspect-[16/9] max-h-50 sm:max-h-56 rounded-none overflow-hidden bg-slate-100 shadow-sm">
                      <Image
                        src={getBlogImage(post.tag, post.slug, idx + 5, post.heroImage)}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    </div>
                    <div className="mt-3">
                      <h3 className="text-base sm:text-lg font-bold font-serif text-slate-900 group-hover:text-[#2251ff] transition-colors leading-snug line-clamp-2 tracking-tight">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-1.5 flex items-center gap-1.5">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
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

        {/* Load More CTA Button */}
        <div className="text-center pt-10">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-slate-300 hover:border-[#2251ff] bg-white hover:bg-[#2251ff] text-slate-800 hover:text-white text-sm font-semibold transition-all shadow-sm"
          >
            Load more
          </Link>
        </div>

      </div>
    </section>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import { getStoreData, BlogPost } from '@/utils/store';
import { ShineBorder } from '@/components/ui/ShineBorder';

export default function InsightsSection() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Tax Updates',
    'GST',
    'Compliance',
    'Finance',
    'Startup Advisory',
    'Industry Trends'
  ];

  const fetchBlogs = () => {
    setBlogs(getStoreData.blogs());
  };

  useEffect(() => {
    fetchBlogs();
    window.addEventListener('db-updated', fetchBlogs);
    return () => window.removeEventListener('db-updated', fetchBlogs);
  }, []);

  const filteredBlogs = activeCategory === 'All'
    ? blogs
    : blogs.filter(post => post.category === activeCategory);

  return (
    <section id="insights" className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent-dark">Publications & News</span>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mt-2">
              Insights & Advisory Updates
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-2">
              Read up-to-date compliance updates, taxation amendments, and regulatory shifts authored by our partners.
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex border-b border-slate-200 overflow-x-auto pb-4 gap-2 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg border whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-primary text-white border-primary shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Post Cards Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredBlogs.map((post) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white border border-slate-200/60 rounded-2xl overflow-hidden flex flex-col justify-between hover-gold-glow shadow-sm hover:shadow-lg"
                >
                  <ShineBorder duration={10} />
                  <div>
                    {/* Featured Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 bg-primary text-white text-sm font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                        {post.category}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-4 text-sm text-slate-400 font-semibold uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} /> {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen size={12} /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-base md:text-lg font-bold text-primary font-serif leading-snug hover:text-accent transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-slate-500 text-sm md:text-sm leading-relaxed line-clamp-3">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  {/* Footer & Author */}
                  <div className="p-6 pt-0 border-t border-slate-100 mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center text-primary-dark">
                        <User size={14} />
                      </div>
                      <div>
                        <span className="block text-sm font-bold text-slate-800 leading-none">{post.author}</span>
                        <span className="block text-sm text-slate-400 uppercase font-semibold mt-0.5">Author</span>
                      </div>
                    </div>

                    <button className="text-primary hover:text-accent font-bold text-sm uppercase flex items-center gap-1 transition-colors cursor-pointer group">
                      Read Post <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 border border-slate-200/50 rounded-2xl">
            <p className="text-slate-500 text-sm">No articles found in this category.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="text-accent hover:underline text-sm font-bold mt-2 uppercase cursor-pointer"
            >
              Show all articles
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

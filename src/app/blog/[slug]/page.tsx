import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Share2, MapPin, ExternalLink, ChevronDown } from 'lucide-react';
import { blogsContent, insightsList } from '@/data/blogsData';
import BlogInteractivity from '@/components/BlogInteractivity';
import BlogNewsletterForm from '@/components/BlogNewsletterForm';
import CtaSupportBanner from '@/components/CtaSupportBanner';
import { Backlight } from '@/components/ui/Backlight';
import { absoluteUrl, buildMetadata, toIsoDate } from '@/lib/seo';

interface BlogPostProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(blogsContent).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogsContent[resolvedParams.slug];

  if (!post) {
    return buildMetadata({
      title: 'Insight Article | Rahul B. Kavale & Co.',
      description: 'The requested insight article could not be found.',
      path: '/blog',
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${post.title} | Rahul B. Kavale & Co.`,
    description: post.summary,
    path: `/blog/${post.slug}`,
    image: getBlogImage(post.tag, post.slug, 0, post.heroImage),
    type: 'article',
    keywords: [post.tag, post.title, `${post.tag} article`],
  });
}

const slugify = (text: string) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
};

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
  const lowerTag = tag.toLowerCase();
  if (lowerTag.includes("gst")) return "/images/service-gst-advisory.png";
  if (lowerTag.includes("tax")) return "/images/service-income-tax.png";
  return "/images/service-corporate-law.png";
};

const getTopicSubhead = (tag: string): string => {
  const lowerTag = tag.toLowerCase();
  if (lowerTag.includes("tax") || lowerTag.includes("itr")) return "Individual & Corporate Direct Tax Compliance";
  if (lowerTag.includes("gst")) return "Indirect Tax Filing & GSTR Reconciliation";
  if (lowerTag.includes("audit")) return "Statutory, Bank & Internal Audit Advisory";
  if (lowerTag.includes("corporate") || lowerTag.includes("mca") || lowerTag.includes("company")) return "MCA Regulatory & Secretarial Compliance";
  if (lowerTag.includes("startup") || lowerTag.includes("business")) return "Incorporation & DPIIT Regulatory Advisory";
  return `Professional ${tag} & Compliance Guidance`;
};

const getAuthorAvatar = (authorName: string) => {
  if (authorName.includes("Akshay Purandare")) {
    return "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80";
  }
  if (authorName.includes("Akhilesh Joshi")) {
    return "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80";
  }
  if (authorName.includes("Rahul B. Kavale")) {
    return "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80";
  }
  return "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80";
};

const getAuthorBio = (authorName: string) => {
  if (authorName.includes("Akshay Purandare")) {
    return "Akshay leads the firm’s IPO assurance and ESG assurance work across listed energy, chemicals and infrastructure clients.";
  }
  if (authorName.includes("Akhilesh Joshi")) {
    return "Akhilesh has over 12 years of core audit and corporate finance advisory experience, guiding domestic IPO campaigns.";
  }
  if (authorName.includes("Rahul B. Kavale")) {
    return "Rahul is the founder and managing partner of Rahul B. Kavale & Co., specializing in corporate tax planning, international taxation, and business restructuring advisories.";
  }
  return "Deepak specializes in statutory auditing, bank compliance operations, cooperative audits, and comprehensive GST assessment advisory.";
};

const getAuthorRole = (authorName: string) => {
  if (authorName.includes("Akshay Purandare")) {
    return "Partner: Assurance, IPO & ESG Assurance";
  }
  if (authorName.includes("Akhilesh Joshi")) {
    return "Director: Assurance & IPO Services";
  }
  if (authorName.includes("Rahul B. Kavale")) {
    return "Founder & Managing Partner";
  }
  return "Senior Partner: Audit & GST Compliance";
};

const formatInlineText = (text: string) => {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong className="font-bold text-slate-900">$1</strong>');
};

const formatParagraph = (text: string, inlineNoMargin = false) => {
  let html = text;
  
  // Convert markdown bold **text** to <strong>text</strong>
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong className="font-bold text-slate-900">$1</strong>');
  
  // Parse lines for bullet lists, headings, tables, and paragraphs
  const lines = html.split('\n');
  let result = '';
  let inList = false;
  let inTable = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    if (trimmed.startsWith('# ')) {
      if (inList) { result += '</ul>'; inList = false; }
      if (inTable) { result += '</tbody></table></div>'; inTable = false; }
      const headerText = trimmed.replace('# ', '');
      const id = slugify(headerText);
      result += `<h2 id="${id}" className="text-xl sm:text-2xl font-bold uppercase text-slate-900 mt-10 mb-4 tracking-wider border-b border-slate-200 pb-2">${headerText}</h2>`;
    } else if (trimmed.startsWith('## ')) {
      if (inList) { result += '</ul>'; inList = false; }
      if (inTable) { result += '</tbody></table></div>'; inTable = false; }
      const headerText = trimmed.replace('## ', '');
      const cleanText = headerText.replace(/^\d+\.\s*/, '');
      const id = slugify(cleanText);
      result += `<h2 id="${id}" className="text-lg sm:text-xl font-bold uppercase text-slate-900 mt-8 mb-3 tracking-wider">${headerText}</h2>`;
    } else if (trimmed.startsWith('### ')) {
      if (inList) { result += '</ul>'; inList = false; }
      if (inTable) { result += '</tbody></table></div>'; inTable = false; }
      const headerText = trimmed.replace('### ', '');
      const cleanText = headerText.replace(/^\d+\.\s*/, '');
      const id = slugify(cleanText);
      result += `<h3 id="${id}" className="text-base sm:text-lg font-bold uppercase text-slate-900 mt-6 mb-2 tracking-wide">${headerText}</h3>`;
    } else if (trimmed.startsWith('•') || trimmed.startsWith('- ')) {
      if (inTable) { result += '</tbody></table></div>'; inTable = false; }
      if (!inList) {
        result += '<ul className="list-disc pl-5 space-y-2 text-slate-700 my-4">';
        inList = true;
      }
      const itemText = trimmed.replace(/^[-•\s\u00A0]+/, '');
      result += `<li>${itemText}</li>`;
    } else if (trimmed.startsWith('|')) {
      if (inList) { result += '</ul>'; inList = false; }
      if (trimmed.includes('---')) continue; // Skip header divider
      const cells = trimmed.split('|').filter(c => c.trim().length > 0).map(c => c.trim());
      if (!inTable) {
        result += '<div className="overflow-x-auto my-6"><table className="w-full text-left border-collapse border border-slate-200 text-sm"><thead><tr className="bg-slate-50">';
        cells.forEach(c => { result += `<th className="p-3 border border-slate-200 font-bold text-slate-900">${c}</th>`; });
        result += '</tr></thead><tbody>';
        inTable = true;
      } else {
        result += '<tr className="border-b border-slate-200 hover:bg-slate-50/50">';
        cells.forEach(c => { result += `<td className="p-3 border border-slate-200 text-slate-700">${c}</td>`; });
        result += '</tr>';
      }
    } else {
      if (inList) { result += '</ul>'; inList = false; }
      if (inTable) { result += '</tbody></table></div>'; inTable = false; }
      if (trimmed.length > 0) {
        const marginClass = (inlineNoMargin && i === 0) ? 'mt-0 mb-4' : 'my-4';
        result += `<p className="text-slate-700 leading-relaxed ${marginClass}">${line}</p>`;
      }
    }
  }
  
  if (inList) result += '</ul>';
  if (inTable) result += '</tbody></table></div>';

  return result;
};

export default async function BlogPostReaderPage({ params }: BlogPostProps) {
  const resolvedParams = await params;
  const post = blogsContent[resolvedParams.slug];

  if (!post) {
    notFound();
  }

  const publishedAt = toIsoDate(post.date);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.summary,
    datePublished: publishedAt,
    dateModified: publishedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    image: [absoluteUrl(getBlogImage(post.tag, post.slug, 0, post.heroImage))],
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    publisher: {
      '@type': 'Organization',
      name: 'Rahul B. Kavale & Co.',
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/ca-logo.png'),
      },
    },
  };

  // Find all headers in post.body to generate TOC entries dynamically
  const tocEntries: { id: string; text: string; num: string }[] = [];
  let headerIndex = 0;
  
  post.body.forEach((para) => {
    const lines = para.split('\n');
    lines.forEach((line) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('### ')) {
        headerIndex++;
        const text = trimmed.replace('### ', '');
        const cleanText = text.replace(/^\d+\.\s*/, '');
        const num = String(headerIndex).padStart(2, '0');
        tocEntries.push({
          id: slugify(cleanText),
          text: cleanText,
          num
        });
      } else if (trimmed.startsWith('Other Aspects') || trimmed.startsWith('Closing Observation')) {
        headerIndex++;
        const num = String(headerIndex).padStart(2, '0');
        tocEntries.push({
          id: slugify(trimmed),
          text: trimmed,
          num
        });
      }
    });
  });

  // More from author
  const moreFromAuthor = insightsList
    .filter((p) => p.author === post.author && p.slug !== post.slug)
    .slice(0, 3);

  // Related posts from same tag
  const relatedPosts = insightsList
    .filter((p) => p.tag === post.tag && p.slug !== post.slug)
    .slice(0, 4);

  if (relatedPosts.length < 4) {
    const otherPosts = insightsList.filter((p) => p.slug !== post.slug && !relatedPosts.some(r => r.slug === p.slug));
    relatedPosts.push(...otherPosts.slice(0, 4 - relatedPosts.length));
  }

  // Next article for footer navigation
  const currentIndex = insightsList.findIndex((p) => p.slug === post.slug);
  const nextPost = insightsList[(currentIndex + 1) % insightsList.length];

  return (
    <div className="bg-[#fcfcfd] min-h-screen text-slate-900 font-sans pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Share rail — global fixed position (desktop only) */}
      <BlogInteractivity
        slug={post.slug}
        title={post.title}
        tocEntries={tocEntries}
        shareOnly
      />

      {/* ── 1. TOP HERO BANNER (Ink Navy #0B1E36 with Ambient Gradient Clouds & Background Image) ── */}
      <section className="bg-[#0B1E36] text-white pt-20 sm:pt-24 pb-14 sm:pb-16 px-6 overflow-hidden relative">
        {/* Full background image of the blog post */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <Image
            src={getBlogImage(post.tag, post.slug, 0, post.heroImage)}
            alt={post.heroImageAlt || post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center sm:object-right opacity-65 scale-105 transition-all duration-300"
          />
          {/* Subtle dark gradient scrim so left-aligned text is 100% readable while background image is clearly visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36] via-[#0B1E36]/80 sm:via-[#0B1E36]/65 to-[#0B1E36]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E36] via-transparent to-[#0B1E36]/50" />
        </div>

        {/* Soft Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/25 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/15 rounded-full blur-[110px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column (Cols 1-7): Tag Pill, Date + Giant Title */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-wider">
                  {post.tag}
                </span>
                <span className="text-white/40 text-xs">•</span>
                <span className="text-slate-300 text-xs sm:text-sm font-light">
                  {post.date}
                </span>
                <span className="text-white/40 text-xs">•</span>
                <span className="inline-flex items-center gap-1.5 text-slate-300 text-xs sm:text-sm font-light">
                  <Clock className="w-3.5 h-3.5 text-white/80" />
                  <span>{post.readingTime || "5 min read"}</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-[1.12]" itemProp="headline">
                {post.title.includes(':') ? (
                  <>
                    <span className="font-bold">{post.title.substring(0, post.title.indexOf(':') + 1)}</span>{' '}
                    <span className="font-normal italic text-white">{post.title.substring(post.title.indexOf(':') + 1).trim()}</span>
                  </>
                ) : (
                  <span className="font-bold">{post.title}</span>
                )}
              </h1>
            </div>

            {/* Right Column (Cols 8-12): Vertical Line + Summary Lede + Horizontal Divider + Author Card */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 space-y-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-white/15">
              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                {post.summary}
              </p>

              <div className="w-full h-[1px] bg-white/15" />

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full overflow-hidden border border-white/30 shrink-0 shadow-xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getAuthorAvatar(post.author)}
                    alt={post.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-white/60 block">
                    ARTICLE WRITTEN BY
                  </span>
                  <Link href="/about-us/leadership" className="font-bold text-white hover:text-blue-300 transition-colors text-xs sm:text-sm block">
                    Written by {post.author.includes('Rahul') ? 'CA Rahul B. Kavale, FCA, DISA' : post.author}
                  </Link>
                  <span className="text-[11px] text-white/75 block">
                    {getAuthorRole(post.author)}
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── BREADCRUMB STRIP BAR ── */}
      <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: post.tag }]} />

      {/* ── 3. BODY CONTENT & WIREFRAME SIDEBAR ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* ── LEFT SIDEBAR (Cols 1-3 on desktop, bottom order on mobile) ── */}
          <aside className="lg:col-span-3 space-y-6 text-left lg:sticky lg:top-28 order-2 lg:order-1 pt-8 lg:pt-0 border-t lg:border-t-0 border-slate-200/80">

            {/* TOPIC BLOCK */}
            <div className="space-y-1.5 pb-4 border-b border-slate-200/80">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-0.5">
                TOPIC
              </span>
              <h3 className="text-lg font-bold text-slate-900 leading-snug">{post.tag}</h3>
              <p className="text-xs text-slate-500 font-medium leading-normal">
                {getTopicSubhead(post.tag)}
              </p>

              {tocEntries.length > 0 && (
                <nav className="space-y-1.5 pt-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    On this page
                  </span>
                  {tocEntries.map((toc) => (
                    <a
                      key={toc.id}
                      href={`#${toc.id}`}
                      className="block text-xs text-slate-500 hover:text-[#2251ff] transition-colors leading-snug"
                    >
                      • {toc.text}
                    </a>
                  ))}
                </nav>
              )}
            </div>

            {/* ABOUT THE AUTHOR CARD (Centered Vertical Layout) */}
            <div className="bg-white p-5 rounded-none border border-slate-300 shadow-xs text-center space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block border-b border-slate-100 pb-3 text-center">
                ABOUT THE AUTHOR
              </span>
              
              <div className="space-y-3 pt-0.5 flex flex-col items-center text-center">
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-slate-200 shadow-2xs mx-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={getAuthorAvatar(post.author)} alt={post.author} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-1 text-center">
                  <Link href="/about-us/leadership" className="text-base font-bold text-[#0B1E36] hover:text-[#2251ff] transition-colors block leading-snug">
                    {post.author.includes('Rahul') ? 'CA. Rahul B. Kavale' : post.author}
                  </Link>
                  <p className="text-[11px] sm:text-xs font-semibold text-slate-500 leading-snug">
                    {getAuthorRole(post.author)}
                  </p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 text-center">
                <Link href="/about-us/leadership" className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#0B1E36] hover:text-[#2251ff] transition-colors">
                  <span>View Leadership Profile</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

          </aside>

          {/* ── MAIN CONTENT (Cols 4-12 on desktop, first on mobile) ── */}
          <article className="lg:col-span-9 space-y-8 order-1 lg:order-2" itemScope itemType="https://schema.org/Article">
            <meta itemProp="datePublished" content={post.date} />
            <meta itemProp="image" content={getBlogImage(post.tag, post.slug)} />

            {/* Main Article Prose */}
            <div className="bp-prose text-slate-800 space-y-6 text-sm sm:text-base leading-relaxed">
              
              {post.introduction && post.introduction !== post.summary && (
                <div className="text-slate-700 leading-relaxed font-normal text-base sm:text-lg pb-4 border-b border-slate-100 first-letter:float-left first-letter:text-4xl first-letter:sm:text-5xl first-letter:font-serif first-letter:font-bold first-letter:mr-3 first-letter:mt-1 first-letter:text-[#0B1E36] first-letter:leading-none">
                  {post.introduction}
                </div>
              )}

              {/* Render Sections with inline float image capability */}
              {post.sections && post.sections.length > 0 ? (
                post.sections.map((section, idx) => (
                  <React.Fragment key={idx}>
                    {section.type === 'heading' && section.title && (
                      <h2 id={slugify(section.title)} className="text-xl sm:text-2xl font-bold uppercase text-slate-900 mt-10 mb-4 tracking-wider border-b border-slate-200 pb-2">
                        {section.title}
                      </h2>
                    )}

                    {section.type === 'subheading' && section.title && (
                      <h3 id={slugify(section.title)} className="text-lg sm:text-xl font-bold uppercase text-slate-900 mt-8 mb-3 tracking-wider">
                        {section.title}
                      </h3>
                    )}

                    {section.type === 'paragraph' && section.content && (
                      idx === 1 ? (
                        <div className="my-6 flex flex-col md:flex-row items-start gap-6">
                          <div className="w-full md:w-72 sm:w-80 shrink-0 rounded-none overflow-hidden border border-slate-200 shadow-sm">
                            <Image
                              src={getBlogImage(post.tag, post.slug, idx + 1, post.heroImage)}
                              alt={post.title}
                              width={340}
                              height={220}
                              className="object-cover w-full h-auto"
                            />
                          </div>
                          <div className="flex-1 text-slate-700 leading-relaxed text-sm sm:text-base">
                            <span dangerouslySetInnerHTML={{ __html: formatInlineText(section.content) }} />
                          </div>
                        </div>
                      ) : (
                        <div className={`my-4 text-slate-700 leading-relaxed text-sm sm:text-base ${(!post.introduction || post.introduction === post.summary) && idx === 0 ? 'first-letter:float-left first-letter:text-4xl first-letter:sm:text-5xl first-letter:font-serif first-letter:font-bold first-letter:mr-3 first-letter:mt-1 first-letter:text-[#0B1E36] first-letter:leading-none' : ''}`}>
                          <span dangerouslySetInnerHTML={{ __html: formatInlineText(section.content) }} />
                        </div>
                      )
                    )}

                    {section.type === 'list' && (
                      <div className="my-4">
                        {section.content && <p className="text-slate-700 font-medium mb-2">{section.content}</p>}
                        {section.items && (
                          <ul className="list-disc pl-5 space-y-2 text-slate-700">
                            {section.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {section.type === 'ordered-list' && (
                      <div className="my-4">
                        {section.content && <p className="text-slate-700 font-medium mb-2">{section.content}</p>}
                        {section.items && (
                          <ol className="list-decimal pl-5 space-y-2 text-slate-700">
                            {section.items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ol>
                        )}
                      </div>
                    )}

                    {section.type === 'checklist' && section.items && (
                      <div className="my-6 p-5 bg-slate-50 border border-slate-200 rounded-none space-y-3">
                        {section.title && <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider">{section.title}</h4>}
                        <div className="space-y-2">
                          {section.items.map((item, i) => (
                            <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                              <span className="text-[#2251ff] font-bold text-sm leading-none mt-0.5">✓</span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {section.type === 'quote' && section.content && (
                      <blockquote className="my-6 p-4 border-l-4 border-[#0B1E36] bg-slate-50 rounded-none italic text-slate-800 text-sm sm:text-base">
                        "{section.content}"
                      </blockquote>
                    )}

                    {section.type === 'callout' && section.content && (
                      <div className="my-6 p-4 bg-amber-50/80 border border-amber-200/80 rounded-none text-amber-900 text-xs sm:text-sm leading-relaxed">
                        {section.title && <h5 className="font-bold mb-1 uppercase tracking-wider text-xs">{section.title}</h5>}
                        <p>{section.content}</p>
                      </div>
                    )}

                    {section.type === 'table' && section.columns && section.rows && (
                      <div className="overflow-x-auto my-6">
                        <table className="w-full text-left border-collapse border border-slate-200 text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-slate-100 text-slate-900 font-bold uppercase text-xs">
                              {section.columns.map((col, cIdx) => (
                                <th key={cIdx} className="p-3 border border-slate-200">{col}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="border-b border-slate-200 hover:bg-slate-50/50">
                                {row.map((cell, cellIdx) => (
                                  <td key={cellIdx} className="p-3 border border-slate-200 text-slate-700">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </React.Fragment>
                ))
              ) : (
                post.body.map((paragraph, index) => (
                  <React.Fragment key={index}>
                    <div dangerouslySetInnerHTML={{ __html: formatParagraph(paragraph) }} />
                  </React.Fragment>
                ))
              )}

              {/* FAQs Section */}
              {post.faqs && post.faqs.length > 0 && (
                <div className="mt-10 pt-8 border-t border-slate-200 space-y-4">
                  <h3 className="text-lg font-bold uppercase tracking-wider text-slate-900">Frequently Asked Questions</h3>
                  <div className="space-y-3">
                    {post.faqs.map((faq, fIdx) => (
                      <details
                        key={fIdx}
                        className="group p-4 rounded-none bg-slate-50 border border-slate-200 transition-all duration-200 open:bg-white open:shadow-xs"
                        {...(fIdx === 0 ? { open: true } : {})}
                      >
                        <summary className="flex items-center justify-between cursor-pointer font-semibold text-slate-900 text-sm select-none list-none [&::-webkit-details-marker]:hidden">
                          <span className="pr-2">{faq.question}</span>
                          <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 group-open:text-[#2251ff] transition-transform duration-200 shrink-0" />
                        </summary>
                        <p className="mt-3 pt-3 border-t border-slate-100 text-slate-600 text-xs sm:text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              {/* Legal Disclaimer */}
              {post.disclaimer && (
                <p className="text-[11px] text-slate-500 italic border-t border-slate-200 pt-4 mt-6">
                  {post.disclaimer}
                </p>
              )}
            </div>

            {/* Bottom Contact / Directions Banner (Rich Brand Color Template) */}
            <CtaSupportBanner className="mt-8" />

            {/* ARTICLE FOOTER NAVIGATION */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200">
              <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#2251ff] transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to all articles
              </Link>

              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-[#2251ff] transition-colors sm:text-right group"
                >
                  <span className="text-slate-400 font-normal">Next:</span>
                  <span className="group-hover:underline line-clamp-1">{nextPost.title}</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0" />
                </Link>
              )}
            </div>

          </article>

        </div>
      </section>

      {/* ── 4. SIMILAR ARTICLES (Kota reference design) ── */}
      {relatedPosts.length > 0 && (
        <section className="bg-white py-14 sm:py-18 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-8">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
                  Similar <span className="italic font-serif font-medium text-[#2251ff]">articles.</span>
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  More on <span className="text-[#2251ff] font-semibold">{post.tag}</span>
                </p>
              </div>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#2251ff] transition-colors">
                View all articles <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 4-Column Related Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedPosts.map((relPost, idx) => (
                <article key={relPost.slug} className="group flex flex-col cursor-pointer">
                  <Link href={`/blog/${relPost.slug}`} className="block">
                    <div className="relative w-full aspect-[16/10] rounded-none overflow-hidden bg-slate-100 shadow-xs">
                      <Image
                        src={getBlogImage(relPost.tag, relPost.slug, idx + 10)}
                        alt={relPost.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    </div>
                    <div className="mt-3">
                      <h3 className="text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-[#2251ff] transition-colors leading-snug line-clamp-2 tracking-tight">
                        {relPost.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 font-normal mt-1.5">
                        {relPost.date}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* ── 5. NEWSLETTER STRIP ── */}
      <section className="bg-[#0B1E36] text-white py-14 border-t border-[#1A3355]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
            Stay Informed
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold">
            Insights, every month — <em className="italic font-normal text-[#3b82f6]">direct to your inbox.</em>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-light">
            Partner viewpoints on tax, audit, advisory and compliance — practical guidance and executive briefs.
          </p>
          <div className="pt-2">
            <BlogNewsletterForm />
          </div>
        </div>
      </section>

    </div>
  );
}


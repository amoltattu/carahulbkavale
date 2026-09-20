'use client';

import React, { useState, useEffect } from 'react';

interface TocEntry {
  id: string;
  text: string;
  num: string;
}

interface BlogInteractivityProps {
  slug: string;
  title: string;
  tocEntries: TocEntry[];
  shareOnly?: boolean;
  tocOnly?: boolean;
  inlineShare?: boolean;
}

export default function BlogInteractivity({ slug, title, tocEntries, shareOnly, tocOnly, inlineShare }: BlogInteractivityProps) {
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [shareUrl, setShareUrl] = useState(`https://www.carahulbkavale.com/blog/${slug}`);

  const [isScrollingInProse, setIsScrollingInProse] = useState(false);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Show share bar only when scrolling inside the blog prose text section
  useEffect(() => {
    if (!shareOnly) return;

    const prose = document.querySelector('.bp-prose');
    if (!prose) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrollingInProse(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '-40px 0px -100px 0px',
        threshold: 0,
      }
    );

    observer.observe(prose);
    return () => observer.disconnect();
  }, [shareOnly]);

  useEffect(() => {
    if (tocEntries.length === 0) return;
    setActiveId(tocEntries[0].id);

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveId(entry.target.id);
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    tocEntries.forEach((entry) => {
      const el = document.getElementById(entry.id);
      if (el) observer.observe(el);
    });

    return () => {
      tocEntries.forEach((entry) => {
        const el = document.getElementById(entry.id);
        if (el) observer.unobserve(el);
      });
    };
  }, [tocEntries]);

  const inlineShareBar = (
    <div className="bp-inline-share" style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '1.75rem',
      background: '#ffffff',
      border: '1.5px solid #ebeef5',
      borderRadius: '9999px',
      padding: '0.6rem 2.2rem 0.6rem 1.8rem',
      boxShadow: '0 4px 20px rgba(11, 30, 61, 0.04)',
      width: 'fit-content',
      fontFamily: 'var(--font-sans)',
      position: 'relative'
    }}>
      <span className="bp-inline-share__lab" style={{
        fontSize: '11px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        color: '#94a3b8',
        userSelect: 'none',
        marginRight: '0.25rem'
      }}>
        Share
      </span>

      {/* LinkedIn */}
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
        style={{
          display: 'flex',
          alignItems: 'center',
          color: '#0b1e3d',
          transition: 'color 0.2s, transform 0.15s ease',
          fontSize: '17px',
          fontWeight: 800,
          textDecoration: 'none',
          fontFamily: 'var(--font-sans)',
          lineHeight: 1
        }}
        className="hover:scale-108 hover:text-accent"
      >
        in
      </a>

      {/* Email */}
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(shareUrl)}`}
        aria-label="Share by email"
        title="Share by email"
        style={{
          display: 'flex',
          alignItems: 'center',
          color: '#0b1e3d',
          transition: 'color 0.2s, transform 0.15s ease',
        }}
        className="hover:scale-108 hover:text-accent"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block' }}>
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M2 7l10 7 10-7"/>
        </svg>
      </a>

      {/* Copy link */}
      <button
        type="button"
        onClick={handleCopyLink}
        aria-label="Copy link"
        title="Copy link"
        style={{
          display: 'flex',
          alignItems: 'center',
          color: '#0b1e3d',
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          transition: 'color 0.2s, transform 0.15s ease',
        }}
        className="hover:scale-108 hover:text-accent"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block' }}>
          <rect x="9" y="9" width="13" height="13" rx="2"/>
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
        </svg>
      </button>

      {/* Toast */}
      <span style={{
        position: 'absolute',
        left: '50%',
        bottom: '-2.2rem',
        transform: 'translateX(-50%)',
        backgroundColor: '#0b1e3d',
        color: '#fff',
        fontSize: '10px',
        fontWeight: 600,
        padding: '0.25rem 0.6rem',
        borderRadius: '4px',
        opacity: copied ? 1 : 0,
        pointerEvents: 'none',
        transition: 'opacity 0.25s ease',
        whiteSpace: 'nowrap',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        zIndex: 10
      }}>
        Link copied
      </span>
    </div>
  );

  const shareRail = (
    <aside className={`bp-share ${isScrollingInProse ? 'is-visible' : ''}`} aria-label="Share this article">
      <span className="bp-share__lab">Share</span>

      {/* LinkedIn */}
      <a
        className="bp-share__btn bp-share__btn--linkedin"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
      >
        in
      </a>

      {/* Email */}
      <a
        className="bp-share__btn"
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(shareUrl)}`}
        aria-label="Share by email"
        title="Share by email"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M2 7l10 7 10-7"/>
        </svg>
      </a>

      {/* Copy link */}
      <button
        type="button"
        className="bp-share__btn"
        onClick={handleCopyLink}
        aria-label="Copy link"
        title="Copy link"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2"/>
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
        </svg>
      </button>

      <span className={`bp-share__toast ${copied ? 'is-visible' : ''}`}>Link copied</span>
    </aside>
  );

  const tocNav = (
    <nav className="bp-toc" aria-label="On this page">
      <span className="bp-toc__label">On this page</span>
      <ol>
        {tocEntries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(entry.id)?.scrollIntoView({ behavior: 'smooth' });
                setActiveId(entry.id);
              }}
              className={activeId === entry.id ? 'is-active' : ''}
            >
              <span className="bp-toc__num">{entry.num}</span>
              <span className="bp-toc__txt">{entry.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );

  // inlineShare: render only the inline share bar
  if (inlineShare) return inlineShareBar;

  // shareOnly: render only the share rail (used outside bp-body__wrap)
  if (shareOnly) return shareRail;

  // tocOnly: render only the TOC (used inside sidebar)
  if (tocOnly) {
    if (tocEntries.length === 0) return null;
    return tocNav;
  }

  // default: render both (legacy fallback)
  return (
    <>
      {shareRail}
      {tocNav}
    </>
  );
}

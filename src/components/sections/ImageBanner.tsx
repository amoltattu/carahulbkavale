'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function ImageBanner() {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      // Calculate scroll progress from when the top of the section enters the bottom of the viewport
      // to when the section is near the top of the viewport
      const start = viewHeight;
      const end = viewHeight * 0.1;
      
      const current = rect.top;
      let p = 0;
      if (current >= start) {
        p = 0;
      } else if (current <= end) {
        p = 1;
      } else {
        p = (start - current) / (start - end);
      }
      setProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="si -large" id="banner" ref={ref}>
      <div 
        className="si-inner" 
        style={{ '--scroll-progress': progress } as React.CSSProperties}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          className="si-media" 
          src="/after-stats.png" 
          alt="Two business partners shaking hands over a successful financial partnership" 
          loading="lazy" 
          decoding="async" 
        />
      </div>

      <style>{`
        .si {
          background: #fff;
          width: 100%;
          overflow: hidden;
          padding: 4rem 0; /* vertical spacing */
        }
        .si-inner {
          position: relative;
          width: 100%;
          height: clamp(300px, 46vw, 620px);
          overflow: hidden;
          will-change: clip-path;
          /* Clip-path driven by scroll-progress: shrinks from 6% top/bottom and 12% left/right to 0% with rounding */
          clip-path: inset(
            calc((1 - var(--scroll-progress)) * 6%) 
            calc((1 - var(--scroll-progress)) * 12%) 
            round 
            calc((1 - var(--scroll-progress)) * 32px)
          );
          transition: clip-path 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .si-media {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 30%;
          transform: scale(calc(1.12 - (var(--scroll-progress) * 0.12)));
          will-change: transform;
          transition: transform 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        @media (max-width: 768px) {
          .si {
            padding: 2.5rem 0;
          }
          .si-inner {
            height: 250px;
            clip-path: inset(
              calc((1 - var(--scroll-progress)) * 4%) 
              calc((1 - var(--scroll-progress)) * 8%) 
              round 
              calc((1 - var(--scroll-progress)) * 16px)
            );
          }
        }
      `}</style>
    </section>
  );
}

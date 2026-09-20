'use client';

import React, { useState, useEffect } from 'react';

export default function PagePreloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide preloader smoothly after page hydration / initial render
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0B1E36] transition-opacity duration-500 ease-in-out"
      aria-label="Website Loading Screen"
    >
      {/* Custom Template Mask Spinner Loader ONLY */}
      <div className="custom-mask-loader" />

      <style jsx>{`
        .custom-mask-loader {
          width: 52px;
          padding: 8px;
          aspect-ratio: 1;
          border-radius: 50%;
          background: #2251ff;
          --_m: 
            conic-gradient(#0000 10%,#000),
            linear-gradient(#000 0 0) content-box;
          -webkit-mask: var(--_m);
                  mask: var(--_m);
          -webkit-mask-composite: source-out;
                  mask-composite: subtract;
          animation: l3 1s infinite linear;
        }
        @keyframes l3 {to{transform: rotate(1turn)}}
      `}</style>
    </div>
  );
}

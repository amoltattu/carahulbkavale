'use client';

import React from 'react';

export default function CareersSection() {
  return (
    <section id="careers" className="careers-section-kombai">
      <div className="careers-banner-kombai">
        {/* Two column flex content */}
        <div className="careers-content-kombai">
          <div className="careers-text-kombai">
            <h2 className="careers-title-kombai">
              Join <span className="relative inline-block"><em className="text-[#2251ff]">Our Team</em></span>
            </h2>
            <p className="careers-desc-kombai mt-1">
              Build your professional career under elite CA mentors. We provide extensive training, moral support, and competitive structured growth.
            </p>
          </div>

          {/* Right side CTA Button */}
          <div className="careers-btn-wrapper-kombai">
            <a href="/careers" className="btn-kombai group">
              <span className="btn-kombai-text">View Openings</span>
              <svg className="btn-kombai-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .careers-section-kombai {
          background: #ffffff;
          padding: 2.5rem 2rem;
          font-family: var(--font-sans), sans-serif;
        }

        .careers-banner-kombai {
          max-width: 1280px;
          margin: 0 auto;
          position: relative;
          border-radius: 0px;
          overflow: hidden;
          background-color: #ffffff;
          background-image: radial-gradient(rgba(15, 23, 42, 0.05) 1px, transparent 1px);
          background-size: 24px 24px;
          border: 3px solid #0b1320; /* Thicker sharp dark borders */
          box-shadow: 0 15px 35px rgba(15, 23, 42, 0.02);
          display: flex;
          align-items: center;
          min-height: 200px;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .careers-banner-kombai:hover {
          transform: translateY(-2px);
          border-color: rgb(34, 81, 255);
          box-shadow: 0 20px 40px rgba(34, 81, 255, 0.06);
        }

        .careers-content-kombai {
          position: relative;
          z-index: 10;
          width: 100%;
          padding: 2.25rem 3.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2.5rem;
        }

        .careers-text-kombai {
          max-width: 680px;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .careers-btn-wrapper-kombai {
          flex-shrink: 0;
          z-index: 15;
        }

        .careers-eyebrow-kombai {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #0f172a;
          margin-bottom: 2px;
        }

        .careers-title-kombai {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(26px, 2.8vw, 36px);
          font-weight: 800;
          color: #0b1320; /* Dark typography title */
          margin: 0;
          line-height: 1.15;
          letter-spacing: -0.015em;
        }

        .careers-desc-kombai {
          font-size: 14.5px;
          color: #475569; /* Slate gray description text */
          line-height: 1.6;
          max-width: 580px;
          margin: 0;
        }

        /* CTA block at bottom */
        .careers-cta-block-kombai {
          padding-top: 1.25rem;
        }

        /* Dark sharp button style */
        .btn-kombai {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: #0b1320; /* Dark black/navy background */
          color: #ffffff; /* White text */
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 1.1rem 2.2rem;
          border-radius: 9999px; /* Pill button shape */
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 6px 20px rgba(11, 19, 32, 0.12);
        }

        .btn-kombai:hover {
          background: rgb(34, 81, 255); /* Brand blue on hover */
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(34, 81, 255, 0.25);
        }

        .btn-kombai-icon {
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .btn-kombai:hover .btn-kombai-icon {
          transform: rotate(5deg) scale(1.05);
        }

        .btn-kombai-arrow {
          transition: transform 0.3s ease;
        }

        .btn-kombai:hover .btn-kombai-arrow {
          transform: translateX(4px);
        }

        /* Responsive Layouts */
        @media (max-width: 1024px) {
          .careers-banner-kombai {
            min-height: auto;
          }
          .careers-content-kombai {
            padding: 3.5rem 3rem;
            max-width: 100%;
          }
        }

        @media (max-width: 768px) {
          .careers-content-kombai {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.75rem;
            padding: 3rem 2rem;
          }
        }

        @media (max-width: 480px) {
          .careers-section-kombai {
            padding: 4rem 1rem;
          }
          .careers-content-kombai {
            padding: 2rem 1.5rem;
          }
          .btn-kombai {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Scale, Mail, CheckCircle2, ChevronUp, MapPin, Phone } from 'lucide-react';

const LinkedInIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const FacebookIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
    <polygon points="10 15 15 12 10 9"/>
  </svg>
);

export default function Footer() {
  const [showThankYou, setShowThankYou] = useState(false);
  const [thankYouType, setThankYouType] = useState<'contact' | 'newsletter'>('contact');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('sent') === '1') {
        setThankYouType('contact');
        setShowThankYou(true);
        window.dispatchEvent(new CustomEvent('kp:form_success', { 
          detail: { type: 'contact', title: 'Inquiry Submitted' } 
        }));
      } else if (params.get('subscribed') === '1') {
        setThankYouType('newsletter');
        setShowThankYou(true);
        window.dispatchEvent(new CustomEvent('kp:form_success', { 
          detail: { type: 'newsletter', title: 'Newsletter Subscribed' } 
        }));
      }
    }
  }, []);

  return (
    <footer className="bg-primary-dark text-slate-300 pt-10 pb-5 border-t border-accent/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-4">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-2 space-y-3">
            <a href="/" className="flex items-center select-none no-underline group">
              <span 
                className="font-sans font-bold tracking-tight text-base sm:text-lg md:text-xl whitespace-nowrap group-hover:opacity-90 transition-opacity"
                style={{ 
                  fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  letterSpacing: '-0.025em',
                  color: '#ffffff'
                }}
              >
                Rahul B. Kavale &amp; Co.
              </span>
            </a>

            {/* Office Address & Contact Details */}
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-1 pb-1">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#60a5fa] shrink-0 translate-y-0.5" />
                <span className="leading-snug max-w-sm text-slate-300">
                  Office No. 302, 3rd Floor, Suwas-Subhedar Building, Opp. Lane No. 6, Beside Laxman Hotel, Prabhat Road, Pune – 411004, Maharashtra, India.
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <a href="tel:+917021349102" className="leading-snug hover:text-white text-slate-300 transition-colors font-medium">
                  +91 70213 49102
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#60a5fa] shrink-0" />
                <a href="mailto:carahulbkavaleandco21@gmail.com" className="leading-snug hover:text-white text-slate-300 transition-colors font-medium">
                  carahulbkavaleandco21@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 col-span-1">
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest text-[#60a5fa]">Quick Links</h4>
            <ul className="space-y-1.5 text-sm text-slate-300">
              <li><a href="/" className="hover:text-[#60a5fa] transition-colors">Home</a></li>
              <li><a href="/about-us" className="hover:text-[#60a5fa] transition-colors">About</a></li>
              <li><a href="/services" className="hover:text-[#60a5fa] transition-colors">Services</a></li>
              <li><a href="/blog" className="hover:text-[#60a5fa] transition-colors">Blogs</a></li>
              <li><a href="/careers" className="hover:text-[#60a5fa] transition-colors">Careers</a></li>
              <li><a href="/related-links" className="hover:text-[#60a5fa] transition-colors">Related Links</a></li>
              <li><a href="/faqs" className="hover:text-[#60a5fa] transition-colors">FAQs</a></li>
              <li><a href="/contact" className="hover:text-[#60a5fa] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3 col-span-1">
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest text-[#60a5fa]">Services</h4>
            <ul className="space-y-1.5 text-sm text-slate-300">
              <li><a href="/services/income-tax" className="hover:text-[#60a5fa] transition-colors">Income Tax Practice</a></li>
              <li><a href="/services/gst-services" className="hover:text-[#60a5fa] transition-colors">GST Advisory</a></li>
              <li><a href="/services/corporate-law" className="hover:text-[#60a5fa] transition-colors">Corporate Law &amp; Secretariat</a></li>
            </ul>
          </div>

        </div>

        {/* ICAI Non-Solicitation Disclaimer (Enclosed Between Two Lines) */}
        <div className="py-3 my-1 border-t border-b border-slate-800/80 text-center">
          <p className="text-slate-400 text-xs leading-relaxed max-w-4xl mx-auto">
            <strong className="text-slate-300 font-semibold">Disclaimer:</strong>{' '}This website is for informational purposes only and is not intended for solicitation or advertisement. The content herein does not constitute legal or financial advice. Rahul B. Kavale &amp; Co.
          </p>
        </div>

        {/* Bottom Section */}
        <div className="pt-3.5 flex flex-col md:grid md:grid-cols-3 items-center gap-3 text-slate-400 text-xs sm:text-[13px]">
          {/* Left: Copyright */}
          <div className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Rahul B. Kavale &amp; Co. All rights reserved.
          </div>

          {/* Center: Legal Links */}
          <div className="flex items-center justify-center gap-2.5 whitespace-nowrap">
            <a href="/privacy-policy" className="hover:text-white text-slate-300 transition-colors">Privacy Policy</a>
            <span className="text-slate-600 select-none text-xs leading-none" aria-hidden="true">&bull;</span>
            <a href="/terms-of-service" className="hover:text-white text-slate-300 transition-colors">Terms of Service</a>
          </div>

          {/* Right: Back to Top Button */}
          <div className="flex justify-center md:justify-end">
            <button 
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
              className="inline-flex items-center gap-2 text-slate-400 hover:text-[#60a5fa] transition-all cursor-pointer group"
              aria-label="Back to Top"
            >
              <div className="w-7 h-7 rounded-none border border-slate-700/60 bg-slate-900/30 flex items-center justify-center transition-all duration-300 group-hover:border-[#60a5fa] group-hover:bg-slate-900/60">
                <ChevronUp size={14} className="text-slate-400 transition-colors group-hover:text-[#60a5fa]" />
              </div>
              <span className="text-xs uppercase tracking-widest font-semibold transition-colors">
                Top
              </span>
            </button>
          </div>
        </div>

      </div>

      {/* Thank-You Modal */}
      {showThankYou && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white text-slate-800 p-8 rounded-[32px] border border-accent/25 shadow-2xl max-w-md w-full text-center space-y-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.08),transparent_50%)] pointer-events-none" />
            
            <div className="w-16 h-16 bg-accent/15 text-accent rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={32} />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-serif text-primary-dark">
                {thankYouType === 'contact' ? 'Thank You!' : 'Subscription Confirmed!'}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {thankYouType === 'contact' 
                  ? 'Your message has been received. Our practice specialists will review your requirements and get back to you shortly.' 
                  : 'Thank you for subscribing to our newsletter. You will now receive regular compliance highlights and regulatory updates.'}
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setShowThankYou(false);
                  if (typeof window !== 'undefined') {
                    const url = new URL(window.location.href);
                    url.searchParams.delete('sent');
                    url.searchParams.delete('subscribed');
                    window.history.replaceState({}, '', url.toString());
                  }
                }}
                className="w-full py-3 bg-[#2251ff] hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

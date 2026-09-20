'use client';

import React from 'react';

export default function WhatsAppButton() {
  const whatsappNumber = '917021349102'; // Business WhatsApp number
  const preFilledMessage = encodeURIComponent(
    "Hello Rahul B. Kavale & Co., I would like to inquire about your professional services."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${preFilledMessage}`;

  const handleClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'whatsapp_click', {
        event_category: 'Contact',
        event_label: 'Floating_WhatsApp_Button'
      });
    }
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="fixed bottom-[20px] right-[20px] z-[300] flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] hover:bg-[#20ba56] text-white rounded-full shadow-2xl hover:scale-110 hover:shadow-[#25D366]/40 transition-all duration-300 group cursor-pointer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 24 24"
        width="34"
        height="34"
        fill="currentColor"
        className="w-8 h-8 sm:w-9 sm:h-9"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.301-.15-1.781-.879-2.056-.98-.276-.1-.476-.15-.677.15-.2.301-.777.98-.953 1.18-.175.2-.351.226-.652.075s-1.272-.469-2.423-1.496c-.896-.799-1.5-1.787-1.676-2.088s-.019-.464.132-.614c.135-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.527s-.677-1.632-.928-2.234c-.244-.587-.493-.507-.677-.517l-.577-.01c-.2 0-.526.075-.802.376s-1.054 1.029-1.054 2.508c0 1.48 1.079 2.909 1.23 3.109.15.201 2.124 3.243 5.145 4.549.719.31 1.28.496 1.718.635.722.23 1.378.197 1.898.12.579-.087 1.781-.728 2.032-1.431.251-.703.251-1.305.175-1.431-.075-.126-.276-.201-.577-.351zM12.042 21.916c-1.802 0-3.535-.483-5.06-1.398l-.363-.215-3.763.987 1.005-3.669-.236-.375c-1.006-1.602-1.537-3.454-1.537-5.36 0-5.589 4.547-10.136 10.138-10.136 2.709 0 5.255 1.056 7.168 2.973 1.913 1.917 2.966 4.467 2.964 7.178-.002 5.592-4.551 10.137-10.144 10.137zm8.569-18.706c-2.289-2.29-5.334-3.552-8.571-3.552-6.671 0-12.098 5.426-12.098 12.097 0 2.132.557 4.214 1.616 6.049l-1.716 6.269 6.417-1.683c1.765.962 3.759 1.469 5.782 1.469h.005c6.67 0 12.098-5.426 12.098-12.098.002-3.232-1.258-6.279-3.553-8.571z" />
      </svg>

      {/* Tooltip */}
      <span className="absolute right-18 scale-0 group-hover:scale-100 transition-all duration-200 origin-right bg-[#0B1E36] text-white text-xs font-semibold px-3 py-1.5 rounded-none whitespace-nowrap shadow-xl border border-white/10 pointer-events-none">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}

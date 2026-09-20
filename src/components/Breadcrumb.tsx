import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  plain?: boolean;
}

export default function Breadcrumb({ items, className = '', plain = false }: BreadcrumbProps) {
  if (plain) {
    return (
      <nav aria-label="Breadcrumb" className={`flex items-center flex-wrap gap-2 text-xs sm:text-sm font-medium text-slate-500 ${className}`}>
        <a href="/" className="hover:text-slate-900 transition-colors inline-flex items-center h-5">
          Home
        </a>
        
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <span className="inline-flex items-center justify-center text-slate-300 w-3.5 h-5">
                <ChevronRight size={13} strokeWidth={2.5} />
              </span>
              {isLast || !item.href ? (
                <span className="text-slate-900 font-semibold truncate max-w-[240px] md:max-w-none inline-flex items-center h-5">
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className="hover:text-slate-900 transition-colors truncate max-w-[180px] md:max-w-none inline-flex items-center h-5">
                  {item.label}
                </a>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Breadcrumb" className={`py-3 border-b border-slate-100 bg-slate-50/50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center flex-wrap gap-2 text-sm font-medium text-slate-500">
        <a href="/" className="hover:text-[var(--accent)] transition-colors inline-flex items-center h-5">
          Home
        </a>
        
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <span className="inline-flex items-center justify-center text-slate-300 w-4 h-5">
                <ChevronRight size={13} strokeWidth={2.5} />
              </span>
              {isLast || !item.href ? (
                <span className="text-[#111827] font-semibold truncate max-w-[240px] md:max-w-none inline-flex items-center h-5">
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className="hover:text-[var(--accent)] transition-colors truncate max-w-[180px] md:max-w-none inline-flex items-center h-5">
                  {item.label}
                </a>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}


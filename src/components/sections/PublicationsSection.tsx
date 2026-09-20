'use client';

import React, { useState, useEffect } from 'react';
import { Download, FileText, CheckCircle2 } from 'lucide-react';
import { getStoreData, setStoreData, Publication } from '@/utils/store';
import { ShineBorder } from '@/components/ui/ShineBorder';

export default function PublicationsSection() {
  const [pubs, setPubs] = useState<Publication[]>([]);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const fetchPubs = () => {
    setPubs(getStoreData.publications());
  };

  useEffect(() => {
    fetchPubs();
    window.addEventListener('db-updated', fetchPubs);
    return () => window.removeEventListener('db-updated', fetchPubs);
  }, []);

  const handleDownload = (id: string, title: string) => {
    setDownloadingId(id);
    
    // Increment count in mock database
    setStoreData.incrementDownload(id);
    window.dispatchEvent(new Event('db-updated'));

    // Simulate mock file download behavior
    setTimeout(() => {
      setDownloadingId(null);
      
      // Create a temporary text file simulation to trigger an actual browser download!
      const content = `Rahul B. Kavale & Co. - Professional Research Report\nTitle: ${title}\nReport Generated on: ${new Date().toLocaleDateString()}\nThis is a mock research publication for evaluation purposes.`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_report.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 1200);
  };

  return (
    <section id="publications" className="py-20 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent-dark">Research Publications</span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mt-2">
            Professional Research & Guides
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-3">
            Download our expert compliance manuals, annual federal budget impact analyses, and industry guides.
          </p>
        </div>

        {/* Publications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pubs.map((pub) => (
            <div
              key={pub.id}
              className="relative bg-white border border-slate-200/60 p-6 md:p-8 rounded-2xl flex flex-col justify-between hover-gold-glow shadow-sm hover:shadow-lg transition-all overflow-hidden"
            >
              <ShineBorder duration={10} />
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/25 text-accent-dark flex items-center justify-center">
                    <FileText size={22} />
                  </div>
                  <div className="text-right">
                    <span className="block text-sm font-bold text-accent-dark bg-accent/5 border border-accent/25 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {pub.category}
                    </span>
                    <span className="block text-sm text-slate-400 font-semibold mt-1">
                      Released: {pub.date}
                    </span>
                  </div>
                </div>

                <h3 className="text-base md:text-lg font-bold text-primary font-serif leading-snug mb-3">
                  {pub.title}
                </h3>
                <p className="text-slate-500 text-sm md:text-sm leading-relaxed mb-6">
                  {pub.summary}
                </p>
              </div>

              {/* Action area */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                <div className="text-sm">
                  <span className="block text-slate-400 font-semibold uppercase tracking-wider text-sm">File Size / Downloads</span>
                  <span className="block text-slate-700 font-bold mt-0.5">
                    {pub.fileSize} <span className="text-slate-400 font-medium font-mono text-sm">({pub.downloadCount} DLs)</span>
                  </span>
                </div>

                <button
                  onClick={() => handleDownload(pub.id, pub.title)}
                  disabled={downloadingId !== null}
                  className={`px-4 py-2.5 rounded-lg text-sm uppercase font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                    downloadingId === pub.id
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-300'
                      : 'bg-primary hover:bg-primary-light text-white'
                  }`}
                >
                  {downloadingId === pub.id ? (
                    <>
                      <CheckCircle2 size={14} className="animate-bounce" /> Downloading...
                    </>
                  ) : (
                    <>
                      <Download size={14} /> Download PDF
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

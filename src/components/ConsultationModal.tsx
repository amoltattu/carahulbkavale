'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { setStoreData } from '@/utils/store';

export default function ConsultationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: 'Audit & Assurance',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsSubmitted(false);
      setError('');
    };
    window.addEventListener('open-consultation', handleOpen);
    return () => window.removeEventListener('open-consultation', handleOpen);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      setError('Please fill in all required fields.');
      return;
    }
    
    // Save to mock database
    setStoreData.addConsultation({
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      service: formData.service,
      message: formData.message
    });

    // Send Web3Forms Email Notification
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '199549cd-32b8-4f66-a945-33b0f6e97774';
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Advisory Consultation Booking from ${formData.name}`,
          from_name: 'Rahul B. Kavale & Co. Website',
          name: formData.name,
          company: formData.company || 'N/A',
          email: formData.email,
          phone: formData.phone,
          preferred_date: formData.date,
          preferred_time: formData.time,
          service: formData.service,
          message: formData.message || 'N/A'
        })
      });
    } catch (err) {
      console.error('Consultation form dispatch error:', err);
    }

    setIsSubmitted(true);
    setError('');
    
    // Reset form fields
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      service: 'Audit & Assurance',
      message: ''
    });

    // Automatically trigger visual sync for the admin dashboard if open
    window.dispatchEvent(new Event('db-updated'));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-primary-dark/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 20, opacity: 0 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-background shadow-2xl border border-accent/20 z-10 max-h-[90vh] flex flex-col"
        >
          {/* Top Gold Border Bar */}
          <div className="h-1.5 w-full bg-accent" />

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-slate-400 hover:text-primary transition-colors hover:bg-slate-100 rounded-full cursor-pointer"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>

          <div className="p-6 md:p-8 overflow-y-auto">
            {!isSubmitted ? (
              <>
                <div className="mb-6">
                  <span className="text-sm font-semibold uppercase tracking-wider text-accent font-sans">Expert Advisory</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-primary mt-1 font-serif">Schedule a Consultation</h3>
                  <p className="text-slate-600 mt-2 text-sm md:text-base font-sans">
                    Partner with our certified consultants to secure, optimize, and scale your financial health.
                  </p>
                </div>

                {error && (
                  <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200 font-sans">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                  <div>
                    <label className="block text-sm font-semibold uppercase tracking-wide text-primary mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-slate-900 min-h-[44px]"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold uppercase tracking-wide text-primary mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-slate-900 min-h-[44px]"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold uppercase tracking-wide text-primary mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-slate-900 min-h-[44px]"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold uppercase tracking-wide text-primary mb-1.5">
                      How Can We Help You?
                    </label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-slate-900 min-h-[44px]"
                      placeholder="Briefly describe your requirements..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 btn-primary font-sans"
                  >
                    Confirm Booking Request
                    <ChevronRight size={18} className="text-accent" />
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center justify-center font-sans"
              >
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 border-2 border-emerald-500 mb-6">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-bold text-primary font-serif">Consultation Scheduled!</h3>
                <p className="text-slate-600 max-w-md mx-auto mt-3">
                  Thank you for reaching out. We have logged your request. A lead advisor from our team will contact you shortly to confirm the details of your session.
                </p>
                
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="btn-primary"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

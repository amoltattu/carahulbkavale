'use client';

import React, { useState } from 'react';
import Breadcrumb from '@/components/Breadcrumb';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { setStoreData } from '@/utils/store';
import { ShineBorder } from '@/components/ui/ShineBorder';

export default function CareersPage() {
  const [form, setForm] = useState({
    position: 'General Application',
    name: '',
    email: '',
    phone: '',
    qualification: '',
    experience: '',
    notice: '',
    currentCtc: '',
    expectCtc: '',
    address: '',
    source: '',
    resume: null as File | null,
    consent: false
  });
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setForm(prev => ({ ...prev, resume: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.resume || !form.consent) return;

    // Save to CMS store
    const success = setStoreData.addCareer({
      name: form.name,
      email: form.email,
      phone: form.phone,
      position: form.position,
      resumeName: form.resume.name
    });

    if (success) {
      setSubmitted(true);
      setForm({
        position: 'General Application',
        name: '',
        email: '',
        phone: '',
        qualification: '',
        experience: '',
        notice: '',
        currentCtc: '',
        expectCtc: '',
        address: '',
        source: '',
        resume: null,
        consent: false
      });
      setTimeout(() => setSubmitted(false), 5000);
      window.dispatchEvent(new Event('db-updated'));
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-800">
      
      {/* Banner */}
      <section className="bg-[#0B1E36] text-white pt-36 pb-20 border-b border-white/15 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src="/careers-hero-bg.png" 
            alt="Rahul B. Kavale & Co. office team collaboration" 
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36]/90 via-[#0B1E36]/60 to-[#0B1E36]/40" />
        </div>

        {/* Blue Ambient Gradient Clouds */}
        <div className="absolute -top-32 -left-20 w-[550px] h-[550px] bg-blue-600/35 rounded-full blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/30 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute -bottom-24 left-1/3 w-[450px] h-[450px] bg-sky-500/25 rounded-full blur-[110px] pointer-events-none z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif text-white leading-tight">
                We&apos;re always searching for <span className="italic font-normal text-white">extraordinary people.</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed">
                Join a firm built on <span className="font-semibold text-white">founder-led mentorship,</span> rigorous craft and trust. We look forward to meeting people with an incredible passion and hunger to learn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: 'Careers' }]} />

      {/* Why Build Your Career */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main heading + intro */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-primary-dark font-serif mb-10">
            Why Build Your Career with Rahul B. Kavale &amp; Co.?
          </h2>

          {/* 2-column: image left, text right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Image */}
            <div className="rounded-none overflow-hidden shadow-lg" style={{ aspectRatio: '4/3' }}>
              <img
                src="/careers-why-join.png"
                alt="Rahul B. Kavale & Co. team collaborating in office"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Paragraphs */}
            <div className="space-y-5">
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                At <strong>Rahul B. Kavale &amp; Co.</strong>, we believe that a successful career is built through continuous learning, meaningful responsibilities, and exposure to real business challenges. As a multidisciplinary professional services firm, we partner with businesses of all sizes—from startups and SMEs to established corporations and non-profit organizations—delivering trusted solutions across taxation, assurance, compliance, financial advisory, and business consulting.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                Joining our team means becoming part of a collaborative environment where your ideas are valued, your skills are nurtured, and your professional growth is a priority. Whether you are an Articled Assistant, Chartered Accountant, Accountant, Tax Professional, Company Secretary, Finance Graduate, or Business Consultant, you'll gain practical experience by working on diverse client engagements that strengthen both your technical expertise and business acumen.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                Every assignment presents an opportunity to learn from experienced professionals while contributing to meaningful outcomes for our clients. Our focus on mentorship, innovation, and knowledge sharing ensures that every team member develops the confidence and capabilities needed to excel in today's dynamic business environment.
              </p>
            </div>

          </div>
        </div>



        {/* Culture block */}
        <div className="rounded-none p-8 md:p-10 mb-16" style={{ background: 'linear-gradient(135deg, rgba(34,81,255,0.06) 0%, rgba(34,81,255,0.02) 100%)', border: '1px solid rgba(34,81,255,0.12)' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <h3 className="text-2xl font-bold text-primary-dark font-serif leading-tight">
                A Culture of Learning, <span className="italic font-light text-[#2251ff]">Integrity &amp; Excellence</span>
              </h3>
            </div>
            <div className="lg:col-span-7 lg:border-l lg:border-blue-500/20 lg:pl-8">
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                At Rahul B. Kavale &amp; Co., our culture is built on integrity, collaboration, innovation, and continuous improvement. We encourage curiosity, celebrate achievements, and invest in the development of every team member through mentorship, knowledge sharing, and ongoing professional learning.
              </p>
            </div>
          </div>
        </div>



        {/* Closing CTA Card */}
        <div 
          className="relative rounded-none p-8 md:p-12 text-center max-w-4xl mx-auto overflow-hidden border border-blue-500/20 shadow-[0_0_35px_rgba(34,81,255,0.15)] bg-white"
        >
          {/* Ambient gradient glow overlays */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2251ff]/10 via-transparent to-[#2251ff]/10 pointer-events-none z-0" />
          <div 
            className="absolute top-0 right-0 w-80 h-80 rounded-full filter blur-[90px] pointer-events-none opacity-25"
            style={{ background: 'rgba(34, 81, 255, 0.4)' }}
          />
          <div 
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full filter blur-[90px] pointer-events-none opacity-20"
            style={{ background: 'rgba(34, 81, 255, 0.3)' }}
          />

          <div className="relative z-10 space-y-6">
            
            <h3 className="text-2xl md:text-3xl font-bold text-primary-dark font-serif">
              Build a Career That Makes an Impact
            </h3>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
              If you're looking for more than just a job—if you're seeking an environment where you can learn, grow, innovate, and make a meaningful contribution—<strong>Rahul B. Kavale &amp; Co.</strong> is the place for you. Join our team and build a rewarding career with a firm committed to excellence, client success, and professional development.
            </p>

            <div className="pt-4">
              <a
                href="#car-apply"
                className="inline-flex items-center gap-2 font-bold text-sm uppercase px-8 py-4 rounded-none text-white transition-all shadow-md hover:-translate-y-0.5"
                style={{ 
                  backgroundColor: 'lab(43% 35.41 -89.58)',
                  boxShadow: '0 4px 14px rgba(34,81,255,0.35)' 
                }}
              >
                Apply for a Position
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* ── 4. APPLICATION FORM ── */}
      <section id="car-apply" className="car-apply">
        <div className="car-apply__inner">
          <div className="car-apply__head">
            <span className="car-apply__chip">
              <span className="car-apply__chip-dot"></span>Apply now
            </span>
            <h2 className="car-apply__title">
              Submit your <em>application.</em>
            </h2>
            <p className="car-apply__sub">Tell us about yourself and attach your CV. Fields marked&nbsp;* are required.</p>
          </div>

          {submitted ? (
            <div className="text-center py-12 px-6 bg-emerald-50/50 border border-emerald-100 rounded-3xl space-y-4 max-w-xl mx-auto">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0b1e3d]">Application Submitted!</h3>
              <p className="text-slate-500 text-sm">
                Thank you for applying. Our talent acquisition desk will review your credentials and contact you for assessments shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="car-form" encType="multipart/form-data">
              <label className="car-field">
                <span className="car-field__lab">Full Name *</span>
                <input
                  type="text"
                  name="car-name"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label className="car-field">
                <span className="car-field__lab">Email *</span>
                <input
                  type="email"
                  name="car-email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </label>

              <label className="car-field">
                <span className="car-field__lab">Phone *</span>
                <input
                  type="tel"
                  name="car-phone"
                  required
                  autoComplete="tel"
                  placeholder="+91 98 0000 0000"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
              </label>

              <label className="car-field">
                <span className="car-field__lab">Qualification *</span>
                <input
                  type="text"
                  name="car-qualification"
                  required
                  placeholder="e.g. CA, MBA, B.Com"
                  value={form.qualification}
                  onChange={e => setForm({ ...form, qualification: e.target.value })}
                />
              </label>

              <label className="car-field">
                <span className="car-field__lab">Experience *</span>
                <input
                  type="text"
                  name="car-experience"
                  required
                  placeholder="e.g. 3 years"
                  value={form.experience}
                  onChange={e => setForm({ ...form, experience: e.target.value })}
                />
              </label>

              <label className="car-field">
                <span className="car-field__lab">Notice Period (days)</span>
                <input
                  type="number"
                  name="car-notice"
                  min="0"
                  max="500"
                  placeholder="e.g. 30"
                  value={form.notice}
                  onChange={e => setForm({ ...form, notice: e.target.value })}
                />
              </label>

              <label className="car-field">
                <span className="car-field__lab">Current CTC (LPA) *</span>
                <input
                  type="number"
                  name="car-current-ctc"
                  min="0"
                  step="0.1"
                  required
                  placeholder="e.g. 6"
                  value={form.currentCtc}
                  onChange={e => setForm({ ...form, currentCtc: e.target.value })}
                />
              </label>

              <label className="car-field">
                <span className="car-field__lab">Expected CTC (LPA) *</span>
                <input
                  type="number"
                  name="car-expect-ctc"
                  min="0"
                  step="0.1"
                  required
                  placeholder="e.g. 9"
                  value={form.expectCtc}
                  onChange={e => setForm({ ...form, expectCtc: e.target.value })}
                />
              </label>

              <label className="car-field car-field--full">
                <span className="car-field__lab">Address *</span>
                <input
                  type="text"
                  name="car-address"
                  required
                  autoComplete="street-address"
                  placeholder="City, State"
                  value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                />
              </label>

              <label className="car-field car-field--full">
                <span className="car-field__lab">How did you come to know about this job? *</span>
                <input
                  type="text"
                  name="car-source"
                  required
                  placeholder="e.g. Friend, LinkedIn, Advertisement, Website"
                  value={form.source}
                  onChange={e => setForm({ ...form, source: e.target.value })}
                />
              </label>

              <label className="car-field car-field--full car-field--file">
                <span className="car-field__lab">Upload Resume (PDF) *</span>
                <input
                  type="file"
                  name="car-resume"
                  accept="application/pdf,.pdf"
                  required
                  onChange={handleFileChange}
                />
                <span className="car-field__hint">PDF only, up to 5&nbsp;MB.</span>
              </label>

              <div className="car-form__actions">
                <button type="submit" className="car-form__btn">
                  <span>Submit Application</span>
                  <svg viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="0" y1="5" x2="12" y2="5"></line>
                    <polyline points="9,1 13,5 9,9"></polyline>
                  </svg>
                </button>
              </div>

              <p className="car-form__legal">
                By submitting, you consent to Rahul B. Kavale &amp; Co. processing your details for recruitment. We never share your information with third parties.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ── Styles ── */}
      <style>{`
        /* Hero styles */
        .car-hero {
          position: relative;
          min-height: clamp(400px, 50vh, 520px);
          color: #fff;
          overflow: hidden;
          isolation: isolate;
          background: #0f172a;
          display: flex;
          align-items: center;
          padding: 100px 20px 60px;
        }
        .car-hero__bg {
          position: absolute;
          inset: 0;
          z-index: -1;
          margin: 0;
        }
        .car-hero__bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .car-hero__scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.85) 60%, rgba(15,23,42,0.6) 100%);
        }
        .car-hero__inner {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
          padding: 0 40px;
        }
        .car-hero__chip-now {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 24px;
        }
        .car-hero__chip-dot {
          width: 6px;
          height: 6px;
          background: var(--accent);
          border-radius: 50%;
        }
        .car-hero__title {
          font-family: var(--font-serif);
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 700;
          line-height: 1.15;
          color: #fff;
          margin-bottom: 20px;
        }
        .car-hero__title em {
          font-style: italic;
          color: var(--accent);
        }
        .car-hero__sub {
          font-size: clamp(16px, 1.8vw, 19px);
          line-height: 1.6;
          color: rgba(255,255,255,0.85);
          max-width: 680px;
        }

        /* Application form section */
        .car-apply {
          background: #f8fafc;
          padding: clamp(56px, 8vw, 110px) clamp(20px, 5vw, 80px);
          background-image: radial-gradient(70% 55% at 100% 0%, rgba(34, 81, 255, 0.18), transparent 55%),
                            radial-gradient(70% 70% at 0% 100%, rgba(17, 24, 39, 0.04), transparent 55%);
        }
        .car-apply__inner {
          max-width: 800px;
          margin: 0 auto;
        }
        .car-apply__head {
          margin-bottom: 40px;
        }
        .car-apply__chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(34,81,255,0.06);
          color: #111827;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 6px 14px;
          border-radius: 0px;
          margin-bottom: 16px;
        }
        .car-apply__chip-dot {
          width: 6px;
          height: 6px;
          background: var(--accent);
          border-radius: 0%;
        }
        .car-apply__title {
          font-family: var(--font-serif);
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 700;
          line-height: 1.2;
          color: #111827;
          margin-bottom: 12px;
        }
        .car-apply__title em {
          font-style: italic;
          color: var(--accent);
        }
        .car-apply__sub {
          font-size: 15px;
          color: #64748b;
        }

        .car-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        @media (max-width: 640px) {
          .car-form {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
        .car-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .car-field--full {
          grid-column: 1 / -1;
        }
        .car-field__lab {
          font-size: 12px;
          font-weight: 600;
          color: #111827;
        }
        .car-field input, .car-field select, .car-field textarea {
          width: 100%;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 14px 18px;
          border-radius: 0px;
          font-family: var(--font-sans);
          font-size: 14px;
          color: #111827;
          transition: all 0.3s ease;
        }
        .car-field input:focus, .car-field select:focus, .car-field textarea:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 4px 12px rgba(34, 81, 255, 0.08);
        }
        .car-field--file input {
          padding: 10px 14px;
          cursor: pointer;
        }
        .car-field__hint {
          font-size: 11px;
          color: #94a3b8;
        }
        
        .car-form__actions {
          grid-column: 1 / -1;
          margin-top: 10px;
        }
        .car-form__btn {
          background-color: #111827 !important;
          color: #ffffff !important;
          border: none !important;
          border-radius: 0px;
          padding: 16px 36px;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(17,24,39,0.15);
        }
        .car-form__btn:hover {
          background-color: var(--accent) !important;
          box-shadow: 0 6px 20px rgba(34,81,255,0.25);
        }
        .car-form__btn svg {
          width: 16px;
          height: 16px;
          transition: transform 0.3s ease;
        }
        .car-form__btn:hover svg {
          transform: translateX(4px);
        }
        .car-form__legal {
          grid-column: 1 / -1;
          font-size: 11px;
          color: #94a3b8;
          line-height: 1.5;
        }

        /* Closing CTA Section */
        .car-close {
          background: #0f172a;
          padding: clamp(60px, 8vw, 100px) clamp(20px, 5vw, 80px);
          text-align: center;
          color: #ffffff;
        }
        .car-close__inner {
          max-width: 720px;
          margin: 0 auto;
        }
        .car-close__title {
          font-family: var(--font-serif);
          font-size: clamp(28px, 4.5vw, 44px);
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 20px;
        }
        .car-close__title em {
          font-style: italic;
          color: var(--accent);
        }
        .car-close__sub {
          font-size: clamp(15px, 1.8vw, 18px);
          line-height: 1.6;
          color: rgba(255,255,255,0.8);
          margin-bottom: 35px;
        }
        .car-close__btn {
          background-color: #ffffff !important;
          color: #111827 !important;
          border: none !important;
          border-radius: 0px;
          padding: 16px 40px;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 16px rgba(0,0,0,0.1);
        }
        .car-close__btn:hover {
          background-color: var(--accent) !important;
          color: #ffffff !important;
          box-shadow: 0 6px 20px rgba(34,81,255,0.3);
        }
        .car-close__btn svg {
          width: 14px;
          height: 14px;
          transition: transform 0.3s ease;
        }
        .car-close__btn:hover svg {
          transform: translateX(4px);
        }
      `}</style>
    </div>
  );
}

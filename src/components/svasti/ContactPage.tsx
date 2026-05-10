'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const subjectOptions = [
  'General Inquiry',
  'Partnership',
  'Technical Support',
  'Feedback',
  'Emergency',
] as const;

const initialFormData: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData(initialFormData);
    // Reset success message after 5s
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 max-w-[1200px] mx-auto px-6 md:px-12"
    >
      {/* Page Header */}
      <div className="text-center mb-16 pt-8">
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[40px] sm:leading-[48px] md:leading-[56px] mb-4 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">
          Get in Touch
        </h1>
        <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
          Have a question, partnership proposal, or need support? We&apos;d love to hear from you. Our team typically responds within 24 hours.
        </p>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 pb-24">
        {/* Left - Form */}
        <div className="lg:col-span-3">
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-2xl bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] text-sm font-medium flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-[#00193c] mb-1.5">
                Full Name <span className="text-[#ef4444]">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#f1f5f9] text-[#191c1e] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20 transition-all text-[15px]"
              />
            </div>

            {/* Email + Phone Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#00193c] mb-1.5">
                  Email <span className="text-[#ef4444]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#f1f5f9] text-[#191c1e] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20 transition-all text-[15px]"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#00193c] mb-1.5">
                  Phone <span className="text-[#94a3b8] font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+977 9XXXXXXXXX"
                  className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#f1f5f9] text-[#191c1e] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20 transition-all text-[15px]"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-[#00193c] mb-1.5">
                Subject <span className="text-[#ef4444]">*</span>
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#f1f5f9] text-[#191c1e] focus:outline-none focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20 transition-all text-[15px] appearance-none cursor-pointer"
              >
                <option value="" disabled>
                  Select a subject
                </option>
                {subjectOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#00193c] mb-1.5">
                Message <span className="text-[#ef4444]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell us how we can help..."
                className="w-full px-4 py-3.5 rounded-2xl bg-white border border-[#f1f5f9] text-[#191c1e] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20 transition-all text-[15px] resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto bg-gradient-to-r from-[#00193c] to-[#0e4a7a] text-white px-10 py-3.5 rounded-2xl font-semibold text-[15px] shadow-[0_4px_24px_rgba(0,25,60,0.12)] hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
                  Sending...
                </span>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>

        {/* Right - Contact Info Cards */}
        <div className="lg:col-span-2 space-y-5">
          {/* Address */}
          <div className="bg-white p-6 rounded-2xl border border-[#f1f5f9] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f0f7ff] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#38bdf8] text-[24px]">location_on</span>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#00193c] mb-1">Our Address</h3>
                <p className="text-[14px] text-[#64748b] leading-relaxed">
                  Gairidhara, Kathmandu<br />
                  Bagmati Province, Nepal
                </p>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="bg-white p-6 rounded-2xl border border-[#f1f5f9] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f0f7ff] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#38bdf8] text-[24px]">call</span>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#00193c] mb-1">Phone</h3>
                <p className="text-[14px] text-[#64748b] leading-relaxed">
                  +977 01-4567890<br />
                  Mon - Fri, 9:00 AM - 5:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white p-6 rounded-2xl border border-[#f1f5f9] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f0f7ff] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#38bdf8] text-[24px]">mail</span>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#00193c] mb-1">Email</h3>
                <p className="text-[14px] text-[#64748b] leading-relaxed">
                  hello@svasti.gov.np<br />
                  We reply within 24 hours
                </p>
              </div>
            </div>
          </div>

          {/* Emergency */}
          <div className="bg-white p-6 rounded-2xl border border-[#fef2f2] hover:shadow-[0_8px_32px_rgba(239,68,68,0.06)] transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#fef2f2] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#ef4444] text-[24px]">emergency</span>
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#ef4444] mb-1">Emergency</h3>
                <p className="text-[14px] text-[#64748b] leading-relaxed">
                  +977 01-1122334<br />
                  Available 24/7 for urgent matters
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.main>
  );
}

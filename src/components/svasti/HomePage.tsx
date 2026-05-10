'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageName } from './Navbar';

interface HomePageProps {
  onNavigate: (page: PageName) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white"
    >
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-[#f0f7ff] px-5 py-2 rounded-full border border-[#bfdbfe]/50">
            <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse"></span>
            <span className="text-[13px] font-medium tracking-wide text-[#0c4a6e]">
              Nepal Focus &middot; Free for Doctors
            </span>
          </div>

          {/* Headline with gradient */}
          <h1 className="text-[40px] sm:text-[48px] md:text-[56px] font-bold leading-[1.08] tracking-tight">
            <span className="bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#0ea5e9] bg-clip-text text-transparent">
              Universal Health
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#00193c] to-[#0369a1] bg-clip-text text-transparent">
              For All of Nepal
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-[17px] leading-[1.7] text-[#64748b] max-w-[460px]">
            Svasti Nepal is the unified digital health platform for the nation. We prioritize rural areas and needy citizens, providing a seamless ecosystem across all 77 districts.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="bg-[#00193c] text-white px-8 py-4 rounded-2xl flex items-center gap-2.5 text-[17px] font-medium shadow-[0_4px_24px_rgba(0,25,60,0.12)] hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
              Start Consultation
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="bg-white border border-[#e2e8f0] text-[#00193c] px-8 py-4 rounded-2xl text-[17px] font-medium hover:bg-[#f8fafc] hover:border-[#cbd5e1] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Our Services
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-[#f1f5f9]">
            <div className="space-y-1">
              <div className="text-[28px] font-bold bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] bg-clip-text text-transparent">15+</div>
              <div className="text-[13px] text-[#94a3b8] font-medium">Hilly Districts</div>
            </div>
            <div className="space-y-1">
              <div className="text-[28px] font-bold bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] bg-clip-text text-transparent">25k+</div>
              <div className="text-[13px] text-[#94a3b8] font-medium">Underserved Patients</div>
            </div>
            <div className="space-y-1">
              <div className="text-[28px] font-bold bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] bg-clip-text text-transparent">100+</div>
              <div className="text-[13px] text-[#94a3b8] font-medium">Remote Clinics</div>
            </div>
            <div className="space-y-1">
              <div className="text-[28px] font-bold bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] bg-clip-text text-transparent">24/7</div>
              <div className="text-[13px] text-[#94a3b8] font-medium">Satellite Reach</div>
            </div>
          </div>
        </div>

        {/* Hero Video / Image Area */}
        <div className="relative">
          {/* Floating Badge */}
          <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-white/90 backdrop-blur-xl shadow-lg px-5 py-3 rounded-full flex items-center gap-2.5 z-10 border border-[#e2e8f0]/60">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-[13px] font-semibold text-[#00193c] hidden sm:inline">Network Active in Hills</span>
            <span className="text-[13px] font-semibold text-[#00193c] sm:hidden">Active</span>
          </div>

          {/* Video Container with fallback poster */}
          <div className="w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,25,60,0.08)] bg-gradient-to-br from-[#f0f7ff] via-white to-[#e0f2fe] relative">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster="/hero-poster.png"
              className="w-full h-full object-cover"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            {/* Gradient overlay for polish */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#00193c]/5 via-transparent to-[#0ea5e9]/5 pointer-events-none rounded-[2.5rem]"></div>
          </div>

          {/* Decorative blur circle */}
          <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#38bdf8]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#0ea5e9]/8 rounded-full blur-3xl pointer-events-none"></div>
        </div>
      </section>

      {/* Ecosystem Bento Grid */}
      <section className="bg-[#fafbfc] py-24 md:py-32">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="text-center space-y-5 mb-20">
            <div className="inline-flex items-center gap-2 text-[#38bdf8]">
              <span className="material-symbols-outlined text-[22px]">hub</span>
              <span className="text-[13px] font-semibold uppercase tracking-widest text-[#38bdf8]">Ecosystem</span>
            </div>
            <h2 className="text-[32px] sm:text-[40px] font-bold leading-tight bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#0ea5e9] bg-clip-text text-transparent">
              Universal Health Ecosystem
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#64748b] max-w-[580px] mx-auto">
              A complete network of doctors, nurses, and diagnostics at the lowest possible rates for all 77 districts of Nepal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Large gradient card */}
            <div className="md:col-span-1 md:row-span-2 p-8 rounded-[2rem] flex flex-col justify-end min-h-[420px] relative overflow-hidden group" style={{ background: 'linear-gradient(145deg, #1e3a5f 0%, #00193c 100%)' }}>
              <div className="absolute top-8 left-8 text-white/[0.06]">
                <span className="material-symbols-outlined text-[140px]">medical_services</span>
              </div>
              <div className="z-10 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-[#38bdf8]/15 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#38bdf8] text-[24px]">medical_services</span>
                </div>
                <h3 className="text-[22px] font-semibold leading-snug text-white">
                  Freelance Doctors & Nurses
                </h3>
                <p className="text-[#94a3b8] text-[15px] leading-relaxed">
                  Connect with verified medical professionals for on-call consultations, home care, and nursing at unbeatable rates.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/[0.07] backdrop-blur-md px-4 py-2 rounded-full text-[12px] text-[#cbd5e1] font-medium tracking-wide">Home Care</span>
                  <span className="bg-white/[0.07] backdrop-blur-md px-4 py-2 rounded-full text-[12px] text-[#cbd5e1] font-medium tracking-wide">Verified Staff</span>
                </div>
              </div>
            </div>

            {/* Diagnostic Lab */}
            <div className="md:col-span-2 bg-white p-8 flex flex-col md:flex-row gap-6 items-center rounded-2xl border border-[#f1f5f9] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-shadow duration-300">
              <div className="bg-[#f0f7ff] p-4 rounded-2xl flex-shrink-0">
                <span className="material-symbols-outlined text-[#38bdf8] text-[36px]">database</span>
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-[19px] font-semibold text-[#00193c]">Diagnostic Lab Integration</h3>
                <p className="text-[15px] leading-relaxed text-[#64748b]">Book tests from any partner lab across Nepal and get your reports synced directly to your Svasti health vault.</p>
              </div>
              <span className="material-symbols-outlined text-[#cbd5e1] text-[20px] group-hover:translate-x-1 transition-transform hidden md:block">arrow_forward</span>
            </div>

            {/* Health Insurance */}
            <div className="bg-white p-8 flex justify-between items-center group cursor-pointer rounded-2xl border border-[#f1f5f9] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] hover:border-[#e2e8f0] transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#f0f7ff] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[#38bdf8] text-[22px]">health_and_safety</span>
                </div>
                <h3 className="text-[17px] font-semibold text-[#00193c]">Health Insurance Support</h3>
              </div>
              <span className="material-symbols-outlined text-[#cbd5e1] text-[20px] group-hover:translate-x-1 group-hover:text-[#38bdf8] transition-all">arrow_forward</span>
            </div>

            {/* Lowest Rates */}
            <div className="bg-white p-8 flex justify-between items-center group cursor-pointer rounded-2xl border border-[#f1f5f9] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] hover:border-[#e2e8f0] transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#f0f7ff] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[#38bdf8] text-[22px]">verified</span>
                </div>
                <h3 className="text-[17px] font-semibold text-[#00193c]">Lowest Rates Guarantee</h3>
              </div>
              <span className="material-symbols-outlined text-[#cbd5e1] text-[20px] group-hover:translate-x-1 group-hover:text-[#38bdf8] transition-all">verified</span>
            </div>

            {/* Research Platform */}
            <div className="md:col-span-3 bg-white p-8 flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl border border-[#f1f5f9] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-shadow duration-300">
              <div className="flex items-center gap-5">
                <div className="bg-[#f0f7ff] p-4 rounded-2xl flex-shrink-0">
                  <span className="material-symbols-outlined text-[#38bdf8] text-[32px]">science</span>
                </div>
                <div>
                  <h3 className="text-[19px] font-semibold text-[#00193c]">Svasti Research Platform</h3>
                  <p className="text-[15px] leading-relaxed text-[#64748b] max-w-xl">A unified environment for clinical research and data-driven health policy. Free tools for health professionals.</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('research')}
                className="flex items-center gap-2 text-[15px] font-semibold text-[#38bdf8] hover:text-[#0284c7] transition-colors flex-shrink-0"
              >
                Explore Research Hub
                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">trending_flat</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="relative rounded-[2.5rem] md:rounded-[3rem] overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#00193c] via-[#0e2a4a] to-[#002d62]"></div>

          {/* Subtle pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

          <div className="relative z-10 p-10 sm:p-14 md:p-20 text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md px-5 py-2 rounded-full border border-white/[0.08]">
              <span className="material-symbols-outlined text-[#38bdf8] text-[18px]">favorite</span>
              <span className="text-[13px] font-medium text-[#e2e8f0] tracking-wide">Our Mission</span>
            </div>

            <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[1.1] max-w-3xl mx-auto">
              <span className="text-white">Digitizing Care for All </span>
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#7dd3fc] to-[#38bdf8] bg-clip-text text-transparent">
                77 Districts
              </span>
              <span className="text-white"> of Nepal.</span>
            </h2>

            <p className="text-[17px] leading-[1.7] text-[#94a3b8] max-w-lg mx-auto">
              Join the movement to provide quality health services to the poor and marginalized in our beautiful mountains.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button className="bg-white text-[#00193c] px-10 py-4 rounded-2xl text-[17px] font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                Support Our Mission
              </button>
              <button className="bg-white/[0.06] backdrop-blur-md border border-white/[0.1] text-white px-10 py-4 rounded-2xl text-[17px] font-medium hover:bg-white/[0.12] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                Our Community Story
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PageName } from './Navbar';

interface HomePageProps {
  onNavigate: (page: PageName) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-24"
    >
      {/* Hero Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#f2f4f6] px-4 py-1.5 rounded-full border border-[#c4c6d1]/30">
            <span className="w-2 h-2 rounded-full bg-[#b60e3d]"></span>
            <span className="text-xs font-medium uppercase tracking-widest text-[#43474f]">Nepal Focus: Free for Doctors</span>
          </div>
          <h1 className="text-[36px] sm:text-[40px] md:text-[48px] font-bold leading-[44px] sm:leading-[52px] md:leading-[56px] tracking-tight text-[#00193c]">
            Universal Health For All of <span className="text-[#b60e3d]">Nepal</span>
          </h1>
          <p className="text-lg leading-7 text-[#43474f] max-w-lg">
            Svasti Nepal is the unified digital health platform for the nation. We prioritize rural areas and needy citizens, providing a seamless ecosystem across all 77 districts.
          </p>
          <div className="flex flex-wrap gap-4 pt-6">
            <button className="bg-[#00193c] text-white px-8 py-4 rounded-xl flex items-center gap-2 text-xl font-medium shadow-lg hover:shadow-xl transition-all">
              Start Consultation <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="bg-white border border-[#c4c6d1] text-[#00193c] px-8 py-4 rounded-xl text-xl font-medium hover:bg-[#f2f4f6] transition-all"
            >
              Our Services
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10">
            <div className="space-y-1">
              <div className="text-2xl font-semibold text-[#00193c]">15+</div>
              <div className="text-xs uppercase text-[#43474f] tracking-wider">Hilly Districts</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-semibold text-[#00193c]">25k+</div>
              <div className="text-xs uppercase text-[#43474f] tracking-wider">Underserved Patients</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-semibold text-[#00193c]">100+</div>
              <div className="text-xs uppercase text-[#43474f] tracking-wider">Remote Clinics</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-semibold text-[#00193c]">24/7</div>
              <div className="text-xs uppercase text-[#43474f] tracking-wider">Satellite Reach</div>
            </div>
          </div>
        </div>

        {/* Doctor Image Placeholder */}
        <div className="relative">
          <div className="absolute -top-4 -right-4 bg-white shadow-lg px-6 py-3 rounded-full flex items-center gap-2 z-10 border border-[#c4c6d1]/20">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-bold text-[#00193c] uppercase hidden sm:inline">Network Active in Hills</span>
            <span className="text-sm font-bold text-[#00193c] uppercase sm:hidden">Active</span>
          </div>
          <div className="w-full aspect-[4/5] bg-gradient-to-br from-[#d7e2ff] to-[#e0e3e5] rounded-[3rem] shadow-2xl flex items-center justify-center">
            <span className="material-symbols-outlined text-[120px] text-[#00193c]/20">person</span>
          </div>
        </div>
      </section>

      {/* Ecosystem Bento Grid */}
      <section className="bg-[#eceef0] py-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-[32px] sm:leading-[36px] md:leading-[40px] text-[#00193c]">Universal Health Ecosystem</h2>
            <p className="text-base leading-6 text-[#43474f] max-w-2xl mx-auto">
              A complete network of doctors, nurses, and diagnostics at the lowest possible rates for all 77 districts of Nepal.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Large gradient card */}
            <div className="md:col-span-1 md:row-span-2 p-6 rounded-[2rem] flex flex-col justify-end min-h-[400px] relative overflow-hidden group" style={{ background: 'linear-gradient(135deg, #3e5e95 0%, #00193c 100%)' }}>
              <div className="absolute top-8 left-8 text-white/10">
                <span className="material-symbols-outlined text-[120px]">medical_services</span>
              </div>
              <div className="z-10 space-y-6">
                <h3 className="text-2xl font-semibold leading-8 text-white">Freelance Doctors & Nurses</h3>
                <p className="text-[#7796d1] text-base">Connect with verified medical professionals for on-call consultations, home care, and nursing at unbeatable rates.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white uppercase tracking-wider">Home Care</span>
                  <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white uppercase tracking-wider">Verified Staff</span>
                </div>
              </div>
            </div>

            {/* Diagnostic Lab */}
            <div className="md:col-span-2 bg-white p-6 flex flex-col md:flex-row gap-6 items-center" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)', borderRadius: '16px' }}>
              <div className="bg-[#eceef0] p-4 rounded-2xl flex-shrink-0">
                <span className="material-symbols-outlined text-[#00193c] text-[40px]">database</span>
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-xl font-medium text-[#00193c]">Diagnostic Lab Integration</h3>
                <p className="text-base text-[#43474f]">Book tests from any partner lab across Nepal and get your reports synced directly to your Svasti health vault.</p>
              </div>
            </div>

            {/* Health Insurance */}
            <div className="bg-white p-6 flex justify-between items-center group cursor-pointer hover:bg-[#f2f4f6] transition-colors" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)', borderRadius: '16px' }}>
              <h3 className="text-xl font-medium text-[#00193c] w-2/3">Health Insurance Support</h3>
              <span className="material-symbols-outlined text-[#002d62] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>

            {/* Lowest Rates */}
            <div className="bg-white p-6 flex justify-between items-center group cursor-pointer hover:bg-[#f2f4f6] transition-colors" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)', borderRadius: '16px' }}>
              <h3 className="text-xl font-medium text-[#00193c] w-2/3">Lowest Rates Guarantee</h3>
              <span className="material-symbols-outlined text-[#002d62] group-hover:translate-x-1 transition-transform">verified</span>
            </div>

            {/* Research Platform */}
            <div className="md:col-span-3 bg-white p-6 flex flex-col md:flex-row items-center justify-between gap-6" style={{ boxShadow: '0px 4px 20px rgba(0,33,71,0.05)', borderRadius: '16px' }}>
              <div className="flex items-center gap-6">
                <div className="bg-[#002d62] p-4 rounded-2xl flex-shrink-0">
                  <span className="material-symbols-outlined text-[#7796d1] text-[32px]">science</span>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-[#00193c]">Svasti Research Platform</h3>
                  <p className="text-base text-[#43474f] max-w-xl">A unified environment for clinical research and data-driven health policy. Free tools for health professionals.</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('research')}
                className="text-sm font-medium text-[#00193c] flex items-center gap-2 group flex-shrink-0"
              >
                Explore Research Hub <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">trending_flat</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16">
        <div className="bg-[#00193c] p-8 sm:p-12 md:p-16 rounded-[2rem] md:rounded-[3rem] text-center space-y-10 relative overflow-hidden">
          <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[40px] sm:leading-[48px] md:leading-[56px] text-white max-w-3xl mx-auto relative z-10">
            Digitizing Care for All <span className="text-[#d7e2ff]">77 Districts</span> of Nepal.
          </h2>
          <p className="text-lg text-[#7796d1] max-w-xl mx-auto relative z-10">
            Join the movement to provide quality health services to the poor and marginalized in our beautiful mountains.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6 relative z-10">
            <button className="bg-white text-[#00193c] px-10 py-4 rounded-xl text-xl font-medium hover:shadow-xl transition-all">
              Support Our Mission
            </button>
            <button className="bg-[#002d62]/30 border border-[#7796d1]/20 text-white px-10 py-4 rounded-xl text-xl font-medium hover:bg-[#002d62]/50 transition-all">
              Our Community Story
            </button>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

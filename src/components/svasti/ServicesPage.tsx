'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 max-w-[1280px] mx-auto px-4 md:px-12"
    >
      {/* Hero */}
      <div className="text-center mb-16 pt-8">
        <div className="inline-flex items-center gap-2 bg-[#d7e2ff] text-[#001b3f] px-4 py-1.5 rounded-full text-xs font-bold mb-6">
          <span className="material-symbols-outlined text-lg">hub</span>
          Universal Health Ecosystem for Nepal
        </div>
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[40px] sm:leading-[48px] md:leading-[56px] text-[#00193c] mb-4">
          Empowering Citizens,<br />Affordable Digital Care
        </h1>
        <p className="text-lg text-[#43474f] max-w-2xl mx-auto">
          Svasti Nepal unifies doctors, labs, and insurance into one national healthcare system.
        </p>
      </div>

      {/* Service Offering Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {/* Rural Outreach */}
        <div className="group bg-white p-6 rounded-xl border border-[#c4c6d1]/30 hover:border-[#00193c]/30 transition-all flex flex-col">
          <div className="w-12 h-12 rounded-full bg-[#00193c]/5 flex items-center justify-center text-[#00193c] mb-6">
            <span className="material-symbols-outlined text-[28px]">videocam</span>
          </div>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">Rural Outreach & Tele-Health</h3>
          <p className="text-base text-[#43474f] flex-grow">Prioritizing remote districts with HD video consultations and satellite-link compatible health portals.</p>
        </div>

        {/* Health Wallet */}
        <div className="group bg-white p-6 rounded-xl border border-[#c4c6d1]/30 hover:border-[#00193c]/30 transition-all flex flex-col">
          <div className="w-12 h-12 rounded-full bg-[#00193c]/5 flex items-center justify-center text-[#00193c] mb-6">
            <span className="material-symbols-outlined text-[28px]">account_balance_wallet</span>
          </div>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">Citizen Health Wallet & AI</h3>
          <p className="text-base text-[#43474f] flex-grow">A unified interface for records, insurance claims, and 24/7 personalized care via Svasti AI Helper.</p>
        </div>

        {/* Affordable Meds */}
        <div className="group bg-white p-6 rounded-xl border border-[#c4c6d1]/30 hover:border-[#00193c]/30 transition-all flex flex-col">
          <div className="w-12 h-12 rounded-full bg-[#00193c]/5 flex items-center justify-center text-[#00193c] mb-6">
            <span className="material-symbols-outlined text-[28px]">medical_services</span>
          </div>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">Affordable Meds & Labs</h3>
          <p className="text-base text-[#43474f] flex-grow">Automated report syncing from any lab in Nepal and home delivery of medicines.</p>
        </div>

        {/* Freelance Care - Accent */}
        <div className="group bg-[#00193c] p-6 rounded-xl shadow-lg flex flex-col text-white">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white mb-6">
            <span className="material-symbols-outlined text-[28px]">groups</span>
          </div>
          <h3 className="text-xl font-medium mb-2">Freelance Care Network</h3>
          <p className="text-base opacity-90 flex-grow">Access to freelance doctors and nurses for home checkups and specialized community care.</p>
        </div>
      </div>

      {/* Hospital Operating System */}
      <section className="mb-16 py-16 px-6 rounded-3xl bg-[#eceef0] border border-[#c4c6d1]/20">
        <div className="text-center mb-16">
          <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-[32px] sm:leading-[36px] md:leading-[40px] text-[#00193c] mb-2">Hospital Operating System</h2>
          <p className="text-[#43474f]">Full hospital automation system for modern healthcare facilities.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#c4c6d1]/10">
            <span className="material-symbols-outlined text-[#00193c] mb-2">payments</span>
            <h4 className="font-bold text-[#00193c] mb-1">Smart Billing</h4>
            <p className="text-xs text-[#43474f]">Automated insurance adjudication systems for faster processing.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#c4c6d1]/10">
            <span className="material-symbols-outlined text-[#00193c] mb-2">science</span>
            <h4 className="font-bold text-[#00193c] mb-1">Advanced LIS</h4>
            <p className="text-xs text-[#43474f]">Laboratory Information System with machine-to-cloud lab results ingestion.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#c4c6d1]/10">
            <span className="material-symbols-outlined text-[#00193c] mb-2">badge</span>
            <h4 className="font-bold text-[#00193c] mb-1">Care Team HR</h4>
            <p className="text-xs text-[#43474f]">Efficient shift scheduling and coordination for medical staff.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#c4c6d1]/10">
            <span className="material-symbols-outlined text-[#00193c] mb-2">inventory_2</span>
            <h4 className="font-bold text-[#00193c] mb-1">Supply Chain</h4>
            <p className="text-xs text-[#43474f]">End-to-end logistics tracking for medications and equipment.</p>
          </div>
        </div>
      </section>

      {/* Clinical AI System */}
      <section className="mb-16 overflow-hidden rounded-3xl bg-[#00193c] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 sm:p-12 md:p-16 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold mb-6 w-fit">
              <span className="material-symbols-outlined text-lg">settings_suggest</span>
              Clinical AI System
            </div>
            <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-[32px] sm:leading-[36px] md:leading-[40px] mb-6">Intelligent Clinical Support</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#ffb2b8]">check_circle</span>
                <div>
                  <p className="font-bold">Contraindication Detection</p>
                  <p className="text-xs opacity-80">Real-time alerts for drug-drug and drug-condition conflicts.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#ffb2b8]">check_circle</span>
                <div>
                  <p className="font-bold">Allergy Checking</p>
                  <p className="text-xs opacity-80">Automated verification against patient&apos;s known allergy profile.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#ffb2b8]">check_circle</span>
                <div>
                  <p className="font-bold">Dose Optimization</p>
                  <p className="text-xs opacity-80">Personalized dosage suggestions based on patient metrics.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#ffb2b8]">check_circle</span>
                <div>
                  <p className="font-bold">Better Alternatives</p>
                  <p className="text-xs opacity-80">AI-driven recommendations for cost-effective or more effective medications.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-[#002d62] p-8 sm:p-12 md:p-16 flex items-center justify-center relative">
            <div className="bg-[#f7f9fb] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden text-[#191c1e]">
              <div className="p-4 border-b border-[#c4c6d1]/20 flex justify-between items-center bg-[#f7f9fb]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00193c]">stethoscope</span>
                  <span className="font-bold text-sm">Doctor Panel</span>
                </div>
              </div>
              <div className="p-6">
                <div className="bg-[#00193c]/5 p-4 rounded-xl mb-4 border-l-4 border-[#00193c]">
                  <p className="text-[#00193c] font-bold text-sm">Azithromycin 500mg</p>
                  <p className="text-xs text-[#43474f]">Recommended alternative</p>
                </div>
                <button className="w-full bg-[#00193c] text-white py-3 rounded-lg font-bold transition-transform active:scale-95 shadow-md">
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16">
        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold text-[#00193c] mb-4">Ready to modernize?</h2>
        <p className="text-[#43474f] mb-8">Join Nepal&apos;s digital healthcare system</p>
        <button className="bg-[#00193c] text-white px-10 py-6 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl hover:brightness-110 transition-all">
          Partner With Us
        </button>
      </section>
    </motion.main>
  );
}

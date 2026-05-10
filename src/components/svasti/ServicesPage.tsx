'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24 max-w-[1200px] mx-auto px-6 md:px-12"
    >
      {/* Hero */}
      <div className="text-center mb-16 pt-8">
        <div className="inline-flex items-center gap-2 bg-[#f0f7ff] text-[#0c4a6e] px-4 py-1.5 rounded-full text-xs font-bold mb-6 border border-[#bfdbfe]/50">
          <span className="material-symbols-outlined text-[#38bdf8] text-lg">hub</span>
          Universal Health Ecosystem for Nepal
        </div>
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[40px] sm:leading-[48px] md:leading-[56px] mb-4 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">
          Empowering Citizens,<br />Affordable Digital Care
        </h1>
        <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
          Svasti Nepal unifies doctors, labs, and insurance into one national healthcare system.
        </p>
      </div>

      {/* Service Offering Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {/* Rural Outreach */}
        <div className="group bg-white p-6 rounded-2xl border border-[#f1f5f9] hover:border-[#e2e8f0] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all flex flex-col">
          <div className="w-12 h-12 rounded-xl bg-[#f0f7ff] flex items-center justify-center text-[#38bdf8] mb-6">
            <span className="material-symbols-outlined text-[28px]">videocam</span>
          </div>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">Rural Outreach & Tele-Health</h3>
          <p className="text-base text-[#64748b] flex-grow">Prioritizing remote districts with HD video consultations and satellite-link compatible health portals.</p>
        </div>

        {/* Health Wallet */}
        <div className="group bg-white p-6 rounded-2xl border border-[#f1f5f9] hover:border-[#e2e8f0] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all flex flex-col">
          <div className="w-12 h-12 rounded-xl bg-[#f0f7ff] flex items-center justify-center text-[#38bdf8] mb-6">
            <span className="material-symbols-outlined text-[28px]">account_balance_wallet</span>
          </div>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">Citizen Health Wallet & AI</h3>
          <p className="text-base text-[#64748b] flex-grow">A unified interface for records, insurance claims, and 24/7 personalized care via Svasti AI Helper.</p>
        </div>

        {/* Affordable Meds */}
        <div className="group bg-white p-6 rounded-2xl border border-[#f1f5f9] hover:border-[#e2e8f0] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all flex flex-col">
          <div className="w-12 h-12 rounded-xl bg-[#f0f7ff] flex items-center justify-center text-[#38bdf8] mb-6">
            <span className="material-symbols-outlined text-[28px]">medical_services</span>
          </div>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">Affordable Meds & Labs</h3>
          <p className="text-base text-[#64748b] flex-grow">Automated report syncing from any lab in Nepal and home delivery of medicines.</p>
        </div>

        {/* Freelance Care - Accent */}
        <div className="group bg-[#00193c] p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,25,60,0.12)] flex flex-col text-white">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white mb-6">
            <span className="material-symbols-outlined text-[28px]">groups</span>
          </div>
          <h3 className="text-xl font-medium mb-2">Freelance Care Network</h3>
          <p className="text-base text-[#94a3b8] flex-grow">Access to freelance doctors and nurses for home checkups and specialized community care.</p>
        </div>
      </div>

      {/* Hospital Operating System */}
      <section className="mb-16 py-16 px-6 md:px-12 rounded-3xl bg-[#fafbfc] border border-[#f1f5f9]">
        <div className="text-center mb-16">
          <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-[32px] sm:leading-[36px] md:leading-[40px] text-[#00193c] mb-2">Hospital Operating System</h2>
          <p className="text-[#64748b]">Full hospital automation system for modern healthcare facilities.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,25,60,0.04)] border border-[#f1f5f9]">
            <span className="material-symbols-outlined text-[#38bdf8] mb-2">payments</span>
            <h4 className="font-bold text-[#00193c] mb-1">Smart Billing</h4>
            <p className="text-xs text-[#64748b]">Automated insurance adjudication systems for faster processing.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,25,60,0.04)] border border-[#f1f5f9]">
            <span className="material-symbols-outlined text-[#38bdf8] mb-2">science</span>
            <h4 className="font-bold text-[#00193c] mb-1">Advanced LIS</h4>
            <p className="text-xs text-[#64748b]">Laboratory Information System with machine-to-cloud lab results ingestion.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,25,60,0.04)] border border-[#f1f5f9]">
            <span className="material-symbols-outlined text-[#38bdf8] mb-2">badge</span>
            <h4 className="font-bold text-[#00193c] mb-1">Care Team HR</h4>
            <p className="text-xs text-[#64748b]">Efficient shift scheduling and coordination for medical staff.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(0,25,60,0.04)] border border-[#f1f5f9]">
            <span className="material-symbols-outlined text-[#38bdf8] mb-2">inventory_2</span>
            <h4 className="font-bold text-[#00193c] mb-1">Supply Chain</h4>
            <p className="text-xs text-[#64748b]">End-to-end logistics tracking for medications and equipment.</p>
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
                <span className="material-symbols-outlined text-[#38bdf8]">check_circle</span>
                <div>
                  <p className="font-bold">Contraindication Detection</p>
                  <p className="text-xs text-[#94a3b8]">Real-time alerts for drug-drug and drug-condition conflicts.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#38bdf8]">check_circle</span>
                <div>
                  <p className="font-bold">Allergy Checking</p>
                  <p className="text-xs text-[#94a3b8]">Automated verification against patient&apos;s known allergy profile.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#38bdf8]">check_circle</span>
                <div>
                  <p className="font-bold">Dose Optimization</p>
                  <p className="text-xs text-[#94a3b8]">Personalized dosage suggestions based on patient metrics.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#38bdf8]">check_circle</span>
                <div>
                  <p className="font-bold">Better Alternatives</p>
                  <p className="text-xs text-[#94a3b8]">AI-driven recommendations for cost-effective or more effective medications.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-[#002d62] p-8 sm:p-12 md:p-16 flex items-center justify-center relative">
            <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,25,60,0.15)] w-full max-w-md overflow-hidden text-[#191c1e]">
              <div className="p-4 border-b border-[#f1f5f9] flex justify-between items-center bg-white">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00193c]">stethoscope</span>
                  <span className="font-bold text-sm">Doctor Panel</span>
                </div>
              </div>
              <div className="p-6">
                <div className="bg-[#f8fafc] p-4 rounded-xl mb-4 border-l-4 border-[#00193c]">
                  <p className="text-[#00193c] font-bold text-sm">Azithromycin 500mg</p>
                  <p className="text-xs text-[#64748b]">Recommended alternative</p>
                </div>
                <button className="w-full bg-[#00193c] text-white py-3 rounded-xl font-bold transition-transform active:scale-[0.98] shadow-[0_4px_24px_rgba(0,25,60,0.12)] hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02]">
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI-Powered Pregnancy Support */}
      <section className="mb-16 overflow-hidden rounded-3xl bg-[#fafbfc] border border-[#f1f5f9]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left - Description */}
          <div className="p-8 sm:p-12 md:p-16 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-[#f0f7ff] px-4 py-1.5 rounded-full text-xs font-bold mb-6 w-fit">
              <span className="material-symbols-outlined text-[#38bdf8] text-lg">pregnant_woman</span>
              Mother & Child Care
            </div>
            <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight mb-4 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">
              AI-Powered Pregnancy Support
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#64748b] mb-6 max-w-md">
              Our AI chatbot provides 24/7 personalized prenatal care guidance, nutrition advice, and health monitoring for expectant mothers across Nepal.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#38bdf8] text-[20px]">check_circle</span>
                <span className="text-[15px] text-[#43474f]">Trimester-specific health guidance</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#38bdf8] text-[20px]">check_circle</span>
                <span className="text-[15px] text-[#43474f]">Nutrition & diet recommendations</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#38bdf8] text-[20px]">check_circle</span>
                <span className="text-[15px] text-[#43474f]">Symptom checker & risk alerts</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <button className="bg-[#00193c] text-white px-8 py-3.5 rounded-xl font-semibold text-[15px] shadow-[0_4px_24px_rgba(0,25,60,0.12)] hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                Start Chatting
              </button>
              <button className="bg-white border border-[#e2e8f0] text-[#00193c] px-8 py-3.5 rounded-xl font-medium text-[15px] hover:bg-[#f8fafc] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                Learn More
              </button>
            </div>
          </div>

          {/* Right - Chat Mockup */}
          <div className="p-8 sm:p-12 md:p-16 flex items-center justify-center bg-gradient-to-br from-[#f0f7ff] to-[#e0f2fe]/30">
            <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,25,60,0.08)] w-full max-w-sm overflow-hidden border border-[#f1f5f9]">
              {/* Chat Header */}
              <div className="px-5 py-4 border-b border-[#f1f5f9] flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38bdf8] to-[#0284c7] flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[18px]">smart_toy</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#00193c]">Svasti AI</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span className="text-[11px] text-emerald-600 font-medium">ONLINE NOW</span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[#cbd5e1] text-[20px]">more_vert</span>
              </div>

              {/* Chat Messages */}
              <div className="p-5 space-y-4 min-h-[240px] bg-gradient-to-b from-white to-[#fafbfc]">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-[#00193c] text-white px-4 py-2.5 rounded-2xl rounded-br-md max-w-[80%]">
                    <p className="text-[13px] leading-[1.5]">What are some healthy snacks for my second trimester?</p>
                  </div>
                </div>
                {/* AI message */}
                <div className="flex justify-start">
                  <div className="bg-[#f0f7ff] text-[#191c1e] px-4 py-2.5 rounded-2xl rounded-bl-md max-w-[80%]">
                    <p className="text-[13px] leading-[1.5]">Great question! Here are some nutritious options for your second trimester:</p>
                    <ul className="mt-2 space-y-1 text-[12px] text-[#43474f]">
                      <li>Almonds & walnuts (omega-3)</li>
                      <li>Greek yogurt with fruits</li>
                      <li>Roasted makhana (fox nuts)</li>
                      <li>Boiled eggs & sprouts</li>
                    </ul>
                  </div>
                </div>
                {/* Typing indicator */}
                <div className="flex justify-start">
                  <div className="bg-[#f0f7ff] px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#94a3b8] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 rounded-full bg-[#94a3b8] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 rounded-full bg-[#94a3b8] animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Input */}
              <div className="px-4 py-3 border-t border-[#f1f5f9] bg-white">
                <div className="flex items-center gap-2 bg-[#f8fafc] rounded-xl px-4 py-2.5 border border-[#f1f5f9]">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 bg-transparent text-[13px] text-[#191c1e] placeholder:text-[#94a3b8] outline-none"
                    readOnly
                  />
                  <button className="w-8 h-8 rounded-full bg-gradient-to-br from-[#38bdf8] to-[#0284c7] flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-white text-[16px]">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 pb-24">
        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold mb-4 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">Ready to modernize?</h2>
        <p className="text-[#64748b] mb-8">Join Nepal&apos;s digital healthcare system</p>
        <button className="bg-[#00193c] text-white px-10 py-4 rounded-2xl font-bold text-xl shadow-[0_4px_24px_rgba(0,25,60,0.12)] hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
          Partner With Us
        </button>
      </section>
    </motion.main>
  );
}

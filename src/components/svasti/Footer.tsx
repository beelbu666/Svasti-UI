'use client';

import React from 'react';
import { PageName } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageName) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#fafbfc] border-t border-[#f1f5f9]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-5">
            <button
              onClick={() => onNavigate('home')}
              className="text-[20px] font-bold tracking-tight text-[#00193c] hover:opacity-70 transition-opacity"
            >
              <span className="bg-gradient-to-r from-[#00193c] to-[#0e4a7a] bg-clip-text text-transparent">Svasti</span>
              <span> Nepal</span>
            </button>
            <p className="text-[15px] leading-[1.7] text-[#94a3b8] max-w-[260px]">
              Serving the underserved. Bringing digital health equity to the most remote mountains of Nepal.
            </p>
            <div className="flex gap-3 pt-1">
              <span className="w-9 h-9 rounded-full bg-[#f0f7ff] flex items-center justify-center cursor-pointer hover:bg-[#e0f2fe] transition-colors">
                <span className="material-symbols-outlined text-[#38bdf8] text-[18px]">public</span>
              </span>
              <span className="w-9 h-9 rounded-full bg-[#f0f7ff] flex items-center justify-center cursor-pointer hover:bg-[#e0f2fe] transition-colors">
                <span className="material-symbols-outlined text-[#38bdf8] text-[18px]">mail</span>
              </span>
            </div>
          </div>

          {/* Our Impact */}
          <div className="space-y-5">
            <h4 className="text-[13px] font-semibold text-[#00193c] uppercase tracking-wider">Our Impact</h4>
            <ul className="space-y-3">
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Hilly Access</a></li>
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">District Partners</a></li>
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Rural Health</a></li>
            </ul>
          </div>

          {/* Mission */}
          <div className="space-y-5">
            <h4 className="text-[13px] font-semibold text-[#00193c] uppercase tracking-wider">Mission</h4>
            <ul className="space-y-3">
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Our Story</a></li>
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Reach the Unreached</a></li>
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Community Impact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-5">
            <h4 className="text-[13px] font-semibold text-[#00193c] uppercase tracking-wider">Resources</h4>
            <ul className="space-y-3">
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Our Impact</a></li>
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Privacy</a></li>
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Terms</a></li>
              <li><a className="text-[15px] text-[#64748b] hover:text-[#00193c] transition-colors cursor-pointer">Emergency Contact</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#f1f5f9]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[13px] text-[#94a3b8]">&copy; 2026 Svasti Nepal. Proudly serving the 77 districts.</p>
          <div className="flex items-center gap-1 cursor-pointer hover:text-[#38bdf8] transition-colors">
            <span className="material-symbols-outlined text-[#94a3b8] text-[16px]">language</span>
            <span className="text-[13px] text-[#94a3b8]">Nepali / English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

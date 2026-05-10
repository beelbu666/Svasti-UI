'use client';

import React from 'react';
import { PageName } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageName) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#c4c6d1]/20 rounded-t-xl mt-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-4 md:px-12 py-16 max-w-[1280px] mx-auto">
        {/* Brand */}
        <div className="space-y-6">
          <button
            onClick={() => onNavigate('home')}
            className="text-xl font-bold text-[#00193c] hover:opacity-80 transition-opacity"
          >
            Svasti Nepal
          </button>
          <p className="text-base text-[#43474f]">
            Serving the underserved. Bringing digital health equity to the most remote mountains of Nepal.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-[#00193c] cursor-pointer hover:opacity-70 transition-opacity">
              public
            </span>
          </div>
        </div>

        {/* Our Impact */}
        <div className="space-y-6">
          <h4 className="text-sm font-medium text-[#00193c] font-bold uppercase tracking-wider">Our Impact</h4>
          <ul className="space-y-2 text-base text-[#43474f]">
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Hilly Access</a></li>
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>District Partners</a></li>
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Rural Health</a></li>
          </ul>
        </div>

        {/* Mission */}
        <div className="space-y-6">
          <h4 className="text-sm font-medium text-[#00193c] font-bold uppercase tracking-wider">Mission</h4>
          <ul className="space-y-2 text-base text-[#43474f]">
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Our Story</a></li>
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Reach the Unreached</a></li>
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Community Impact</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="space-y-6">
          <h4 className="text-sm font-medium text-[#00193c] font-bold uppercase tracking-wider">Resources</h4>
          <ul className="space-y-2 text-base text-[#43474f]">
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Our Impact</a></li>
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Privacy</a></li>
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Terms</a></li>
            <li><a className="hover:text-[#00193c] hover:underline transition-all cursor-pointer" onClick={() => onNavigate('home')}>Emergency Contact</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-6 border-t border-[#c4c6d1]/10 flex flex-col md:flex-row justify-between items-center text-xs text-[#43474f]">
        <p>&copy; 2024 Svasti Nepal. Proudly serving the 77 districts.</p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <span className="flex items-center gap-1 cursor-pointer hover:text-[#00193c]">
            <span className="material-symbols-outlined text-sm">language</span> Nepali / English
          </span>
        </div>
      </div>
    </footer>
  );
}

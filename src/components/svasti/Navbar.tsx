'use client';

import React, { useState } from 'react';

export type PageName = 'home' | 'services' | 'find-doctor' | 'research' | 'research-article' | 'patient-portal';

interface NavbarProps {
  currentPage: PageName;
  onNavigate: (page: PageName) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; page: PageName }[] = [
    { label: 'Find a Doctor', page: 'find-doctor' },
    { label: 'Services', page: 'services' },
    { label: 'Research', page: 'research' },
    { label: 'Contact', page: 'home' },
  ];

  const isActive = (page: PageName) => {
    if (page === 'home') return currentPage === 'home';
    return currentPage === page;
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f7f9fb]/90 backdrop-blur-md border-b border-[#c4c6d1]/30 shadow-sm">
      <div className="flex justify-between items-center w-full px-4 md:px-12 py-4 max-w-[1280px] mx-auto">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="text-2xl font-semibold font-bold text-[#00193c] hover:opacity-80 transition-opacity"
        >
          Svasti Nepal
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => onNavigate(link.page)}
              className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                isActive(link.page) && link.label !== 'Contact'
                  ? 'text-[#00193c] border-b-2 border-[#00193c] pb-1 font-bold'
                  : 'text-[#43474f] hover:text-[#00193c]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-[#43474f] cursor-pointer hover:text-[#00193c] transition-colors">
            language
          </button>
          <button
            onClick={() => onNavigate('patient-portal')}
            className="bg-[#00193c] text-white py-2 rounded-full text-sm font-medium hover:opacity-90 active:scale-95 transition-all w-10 h-10 flex items-center justify-center p-0"
          >
            <span className="material-symbols-outlined">person</span>
          </button>
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden material-symbols-outlined text-[#43474f] cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? 'close' : 'menu'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#c4c6d1]/30 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                onNavigate(link.page);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left text-sm font-medium uppercase tracking-wider py-2 transition-colors ${
                isActive(link.page) && link.label !== 'Contact'
                  ? 'text-[#00193c] font-bold'
                  : 'text-[#43474f] hover:text-[#00193c]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

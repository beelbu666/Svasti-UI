'use client';

import React, { useState } from 'react';

export type PageName = 'home' | 'services' | 'find-doctor' | 'research' | 'research-article' | 'patient-portal' | 'contact';

interface NavbarProps {
  currentPage: PageName;
  onNavigate: (page: PageName) => void;
  lang?: 'en' | 'np';
  onLangChange?: (lang: 'en' | 'np') => void;
}

export default function Navbar({ currentPage, onNavigate, lang: propLang, onLangChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'en' | 'np'>(propLang ?? 'en');

  const handleLangToggle = () => {
    const newLang = lang === 'en' ? 'np' : 'en';
    setLang(newLang);
    onLangChange?.(newLang);
  };

  const navLinks: { label: string; page: PageName }[] = [
    { label: 'Find a Doctor', page: 'find-doctor' },
    { label: 'Services', page: 'services' },
    { label: 'Research', page: 'research' },
    { label: 'Contact', page: 'contact' },
  ];

  const isActive = (page: PageName) => {
    return currentPage === page;
  };

  // Dynamic background: white on home, tinted on other pages
  const isHome = currentPage === 'home';

  return (
    <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-colors duration-300 ${
      isHome
        ? 'bg-white/80 border-[#f1f5f9]'
        : 'bg-white/90 border-[#f1f5f9]'
    }`}>
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-4 max-w-[1200px] mx-auto">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="text-[22px] font-bold tracking-tight text-[#00193c] hover:opacity-70 transition-opacity"
        >
          <span className="bg-gradient-to-r from-[#00193c] to-[#0e4a7a] bg-clip-text text-transparent">
            Svasti
          </span>
          <span className="text-[#00193c]"> Nepal</span>
        </button>

        {/* Desktop Nav Links - hidden on mobile and below md */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => onNavigate(link.page)}
              className={`text-[14px] font-medium tracking-wide transition-all duration-200 ${
                isActive(link.page)
                  ? 'text-[#00193c] font-semibold'
                  : 'text-[#64748b] hover:text-[#00193c]'
              }`}
            >
              {link.label}
              {isActive(link.page) && (
                <span className="block w-5 h-0.5 bg-[#38bdf8] rounded-full mt-1 mx-auto"></span>
              )}
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={handleLangToggle}
            className="hidden sm:flex items-center gap-1.5 material-symbols-outlined text-[#94a3b8] cursor-pointer hover:text-[#38bdf8] transition-colors text-[22px]"
          >
            language
            <span className="text-[11px] font-semibold tracking-wide not-italic">{lang === 'en' ? 'EN' : 'NE'}</span>
          </button>
          {/* Profile Button */}
          <button
            onClick={() => onNavigate('patient-portal')}
            className="bg-gradient-to-br from-[#38bdf8] to-[#0284c7] text-white py-2 rounded-full text-sm font-medium hover:opacity-90 active:scale-95 transition-all w-9 h-9 flex items-center justify-center p-0"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
          {/* Mobile Menu Toggle - only visible below md breakpoint */}
          <button
            className="flex md:hidden items-center justify-center w-9 h-9 rounded-full hover:bg-[#f1f5f9] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`material-symbols-outlined text-[#64748b] text-[22px] transition-transform duration-200 ${mobileMenuOpen ? 'rotate-90' : ''}`}>
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#f1f5f9] px-6 py-5 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                onNavigate(link.page);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left text-[15px] font-medium tracking-wide py-3 px-4 rounded-xl transition-colors ${
                isActive(link.page)
                  ? 'text-[#00193c] font-semibold bg-[#f0f7ff]'
                  : 'text-[#64748b] hover:text-[#00193c] hover:bg-[#f8fafc]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={handleLangToggle}
            className="sm:hidden flex items-center gap-2 w-full text-left text-[15px] font-medium tracking-wide py-3 px-4 rounded-xl text-[#64748b] hover:text-[#00193c] hover:bg-[#f8fafc] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">language</span>
            Language: {lang === 'en' ? 'English' : 'नेपाली'}
          </button>
        </div>
      )}
    </nav>
  );
}

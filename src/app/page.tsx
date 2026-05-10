'use client';

import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar, { PageName } from '@/components/svasti/Navbar';
import Footer from '@/components/svasti/Footer';
import HomePage from '@/components/svasti/HomePage';
import ServicesPage from '@/components/svasti/ServicesPage';
import FindDoctorPage from '@/components/svasti/FindDoctorPage';
import ResearchFeedPage from '@/components/svasti/ResearchFeedPage';
import ResearchArticlePage from '@/components/svasti/ResearchArticlePage';
import PatientPortalPage from '@/components/svasti/PatientPortalPage';
import ContactPage from '@/components/svasti/ContactPage';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageName>('home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [lang, setLang] = useState<'en' | 'np'>('en');

  const handleNavigate = useCallback((page: PageName) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectArticle = useCallback((article: Article) => {
    setSelectedArticle(article);
  }, []);

  const isPortal = currentPage === 'patient-portal';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${currentPage === 'patient-portal' ? 'bg-[#f7f9fb]' : 'bg-white'}`}>
      {!isPortal && (
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} lang={lang} onLangChange={setLang} />
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          {currentPage === 'home' && (
            <div>
              <HomePage onNavigate={handleNavigate} />
              <Footer onNavigate={handleNavigate} />
            </div>
          )}
          {currentPage === 'services' && (
            <div>
              <ServicesPage />
              <Footer onNavigate={handleNavigate} />
            </div>
          )}
          {currentPage === 'find-doctor' && (
            <div>
              <FindDoctorPage />
              <Footer onNavigate={handleNavigate} />
            </div>
          )}
          {currentPage === 'research' && (
            <div>
              <ResearchFeedPage
                onNavigate={handleNavigate}
                onSelectArticle={handleSelectArticle}
              />
              <Footer onNavigate={handleNavigate} />
            </div>
          )}
          {currentPage === 'research-article' && (
            <div>
              <ResearchArticlePage
                article={selectedArticle}
                onNavigate={handleNavigate}
                onSelectArticle={handleSelectArticle}
              />
              <Footer onNavigate={handleNavigate} />
            </div>
          )}
          {currentPage === 'patient-portal' && (
            <PatientPortalPage onNavigate={handleNavigate} />
          )}
          {currentPage === 'contact' && (
            <div>
              <ContactPage />
              <Footer onNavigate={handleNavigate} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

interface ResearchFeedPageProps {
  onNavigate: (page: 'research-article') => void;
  onSelectArticle: (article: Article) => void;
}

const articles: Article[] = [
  {
    id: 1,
    title: 'Telemedicine Impact on Rural Healthcare Access in Nepal\'s Mountain Districts',
    excerpt: 'A comprehensive study examining how satellite-connected telemedicine platforms have improved healthcare delivery in remote mountain communities across 15 districts.',
    category: 'Clinical Studies',
    date: 'Oct 28, 2024',
    readTime: '12 min read',
    author: 'Dr. Sunita Koirala',
  },
  {
    id: 2,
    title: 'National Health Insurance Coverage: Progress and Challenges in 2024',
    excerpt: 'An analysis of Nepal\'s health insurance enrollment trends, coverage gaps, and policy recommendations for achieving universal coverage by 2030.',
    category: 'Health Policy',
    date: 'Oct 15, 2024',
    readTime: '8 min read',
    author: 'Research Team',
  },
  {
    id: 3,
    title: 'AI-Powered Diagnostic Tools for Resource-Limited Settings',
    excerpt: 'How machine learning algorithms are being adapted for low-resource environments to assist frontline health workers in accurate diagnosis.',
    category: 'Technology',
    date: 'Sep 30, 2024',
    readTime: '10 min read',
    author: 'Dr. Bikash Gurung',
  },
  {
    id: 4,
    title: 'Maternal Health Outcomes in Terai vs Hill Regions: A Comparative Study',
    excerpt: 'Examining disparities in maternal healthcare outcomes between Nepal\'s southern plains and hill regions, with focus on access to skilled birth attendants.',
    category: 'Clinical Studies',
    date: 'Sep 18, 2024',
    readTime: '15 min read',
    author: 'Dr. Maya Tamang',
  },
  {
    id: 5,
    title: 'Community Health Worker Training Programs: Best Practices from Dolakha',
    excerpt: 'Lessons learned from an innovative community health worker training initiative in Dolakha district, showing 40% improvement in early disease detection.',
    category: 'Community Health',
    date: 'Sep 05, 2024',
    readTime: '7 min read',
    author: 'Field Research Team',
  },
  {
    id: 6,
    title: 'Digital Health Records: Privacy Considerations in Nepal\'s Context',
    excerpt: 'Exploring data privacy frameworks for electronic health records in Nepal, balancing accessibility with patient confidentiality in a developing healthcare system.',
    category: 'Technology',
    date: 'Aug 22, 2024',
    readTime: '9 min read',
    author: 'Policy Research Group',
  },
  {
    id: 7,
    title: 'Antibiotic Resistance Patterns in Kathmandu Valley Hospitals',
    excerpt: 'A surveillance study documenting changing antibiotic resistance patterns and implications for empiric treatment guidelines in urban Nepal.',
    category: 'Clinical Studies',
    date: 'Aug 10, 2024',
    readTime: '11 min read',
    author: 'Dr. Deepak Bhatta',
  },
  {
    id: 8,
    title: 'Mobile Health Clinics: Bridging the Gap in Far-Western Nepal',
    excerpt: 'Impact assessment of mobile health clinic programs in the far-western development region, reaching communities with no permanent healthcare facilities.',
    category: 'Community Health',
    date: 'Jul 28, 2024',
    readTime: '6 min read',
    author: 'Community Health Division',
  },
];

const categories = ['All', 'Clinical Studies', 'Health Policy', 'Technology', 'Community Health'];

const categoryColors: Record<string, string> = {
  'Clinical Studies': 'bg-[#f0f7ff] text-[#0c4a6e]',
  'Health Policy': 'bg-[#fef2f2] text-[#991b1b]',
  Technology: 'bg-[#f8fafc] text-[#475569]',
  'Community Health': 'bg-[#f0fdf4] text-[#166534]',
};

export default function ResearchFeedPage({ onNavigate, onSelectArticle }: ResearchFeedPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-24 max-w-[1200px] mx-auto px-6 md:px-12"
    >
      {/* Page Header */}
      <div className="text-center mb-12 pt-8">
        <div className="inline-flex items-center gap-2 bg-[#f0f7ff] text-[#0c4a6e] px-4 py-1.5 rounded-full text-xs font-bold mb-6 border border-[#bfdbfe]/50">
          <span className="material-symbols-outlined text-[#38bdf8] text-lg">science</span>
          Svasti Research Platform
        </div>
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[40px] sm:leading-[48px] md:leading-[56px] mb-4 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">
          Research & Insights
        </h1>
        <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
          Data-driven health research and policy insights from Nepal&apos;s healthcare ecosystem.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? 'bg-[#00193c] text-white'
                : 'bg-[#f8fafc] text-[#64748b] border border-[#f1f5f9] hover:border-[#e2e8f0] hover:text-[#00193c]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
        {filteredArticles.map((article) => (
          <motion.article
            key={article.id}
            whileHover={{ y: -4 }}
            onClick={() => {
              onSelectArticle(article);
              onNavigate('research-article');
            }}
            className="bg-white rounded-2xl border border-[#f1f5f9] hover:border-[#e2e8f0] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all cursor-pointer overflow-hidden"
          >
            {/* Thumbnail Placeholder */}
            <div className="h-48 bg-gradient-to-br from-[#f0f7ff] to-[#e0f2fe] flex items-center justify-center">
              <span className="material-symbols-outlined text-[64px] text-[#00193c]/10">article</span>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Category Badge */}
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${categoryColors[article.category] || 'bg-[#f8fafc] text-[#475569]'}`}>
                {article.category}
              </span>

              <h3 className="text-lg font-semibold text-[#00193c] leading-7 line-clamp-2">
                {article.title}
              </h3>

              <p className="text-sm text-[#64748b] leading-6 line-clamp-3">
                {article.excerpt}
              </p>

              {/* Meta */}
              <div className="flex items-center justify-between text-xs text-[#94a3b8] pt-2 border-t border-[#f1f5f9]">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-[#94a3b8]">person</span>
                  {article.author}
                </span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-[#94a3b8]">calendar_today</span>
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-[#94a3b8]">schedule</span>
                    {article.readTime}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Empty State */}
      {filteredArticles.length === 0 && (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-[64px] text-[#e2e8f0] mb-4 block">search_off</span>
          <h3 className="text-xl font-medium text-[#00193c] mb-2">No articles found</h3>
          <p className="text-[#64748b]">Try selecting a different category.</p>
        </div>
      )}
    </motion.main>
  );
}

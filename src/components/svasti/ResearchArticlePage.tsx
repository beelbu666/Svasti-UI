'use client';

import React from 'react';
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

interface ResearchArticlePageProps {
  article: Article | null;
  onNavigate: (page: 'research') => void;
  onSelectArticle: (article: Article) => void;
}

const relatedArticles: Article[] = [
  {
    id: 101,
    title: 'Mobile Health Clinics: Bridging the Gap in Far-Western Nepal',
    excerpt: 'Impact assessment of mobile health clinic programs in the far-western development region.',
    category: 'Community Health',
    date: 'Jul 28, 2024',
    readTime: '6 min read',
    author: 'Community Health Division',
  },
  {
    id: 102,
    title: 'AI-Powered Diagnostic Tools for Resource-Limited Settings',
    excerpt: 'How machine learning algorithms are being adapted for low-resource environments.',
    category: 'Technology',
    date: 'Sep 30, 2024',
    readTime: '10 min read',
    author: 'Dr. Bikash Gurung',
  },
  {
    id: 103,
    title: 'Maternal Health Outcomes in Terai vs Hill Regions',
    excerpt: 'Examining disparities in maternal healthcare outcomes across Nepal.',
    category: 'Clinical Studies',
    date: 'Sep 18, 2024',
    readTime: '15 min read',
    author: 'Dr. Maya Tamang',
  },
];

const categoryColors: Record<string, string> = {
  'Clinical Studies': 'bg-[#f0f7ff] text-[#0c4a6e]',
  'Health Policy': 'bg-[#fef2f2] text-[#991b1b]',
  Technology: 'bg-[#f8fafc] text-[#475569]',
  'Community Health': 'bg-[#f0fdf4] text-[#166534]',
};

export default function ResearchArticlePage({ article, onNavigate, onSelectArticle }: ResearchArticlePageProps) {
  if (!article) {
    return (
      <div className="mt-24 max-w-[1200px] mx-auto px-6 md:px-12 text-center py-16">
        <span className="material-symbols-outlined text-[64px] text-[#e2e8f0] mb-4 block">article</span>
        <h2 className="text-2xl font-semibold text-[#00193c] mb-2">Article not found</h2>
        <p className="text-[#64748b] mb-6">The article you&apos;re looking for doesn&apos;t exist.</p>
        <button
          onClick={() => onNavigate('research')}
          className="bg-[#00193c] text-white px-6 py-3 rounded-2xl font-medium hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          Back to Research
        </button>
      </div>
    );
  }

  const handleRelatedClick = (relatedArticle: Article) => {
    onSelectArticle(relatedArticle);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-24 max-w-[1200px] mx-auto px-6 md:px-12"
    >
      <div className="pt-8 pb-16">
        {/* Back Link */}
        <button
          onClick={() => onNavigate('research')}
          className="flex items-center gap-2 text-sm font-medium text-[#64748b] hover:text-[#00193c] transition-colors mb-8"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          Back to Research
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Article Content */}
          <article className="lg:col-span-2">
            {/* Category Badge */}
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-6 ${categoryColors[article.category] || 'bg-[#f8fafc] text-[#475569]'}`}>
              {article.category}
            </span>

            {/* Title */}
            <h1 className="text-[28px] sm:text-[32px] md:text-[40px] font-bold leading-[36px] sm:leading-[40px] md:leading-[48px] mb-6 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">
              {article.title}
            </h1>

            {/* Author Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-10 pb-8 border-b border-[#f1f5f9]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#f0f7ff] flex items-center justify-center text-[#0284c7] font-bold text-sm">
                  {article.author.split(' ').map(w => w[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#00193c]">{article.author}</p>
                  <p className="text-xs text-[#94a3b8]">Svasti Research Team</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-[#94a3b8]">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {article.date}
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  {article.readTime}
                </span>
              </div>
            </div>

            {/* Article Body */}
            <div className="prose prose-lg max-w-none text-[#191c1e]">
              <h2 className="text-2xl font-semibold text-[#00193c] mb-4 mt-8 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">Executive Summary</h2>
              <p className="text-base leading-7 text-[#64748b] mb-6">
                This research examines critical aspects of Nepal&apos;s healthcare landscape, focusing on innovative approaches to expanding access to quality medical services across all 77 districts. The findings highlight significant opportunities for digital health interventions and policy reforms.
              </p>

              <h2 className="text-2xl font-semibold text-[#00193c] mb-4 mt-10 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">Background</h2>
              <p className="text-base leading-7 text-[#64748b] mb-4">
                Nepal&apos;s diverse geography presents unique challenges for healthcare delivery. From the Terai plains to the highest Himalayan peaks, communities face vastly different health challenges and access barriers. The Svasti platform aims to bridge these gaps through technology.
              </p>
              <p className="text-base leading-7 text-[#64748b] mb-6">
                Our research team conducted extensive field studies across multiple districts, collecting quantitative and qualitative data on healthcare access, outcomes, and patient satisfaction. The study period covered 18 months of data collection and analysis.
              </p>

              <h2 className="text-2xl font-semibold text-[#00193c] mb-4 mt-10 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">Key Findings</h2>
              <div className="bg-[#f8fafc] p-6 rounded-xl border-l-4 border-[#38bdf8] mb-6">
                <p className="text-base leading-7 text-[#00193c] font-medium mb-2">Finding 1: Telemedicine Adoption</p>
                <p className="text-base leading-7 text-[#64748b]">
                  Districts with active telemedicine programs showed a 35% improvement in first-contact resolution rates for common ailments, compared to districts without such programs.
                </p>
              </div>
              <div className="bg-[#f8fafc] p-6 rounded-xl border-l-4 border-[#0284c7] mb-6">
                <p className="text-base leading-7 text-[#00193c] font-medium mb-2">Finding 2: Resource Allocation</p>
                <p className="text-base leading-7 text-[#64748b]">
                  AI-driven resource allocation models demonstrated 28% better efficiency in distributing medical supplies to remote health posts compared to traditional manual planning methods.
                </p>
              </div>
              <div className="bg-[#f8fafc] p-6 rounded-xl border-l-4 border-[#00193c] mb-6">
                <p className="text-base leading-7 text-[#00193c] font-medium mb-2">Finding 3: Patient Outcomes</p>
                <p className="text-base leading-7 text-[#64748b]">
                  Patients enrolled in the Svasti digital health ecosystem reported 42% higher satisfaction scores and 23% faster treatment initiation times compared to non-enrolled patients in the same districts.
                </p>
              </div>

              <h2 className="text-2xl font-semibold text-[#00193c] mb-4 mt-10 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">Methodology</h2>
              <p className="text-base leading-7 text-[#64748b] mb-4">
                The study employed a mixed-methods approach combining retrospective data analysis, prospective cohort studies, and qualitative interviews with healthcare providers and patients across 15 representative districts.
              </p>
              <p className="text-base leading-7 text-[#64748b] mb-6">
                Statistical analysis was performed using standardized healthcare outcome measures, with significance testing at p&lt;0.05. Qualitative data was analyzed using thematic analysis frameworks adapted for the Nepali healthcare context.
              </p>

              <h2 className="text-2xl font-semibold text-[#00193c] mb-4 mt-10 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">Recommendations</h2>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#38bdf8] mt-0.5">check_circle</span>
                  <p className="text-base leading-7 text-[#64748b]">Expand telemedicine infrastructure to all 77 districts within the next 3 years.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#38bdf8] mt-0.5">check_circle</span>
                  <p className="text-base leading-7 text-[#64748b]">Implement AI-driven supply chain management for essential medicines.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#38bdf8] mt-0.5">check_circle</span>
                  <p className="text-base leading-7 text-[#64748b]">Strengthen community health worker training programs with digital literacy components.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#38bdf8] mt-0.5">check_circle</span>
                  <p className="text-base leading-7 text-[#64748b]">Establish real-time health surveillance systems leveraging existing mobile infrastructure.</p>
                </li>
              </ul>

              <h2 className="text-2xl font-semibold text-[#00193c] mb-4 mt-10 bg-gradient-to-r from-[#00193c] via-[#0e4a7a] to-[#38bdf8] bg-clip-text text-transparent">Conclusion</h2>
              <p className="text-base leading-7 text-[#64748b] mb-6">
                Nepal stands at a pivotal moment in its healthcare evolution. The integration of digital health technologies presents an unprecedented opportunity to achieve health equity across geographic and socioeconomic divides. This research provides evidence-based guidance for policymakers, healthcare providers, and technology partners working toward universal health coverage.
              </p>

              {/* Share Buttons */}
              <div className="flex items-center gap-4 pt-8 mt-8 border-t border-[#f1f5f9]">
                <span className="text-sm font-medium text-[#64748b]">Share this article:</span>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-[#f0f7ff] flex items-center justify-center hover:bg-[#e0f2fe] transition-colors">
                    <span className="material-symbols-outlined text-[#38bdf8] text-lg">share</span>
                  </button>
                  <button className="w-10 h-10 rounded-full bg-[#f0f7ff] flex items-center justify-center hover:bg-[#e0f2fe] transition-colors">
                    <span className="material-symbols-outlined text-[#38bdf8] text-lg">link</span>
                  </button>
                  <button className="w-10 h-10 rounded-full bg-[#f0f7ff] flex items-center justify-center hover:bg-[#e0f2fe] transition-colors">
                    <span className="material-symbols-outlined text-[#38bdf8] text-lg">mail</span>
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
              {/* Related Articles */}
              <div>
                <h3 className="text-lg font-semibold text-[#00193c] mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {relatedArticles.map((relatedArticle) => (
                    <button
                      key={relatedArticle.id}
                      onClick={() => handleRelatedClick(relatedArticle)}
                      className="block w-full text-left bg-white p-4 rounded-2xl border border-[#f1f5f9] hover:border-[#e2e8f0] hover:shadow-[0_8px_32px_rgba(0,25,60,0.06)] transition-all"
                    >
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-2 ${categoryColors[relatedArticle.category] || 'bg-[#f8fafc] text-[#475569]'}`}>
                        {relatedArticle.category}
                      </span>
                      <h4 className="text-sm font-semibold text-[#00193c] leading-5 line-clamp-2 mb-1">
                        {relatedArticle.title}
                      </h4>
                      <p className="text-xs text-[#94a3b8]">{relatedArticle.date} · {relatedArticle.readTime}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Back to Research */}
              <button
                onClick={() => onNavigate('research')}
                className="w-full bg-[#00193c] text-white py-3 rounded-2xl font-medium text-sm hover:shadow-[0_8px_32px_rgba(0,25,60,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">arrow_back</span>
                All Research Articles
              </button>
            </div>
          </aside>
        </div>
      </div>
    </motion.main>
  );
}

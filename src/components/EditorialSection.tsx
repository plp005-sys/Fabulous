import React, { useState } from 'react';
import { EditorialArticle, Model } from '../types';
import { EDITORIAL_ARTICLES } from '../data/agencyData';
import { Sparkles, Calendar, Clock, BookOpen, ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';

interface EditorialSectionProps {
  onSelectModelByName: (name: string) => void;
}

export const EditorialSection: React.FC<EditorialSectionProps> = ({ onSelectModelByName }) => {
  const [activeArticle, setActiveArticle] = useState<EditorialArticle | null>(null);

  return (
    <section className="py-24 bg-[#07090e] bg-gradient-to-br from-[#e0218a]/15 via-transparent to-[#d4af37]/15 animate-gradient relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#e0218a] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The FMA Journal</span>
            </div>
            <h2 className="font-display-modern text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              EDITORIALS & STORIES
            </h2>
          </div>
          <p className="text-neutral-400 text-sm max-w-md">
            Behind the runway scenes, cover transformations, and the philosophy defining modern luxury fashion.
          </p>
        </div>

        {/* Editorial Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EDITORIAL_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group cursor-pointer flex flex-col justify-between"
              onClick={() => setActiveArticle(article)}
            >
              <div>
                {/* Article Image */}
                <div className="relative h-80 rounded-3xl overflow-hidden mb-6 border border-white/10 bg-[#0e131f]">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-neutral-200 border border-white/10">
                    {article.category}
                  </div>
                  <div className="absolute bottom-4 right-4 p-2 rounded-full bg-[#e0218a] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Article Meta */}
                <div className="flex items-center gap-3 text-xs text-neutral-400 mb-2">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                {/* Headline */}
                <h3 className="font-display-modern text-xl font-bold uppercase text-white group-hover:text-[#fef08a] transition-colors leading-snug mb-2">
                  {article.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed font-light mb-4">
                  {article.subtitle}
                </p>
              </div>

              {/* Models tagged */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-neutral-500">Featuring:</span>
                <div className="flex items-center gap-1.5">
                  {article.featuredModels.map((m, i) => (
                    <span key={i} className="text-xs font-bold text-[#e0218a] hover:underline">
                      {m}{i < article.featuredModels.length - 1 ? ',' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setActiveArticle(null)} />
          <div className="relative w-full max-w-3xl bg-[#0a0e17] border border-white/15 rounded-3xl p-6 sm:p-10 z-10 max-h-[90vh] overflow-y-auto space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#e0218a]">{activeArticle.category}</span>
              <button onClick={() => setActiveArticle(null)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="font-display-modern text-3xl sm:text-4xl font-black uppercase text-white">
                {activeArticle.title}
              </h2>
              <p className="text-sm text-neutral-300 font-serif-fashion italic">
                {activeArticle.subtitle}
              </p>
              <div className="text-xs text-neutral-400 flex items-center gap-4">
                <span>By {activeArticle.author} ({activeArticle.authorRole})</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
              </div>
            </div>

            <div className="h-80 sm:h-96 rounded-2xl overflow-hidden border border-white/10">
              <img src={activeArticle.coverImage} alt={activeArticle.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-4 text-sm text-neutral-300 leading-relaxed font-light">
              {activeArticle.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Gallery */}
            <div className="pt-6 border-t border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Editorial Visuals:</h4>
              <div className="grid grid-cols-3 gap-3">
                {activeArticle.gallery.map((img, i) => (
                  <div key={i} className="h-36 rounded-xl overflow-hidden border border-white/10">
                    <img src={img} alt="Gallery" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

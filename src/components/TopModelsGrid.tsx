import React, { useState } from 'react';
import { Model, Division } from '../types';
import { Sparkles, Eye, BookmarkPlus, BookmarkCheck, ArrowUpRight, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TopModelsGridProps {
  models: Model[];
  onSelectModel: (model: Model) => void;
  onToggleLightbox: (modelId: string) => void;
  isSavedInLightbox: (modelId: string) => boolean;
  onViewAllRoster: () => void;
}

const DIVISIONS: Division[] = ['All', 'High Fashion', 'Editorial', 'Women', 'Men', 'New Faces', 'Curve'];

export const TopModelsGrid: React.FC<TopModelsGridProps> = ({
  models,
  onSelectModel,
  onToggleLightbox,
  isSavedInLightbox,
  onViewAllRoster
}) => {
  const [selectedDivision, setSelectedDivision] = useState<Division>('All');

  const filteredModels = models.filter((m) => {
    if (selectedDivision === 'All') return true;
    return m.division === selectedDivision;
  });

  return (
    <section id="topmodels-section" className="py-20 bg-[#07090e] bg-gradient-to-br from-[#e0218a]/15 via-transparent to-[#d4af37]/15 animate-gradient relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: "TOPMODELS" (from the page.jfif) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#e0218a] mb-2">
              <span>Elite Talent Showcase</span>
            </div>
            <h2 className="font-display-modern text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              TOP<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e0218a] via-[#d4af37] to-white">MODELS</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl">
              Dominating modeling in Runways, Covers, Events, Topics representation, Photography modeling, and Casting.
            </p>
          </div>
        </div>

        {/* 4-Column Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-3">
          <AnimatePresence>
            {filteredModels.slice(0, 4).map((model, idx) => {
              const inLightbox = isSavedInLightbox(model.id);
              return (
                <motion.div
                  key={model.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group relative h-[480px] lg:h-[440px] rounded-2xl overflow-hidden cursor-pointer bg-[#0e131f] border border-white/10 hover:border-[#e0218a]/60 transition-all duration-500 shadow-xl"
                  onClick={() => onSelectModel(model)}
                >
                  {/* Model Image with Smooth Scale and Reveal */}
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                    loading="lazy"
                  />

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Subtle Color Rim Glow on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-tr from-[#e0218a]/20 via-transparent to-[#d4af37]/15" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                      {model.division}
                    </span>

                    {/* Bookmark / Casting Deck Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLightbox(model.id);
                      }}
                      className={`p-2 rounded-full backdrop-blur-md transition-all ${
                        inLightbox
                          ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/40'
                          : 'bg-black/50 hover:bg-black/80 text-white border border-white/20 hover:border-white/40'
                      }`}
                      title={inLightbox ? 'Remove from Casting Lightbox' : 'Add to Casting Lightbox'}
                      aria-label={`Save ${model.name} to casting deck`}
                    >
                      {inLightbox ? <BookmarkCheck className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Bottom Model Info (Matching the exact prominent typography in the page.jfif) */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-10 flex flex-col justify-end">
                    
                    {/* Model Name in Bold Display Caps */}
                    <h3 className="font-display-modern text-2xl lg:text-xl font-black uppercase tracking-wider text-white group-hover:text-[#fef08a] transition-colors flex items-center justify-between">
                      <span>{model.name}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-[#e0218a]" />
                    </h3>

                    {/* Height and Measurements Summary */}
                    <div className="text-[11px] font-medium text-neutral-300 flex items-center gap-2 mt-1">
                      <span>{model.height}</span>
                      <span className="text-neutral-500">•</span>
                      <span>{model.location}</span>
                    </div>

                    {/* Hover Stats Drawer */}
                    <div className="max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-400 overflow-hidden mt-2 pt-2 border-t border-white/15 text-[10px] text-neutral-400 grid grid-cols-3 gap-1">
                      <div>
                        <span className="block text-neutral-500">BUST/WAIST</span>
                        <span className="text-neutral-200 font-semibold">{model.bust.split('/')[0]} / {model.waist.split('/')[0]}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-500">EYES</span>
                        <span className="text-neutral-200 font-semibold">{model.eyes}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-500">HAIR</span>
                        <span className="text-neutral-200 font-semibold">{model.hair.split(' ')[0]}</span>
                      </div>
                    </div>

                    {/* "View Comp Card" Pill */}
                    <div className="mt-3 flex items-center justify-center py-2 px-3 rounded-lg bg-white/10 group-hover:bg-[#e0218a] text-white text-[11px] font-bold uppercase tracking-wider transition-all duration-300">
                      <Eye className="w-3 h-3 mr-1.5" />
                      View Portfolio & Comp Card
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom CTA to Full Roster */}
        <div className="mt-12 text-center">
          <button
            onClick={onViewAllRoster}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#e0218a] text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 shadow-xl"
          >
            <span>Explore Full Talent Division & Comp Cards (10+ Faces)</span>
            <ArrowUpRight className="w-4 h-4 text-[#e0218a]" />
          </button>
        </div>
      </div>
    </section>
  );
};

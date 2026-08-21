import React, { useState } from 'react';
import { Model, Division } from '../types';
import { Sparkles, Eye, BookmarkPlus, BookmarkCheck, Search, Filter, SlidersHorizontal, Grid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RosterViewProps {
  models: Model[];
  onSelectModel: (model: Model) => void;
  onToggleLightbox: (modelId: string) => void;
  isSavedInLightbox: (modelId: string) => boolean;
  onOpenScouting: () => void;
  onOpenLightbox: () => void;
  lightboxCount: number;
}

const DIVISIONS: Division[] = [
  'All',
  'High Fashion',
  'Editorial',
  'Women',
  'Men',
  'New Faces',
  'Curve',
  'Commercial'
];

export const RosterView: React.FC<RosterViewProps> = ({
  models,
  onSelectModel,
  onToggleLightbox,
  isSavedInLightbox,
  onOpenScouting,
  onOpenLightbox,
  lightboxCount
}) => {
  const [selectedDivision, setSelectedDivision] = useState<Division>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [minHeightCm, setMinHeightCm] = useState(165);
  const [eyeFilter, setEyeFilter] = useState('All');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  const filteredModels = models.filter((m) => {
    if (selectedDivision !== 'All' && m.division !== selectedDivision) return false;
    if (searchQuery && !m.name.toLowerCase().includes(searchQuery.toLowerCase()) && !m.location.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (m.heightCm < minHeightCm) return false;
    if (eyeFilter !== 'All' && !m.eyes.toLowerCase().includes(eyeFilter.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="pt-28 pb-24 bg-[#07090e] min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-[#e0218a] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Global Talent Roster</span>
          </div>
          <h1 className="font-display-modern text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-tight">
            TALENT DIVISIONS
          </h1>
          <p className="text-neutral-400 text-sm mt-2 font-light">
            Discover Premier Faces representing the Fab-Tal (Fabulous Talent)
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#0c101a] p-4 sm:p-5 rounded-3xl border border-white/10 mb-10 space-y-4 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Division Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              {DIVISIONS.map((div) => (
                <button
                  key={div}
                  onClick={() => setSelectedDivision(div)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    selectedDivision === div
                      ? 'bg-[#e0218a] text-white shadow-lg shadow-[#e0218a]/30'
                      : 'bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>

            {/* Search Input & Advanced Filter Toggle */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by name / city..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-neutral-500 focus:outline-none focus:border-[#e0218a]"
                />
              </div>

              <button
                onClick={() => setShowFilterDrawer(!showFilterDrawer)}
                className={`p-2.5 rounded-xl border transition-all text-xs font-semibold flex items-center gap-1.5 ${
                  showFilterDrawer
                    ? 'bg-[#d4af37] text-black border-[#d4af37]'
                    : 'bg-white/5 text-neutral-300 border-white/10 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">Specs Filter</span>
              </button>

              <button
                onClick={onOpenLightbox}
                className="relative flex items-center gap-2 p-2.5 px-4 rounded-xl border border-[#e0218a]/50 bg-[#e0218a]/10 hover:bg-[#e0218a]/20 text-[#ff77bb] transition-all text-xs font-bold uppercase tracking-wider"
              >
                <BookmarkCheck className="w-4 h-4" />
                <span className="hidden sm:inline">Book a Model</span>
                <span className="sm:hidden">Book</span>
                {lightboxCount > 0 && (
                  <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#e0218a] text-white text-[9px] font-bold shadow-md">
                    {lightboxCount}
                  </span>
                )}
              </button>
            </div>

          </div>

          {/* Expandable Advanced Filters */}
          {showFilterDrawer && (
            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-neutral-400 font-bold uppercase text-[10px] mb-1">
                  Minimum Height: {minHeightCm} cm ({Math.floor(minHeightCm / 30.48)}'{Math.round((minHeightCm % 30.48) / 2.54)}")
                </label>
                <input
                  type="range"
                  min={165}
                  max={195}
                  value={minHeightCm}
                  onChange={(e) => setMinHeightCm(parseInt(e.target.value))}
                  className="w-full accent-[#e0218a]"
                />
              </div>

              <div>
                <label className="block text-neutral-400 font-bold uppercase text-[10px] mb-1">Eye Color</label>
                <select
                  value={eyeFilter}
                  onChange={(e) => setEyeFilter(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-black border border-white/15 text-white text-xs"
                >
                  <option value="All">All Eye Colors</option>
                  <option value="Green">Green / Hazel</option>
                  <option value="Blue">Blue / Ice</option>
                  <option value="Brown">Brown / Dark</option>
                  <option value="Amber">Amber</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => {
                    setMinHeightCm(165);
                    setEyeFilter('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-neutral-200 text-xs font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Models Grid Display */}
        {filteredModels.length === 0 ? (
          <div className="text-center py-24 p-8 rounded-3xl bg-[#0c101a] border border-white/10 space-y-4">
            <h3 className="font-display-modern text-2xl font-black uppercase text-white">No Models Found</h3>
            <p className="text-neutral-400 text-xs max-w-sm mx-auto font-light">
              Try adjusting your height or division filters to view other faces on our roster.
            </p>
            <button
              onClick={() => {
                setSelectedDivision('All');
                setSearchQuery('');
                setMinHeightCm(165);
              }}
              className="px-6 py-2 rounded-full bg-[#e0218a] text-white text-xs font-bold uppercase"
            >
              Show All Talent
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredModels.map((model) => {
              const inDeck = isSavedInLightbox(model.id);
              return (
                <div
                  key={model.id}
                  onClick={() => onSelectModel(model)}
                  className="group relative h-[460px] rounded-3xl overflow-hidden cursor-pointer bg-[#0e131f] border border-white/10 hover:border-[#e0218a]/60 transition-all duration-500 shadow-xl"
                >
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                  />

                  {/* Gradient mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/40 to-transparent" />

                  {/* Top tags */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white border border-white/10">
                      {model.division}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLightbox(model.id);
                      }}
                      className={`p-2 rounded-full backdrop-blur-md transition-all ${
                        inDeck
                          ? 'bg-[#d4af37] text-black shadow-lg'
                          : 'bg-black/50 hover:bg-black/80 text-white border border-white/20'
                      }`}
                      title={inDeck ? 'Saved in Casting Deck' : 'Save to Casting Deck'}
                    >
                      {inDeck ? <BookmarkCheck className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-display-modern text-2xl font-black uppercase text-white group-hover:text-[#fef08a] transition-colors">
                        {model.name}
                      </h3>
                      <span className="text-xs text-[#e0218a] font-bold">{model.height.split('/')[0]}</span>
                    </div>

                    <p className="text-xs text-neutral-300 font-serif-fashion italic mb-3">
                      {model.location}
                    </p>

                    {/* Stats pills */}
                    <div className="grid grid-cols-3 gap-1 py-2 border-t border-white/10 text-[10px] text-neutral-400">
                      <div>
                        <span className="block text-neutral-500">BUST</span>
                        <span className="text-white font-semibold">{model.bust.split('/')[0]}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-500">WAIST</span>
                        <span className="text-white font-semibold">{model.waist.split('/')[0]}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-500">EYES</span>
                        <span className="text-white font-semibold">{model.eyes}</span>
                      </div>
                    </div>

                    <div className="mt-3 py-2 px-3 rounded-xl bg-white/10 group-hover:bg-[#e0218a] text-white text-xs font-bold uppercase tracking-wider text-center transition-all duration-300 flex items-center justify-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" /> View Comp Card & Digitals
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

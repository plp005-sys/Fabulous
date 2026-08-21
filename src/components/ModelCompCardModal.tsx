import React, { useState } from 'react';
import { Model } from '../types';
import { 
  X, 
  BookmarkPlus, 
  BookmarkCheck, 
  Sparkles, 
  Printer, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight, 
  Calendar,
  Layers,
  Award,
  Maximize2
} from 'lucide-react';
import { FMA_Logo } from './FMA_Logo';

interface ModelCompCardModalProps {
  model: Model | null;
  onClose: () => void;
  onBookModel: (model: Model) => void;
  isSavedInLightbox: boolean;
  onToggleLightbox: (modelId: string) => void;
}

export const ModelCompCardModal: React.FC<ModelCompCardModalProps> = ({
  model,
  onClose,
  onBookModel,
  isSavedInLightbox,
  onToggleLightbox
}) => {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'polaroids' | 'compcard' | 'runway'>('portfolio');
  const [unit, setUnit] = useState<'imperial' | 'metric'>('imperial');
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!model) return null;

  const allImages = [model.image, model.secondaryImage, ...model.polaroids];

  const handlePrintCompCard = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Dark backdrop */}
      <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-xl transition-opacity" 
        onClick={onClose} 
      />

      {/* Main Modal Container */}
      <div className="relative w-full max-w-5xl bg-[#090d15] border border-white/15 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[92vh] flex flex-col my-auto">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0c111c]/90">
          <div className="flex items-center gap-3">
            <FMA_Logo variant="symbol" size="sm" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display-modern text-xl font-black uppercase tracking-wider text-white">
                  {model.name}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#e0218a]/20 border border-[#e0218a]/40 text-[10px] font-bold text-[#ff77bb] uppercase">
                  {model.division}
                </span>
                {model.isTopModel && (
                  <span className="px-2 py-0.5 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/40 text-[10px] font-bold text-[#fef08a] uppercase flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" /> Top Face
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-400 font-serif-fashion italic">{model.codeName} • {model.location}</p>
            </div>
          </div>

          {/* Navigation Tabs & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                onClick={() => setActiveTab('portfolio')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === 'portfolio' ? 'bg-[#e0218a] text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Editorial
              </button>
              <button
                onClick={() => setActiveTab('polaroids')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === 'polaroids' ? 'bg-[#e0218a] text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Digitals / Polaroids
              </button>
              <button
                onClick={() => setActiveTab('compcard')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === 'compcard' ? 'bg-[#d4af37] text-black font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Comp Card Sheet
              </button>
            </div>

            <button
              onClick={() => onToggleLightbox(model.id)}
              className={`p-2 rounded-full border transition-all ${
                isSavedInLightbox 
                  ? 'bg-[#d4af37] text-black border-[#d4af37]' 
                  : 'bg-white/5 text-neutral-300 border-white/15 hover:text-white'
              }`}
              title={isSavedInLightbox ? 'Saved in Casting Deck' : 'Save to Casting Deck'}
            >
              {isSavedInLightbox ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-neutral-300 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="overflow-y-auto flex-1 p-6">
          {activeTab === 'compcard' ? (
            /* Printable Agency Comp Card Layout */
            <div id="printable-comp-card" className="bg-black p-6 rounded-2xl border border-white/20 text-white max-w-3xl mx-auto shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/20 mb-6">
                <FMA_Logo size="md" />
                <div className="text-right">
                  <div className="font-display-modern text-2xl font-black uppercase tracking-widest text-[#fef08a]">
                    {model.name}
                  </div>
                  <div className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">
                    Comp Card • Official Roster
                  </div>
                </div>
              </div>

              {/* Comp Card 4-Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="h-[360px] rounded-xl overflow-hidden border border-white/10">
                  <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-2 h-[360px]">
                  {allImages.slice(1, 5).map((img, i) => (
                    <div key={i} className="rounded-lg overflow-hidden border border-white/10 bg-neutral-900">
                      <img src={img} alt="Polaroid" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Measurements Table on Comp Card */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3 py-4 border-y border-white/20 text-center text-xs">
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">HEIGHT</span>
                  <span className="font-bold text-white">{model.height.split('/')[0]}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">BUST</span>
                  <span className="font-bold text-white">{model.bust.split('/')[0]}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">WAIST</span>
                  <span className="font-bold text-white">{model.waist.split('/')[0]}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">HIPS</span>
                  <span className="font-bold text-white">{model.hips.split('/')[0]}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">SHOES</span>
                  <span className="font-bold text-white">{model.shoes}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">EYES</span>
                  <span className="font-bold text-white">{model.eyes}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">HAIR</span>
                  <span className="font-bold text-white">{model.hair.split(' ')[0]}</span>
                </div>
                <div>
                  <span className="block text-neutral-500 text-[10px] font-bold">DRESS</span>
                  <span className="font-bold text-white">{model.dressSize}</span>
                </div>
              </div>

              {/* Footer of Comp Card */}
              <div className="flex items-center justify-between pt-4 mt-2 text-xs text-neutral-400">
                <span>Bookings: castings@fabulousagency.com • +1 800 123 4567</span>
                <button
                  onClick={handlePrintCompCard}
                  className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-white transition-all text-xs font-semibold"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                </button>
              </div>
            </div>
          ) : activeTab === 'polaroids' ? (
            /* Polaroids / Digitals Tab */
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white">Raw Digitals & Polaroids</h4>
                  <p className="text-xs text-neutral-400">Natural daylight, unedited skin, clean portfolio casting shots.</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                  Verified Clean Digitals
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {model.polaroids.map((img, index) => (
                  <div key={index} className="rounded-2xl overflow-hidden border border-white/10 bg-[#0e131f] group relative">
                    <img src={img} alt={`Digital ${index + 1}`} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] text-neutral-300 uppercase font-mono">
                      Polaroid #{index + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Portfolio & Editorial View */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Image Viewer */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="relative h-[440px] sm:h-[480px] rounded-2xl overflow-hidden border border-white/10 bg-neutral-950 group">
                  <img
                    src={allImages[activeImageIdx]}
                    alt={model.name}
                    className="w-full h-full object-cover object-center transition-all duration-500"
                  />

                  {/* Image Navigation Arrows */}
                  {allImages.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImageIdx((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setActiveImageIdx((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  {/* Floating Indicator */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-mono text-neutral-300 border border-white/10">
                    {activeImageIdx + 1} / {allImages.length}
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-16 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                        activeImageIdx === idx ? 'border-[#e0218a] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Model Stats, Bio, Campaigns */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  {/* Bio & Vibe */}
                  <div className="mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#d4af37] mb-2">Editorial Profile</h4>
                    <p className="text-sm text-neutral-300 leading-relaxed font-light">
                      {model.bio}
                    </p>
                  </div>

                  {/* Measurement Specs with Unit Toggle */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                      <span className="text-xs font-bold uppercase tracking-wider text-white">Physical Specifications</span>
                      <div className="flex items-center text-[10px] font-bold p-0.5 rounded-lg bg-black/50 border border-white/10">
                        <button
                          onClick={() => setUnit('imperial')}
                          className={`px-2 py-0.5 rounded ${unit === 'imperial' ? 'bg-[#e0218a] text-white' : 'text-neutral-400'}`}
                        >
                          INCHES
                        </button>
                        <button
                          onClick={() => setUnit('metric')}
                          className={`px-2 py-0.5 rounded ${unit === 'metric' ? 'bg-[#e0218a] text-white' : 'text-neutral-400'}`}
                        >
                          CM
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div>
                        <span className="block text-neutral-500 text-[10px]">HEIGHT</span>
                        <span className="font-bold text-neutral-100">
                          {unit === 'imperial' ? model.height.split('/')[0] : `${model.heightCm} cm`}
                        </span>
                      </div>
                      <div>
                        <span className="block text-neutral-500 text-[10px]">BUST</span>
                        <span className="font-bold text-neutral-100">
                          {unit === 'imperial' ? model.bust.split('/')[0] : model.bust.split('/')[1] || model.bust}
                        </span>
                      </div>
                      <div>
                        <span className="block text-neutral-500 text-[10px]">WAIST</span>
                        <span className="font-bold text-neutral-100">
                          {unit === 'imperial' ? model.waist.split('/')[0] : model.waist.split('/')[1] || model.waist}
                        </span>
                      </div>
                      <div>
                        <span className="block text-neutral-500 text-[10px]">HIPS</span>
                        <span className="font-bold text-neutral-100">
                          {unit === 'imperial' ? model.hips.split('/')[0] : model.hips.split('/')[1] || model.hips}
                        </span>
                      </div>
                      <div>
                        <span className="block text-neutral-500 text-[10px]">EYES</span>
                        <span className="font-bold text-neutral-100">{model.eyes}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-500 text-[10px]">HAIR</span>
                        <span className="font-bold text-neutral-100">{model.hair}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-500 text-[10px]">SHOES</span>
                        <span className="font-bold text-neutral-100">{model.shoes}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-500 text-[10px]">DRESS</span>
                        <span className="font-bold text-neutral-100">{model.dressSize}</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Campaigns & Runway Shows */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block mb-2">
                        Recent Global Campaigns
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {model.recentCampaigns.map((camp, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-neutral-300">
                            {camp}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block mb-2">
                        Runway Appearances
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {model.runwayShows.map((show, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-neutral-300">
                            {show}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Direct Booking Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => {
                      onBookModel(model);
                      onClose();
                    }}
                    className="flex-1 py-3 px-6 rounded-xl bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-display-modern text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-[#e0218a]/30 flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book {model.name} for Casting
                  </button>

                  <button
                    onClick={() => onToggleLightbox(model.id)}
                    className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs transition-all flex items-center gap-2"
                  >
                    {isSavedInLightbox ? (
                      <>
                        <BookmarkCheck className="w-4 h-4 text-[#d4af37]" />
                        <span>Saved</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-4 h-4" />
                        <span>Save to Deck</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

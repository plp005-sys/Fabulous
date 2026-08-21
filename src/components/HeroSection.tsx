import React from 'react';
import { Sparkles, ArrowDown, ChevronRight, Award, Compass, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onExploreRoster: () => void;
  onOpenScouting: () => void;
  onOpenCasting: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreRoster,
  onOpenScouting,
  onOpenCasting
}) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Cinematic Silhouette with Dark Luxury Glow */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity scale-105 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=2000&q=85')`
          }}
        />
        {/* Deep dark gradient masks */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090e]/90 via-[#07090e]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090e]/80 via-transparent to-[#07090e]/80" />
        
        {/* Subtle Conductor Light Cone from the style.png */}
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[550px] pointer-events-none rounded-full blur-[120px] opacity-25"
          style={{
            background: 'radial-gradient(ellipse at center, #e0218a 0%, #10b981 40%, transparent 70%)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Main Headline (Inspired by "the style.png" & "the page.jfif") */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl mx-auto mb-6"
        >
          <h1 className="font-display-modern text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[1.05]">
            The future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-100 via-neutral-300 to-neutral-500">
              modeling.
            </span>
          </h1>

          {/* Fluid Handwritten Script Line directly echoing "the style.png" (Is human + AI -> Is Iconic + Visionary) */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-3 sm:mt-4 text-2xl sm:text-4xl md:text-5xl font-light">
            <span className="font-serif-fashion italic text-neutral-400">Is</span>
            <div className="relative inline-flex items-center gap-2 animate-pulse">
              <span className="font-script-accent text-3xl sm:text-5xl md:text-6xl text-[#e0218a] font-bold px-1 rotate-[-2deg]">
                iconic
              </span>
              <span className="text-[#d4af37] font-bold text-2xl sm:text-3xl">+</span>
              <span className="font-script-accent text-3xl sm:text-5xl md:text-6xl text-[#fef08a] font-bold px-1 rotate-[2deg]">
                visionary
              </span>
            </div>
          </div>
        </motion.div>

        {/* Subtitle Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-neutral-300 font-light leading-relaxed mb-10"
        >
          We nurture raw potential into national super models. Representing high-class faces across runways, covers, events, topics and brands.
        </motion.p>

        {/* Action Button Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 w-full max-w-lg"
        >
          {/* Primary "Become A Model" CTA from "the page.jfif" */}
          <button
            onClick={onOpenScouting}
            className="group relative flex-1 min-w-[200px] py-3.5 px-6 rounded-full font-display-modern text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-2xl transition-all duration-300 hover:scale-[1.03] overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #e0218a 0%, #a2125e 100%)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-[#fef08a]" />
              Become A Model
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>

          {/* Schedule Casting CTA */}
          <button
            onClick={onOpenCasting}
            className="flex-1 min-w-[180px] py-3.5 px-6 rounded-full font-display-modern text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[#d4af37] transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg backdrop-blur-md"
          >
            <span>Schedule Casting</span>
            <ChevronRight className="w-4 h-4 text-[#d4af37]" />
          </button>
        </motion.div>

        {/* 3 Pillars Quick Badges (Logo subtitle: Mentorship | Management | Coaching) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-14 pt-8 border-t border-white/10 w-full max-w-4xl grid grid-cols-3 gap-4 text-center"
        >
          <div className="flex flex-col items-center">
            <span className="font-display-modern font-bold text-lg sm:text-xl text-[#e0218a]">
              MENTORSHIP
            </span>
            <span className="text-[11px] sm:text-xs text-neutral-400">Step-by-step talent development</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10">
            <span className="font-display-modern font-bold text-lg sm:text-xl text-[#d4af37]">
              MANAGEMENT
            </span>
            <span className="text-[11px] sm:text-xs text-neutral-400">Agency Placement</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display-modern font-bold text-lg sm:text-xl text-neutral-200">
              COACHING
            </span>
            <span className="text-[11px] sm:text-xs text-neutral-400">1-on-1 Runway & Poise Training</span>
          </div>
        </motion.div>

        {/* Scroll down indicator */}
        <button
          onClick={onExploreRoster}
          aria-label="Scroll to top models roster"
          className="mt-10 p-2 rounded-full text-neutral-500 hover:text-white transition-colors animate-bounce"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

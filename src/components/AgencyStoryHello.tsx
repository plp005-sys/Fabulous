import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import simbaImage from '../assets/images/Simba.jpg';

interface AgencyStoryHelloProps {
  onOpenScouting: () => void;
  onOpenCasting: () => void;
}

export const AgencyStoryHello: React.FC<AgencyStoryHelloProps> = ({
  onOpenScouting,
  onOpenCasting
}) => {
  return (
    <section className="py-24 bg-[#090d15] bg-gradient-to-br from-[#e0218a]/15 via-transparent to-[#d4af37]/15 animate-gradient relative z-10 overflow-hidden border-t border-b border-white/10">
      {/* Subtle background glow */}
      <div 
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #e0218a 0%, #10b981 70%, transparent 80%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Striking Iconic Portrait matching the page.jfif */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 group"
            >
              {/* High-fashion image with vibrant neon reflections/sunglasses vibe */}
              <img
                src={simbaImage}
                alt="Mr Simbarashe Gwawawa"
                className="w-full h-[520px] object-cover object-center lg:grayscale lg:contrast-125 group-hover:scale-105 lg:group-hover:grayscale-0 lg:group-hover:contrast-100 transition-all duration-700"
              />

              {/* Gradient lighting rim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d15] via-transparent to-transparent opacity-80" />
              
              {/* Hot magenta accent overlay on sunglasses/eye level to mimic reference picture */}
              <div 
                className="absolute top-1/3 left-1/2 -translate-x-1/2 w-48 h-16 rounded-full blur-2xl opacity-60 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, #ff2a9d, #8b5cf6, #3b82f6)' }}
              />

              {/* Floating Vision Quote Badge */}
              <div className="absolute bottom-4 left-4 right-4 py-2.5 px-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#e0218a] to-[#d4af37] flex items-center justify-center text-white shrink-0 shadow-md">
                  <HeartHandshake className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] sm:text-[11px] md:text-xs text-neutral-200 italic font-light leading-snug">
                    "My vision is to identify and support talented youth and young women from disadvantaged backgrounds by using arts, sports, and culture platforms as a pathway to education and opportunity."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Exact Copy & Structure from "the page.jfif" */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* The signature "Hello!" in Hot Magenta */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif-fashion italic text-6xl sm:text-7xl md:text-8xl font-black text-[#e0218a] tracking-tight leading-none mb-6 drop-shadow-md">
                The Fab..!
              </h2>

              {/* Exact paragraph 1 from the page.jfif */}
              <p className="text-base sm:text-lg md:text-xl font-light text-neutral-200 leading-relaxed mb-6">
                <strong className="text-white font-semibold">Fabulous Modelling Agency:</strong> We scout, develop, and launch talented individuals into successful modeling careers.
              </p>

              {/* Exact paragraph 2 from the page.jfif */}
              <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed mb-8">
                Personalized coaching, training, mentorship, portfolio development and showcase, Job bookings and career advancement opportunities, Industry insights and insider knowledge.
              </p>

              {/* Key Pillars & Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-white block">Photographic Modeling</span>
                    <span className="text-[11px] text-neutral-400">Specialized in editorial, commercial, and high-fashion photographic campaigns worldwide</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <HeartHandshake className="w-5 h-5 text-[#e0218a] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-white block">Mentorship & Coaching</span>
                    <span className="text-[11px] text-neutral-400">Comprehensive runway and posing academy</span>
                  </div>
                </div>
              </div>

              {/* Designer Signature Graphic (Recreated in vector from the page.jfif) */}
              <div className="mb-10 flex items-center gap-4">
                <svg className="w-44 h-12 text-[#d4af37]/80" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 40 C 30 10, 60 55, 80 20 C 100 5, 120 45, 140 15 C 160 30, 180 10, 190 25 M50 35 C 70 35, 130 35, 170 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="text-[11px] text-neutral-400">
                  <span className="text-neutral-200 font-bold block uppercase tracking-wider">Mr Simbarashe Gwawawa</span>
                  <span>Founder and Executive</span>
                </div>
              </div>

              {/* Action Buttons matching the page.jfif ("BECOME A MODEL", "SCHEDULE CASTING") */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenScouting}
                  className="px-7 py-3.5 rounded-full border-2 border-[#e0218a] text-white hover:bg-[#e0218a]/20 font-display-modern text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-[#e0218a]/40"
                >
                  Become A Model
                </button>

                <button
                  onClick={onOpenCasting}
                  className="px-8 py-3.5 rounded-full bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-display-modern text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-[#e0218a]/30 hover:scale-105"
                >
                  Schedule Casting
                </button>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

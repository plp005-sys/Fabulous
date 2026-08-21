import React from 'react';
import { AGENCY_INFO } from '../data/agencyData';
import { MapPin, Phone, Mail, Clock, Globe, Shield, Sparkles, Building2 } from 'lucide-react';
import { FMA_Logo } from './FMA_Logo';
import gradientBg from '../assets/images/luxury_gradient_bg_1787310341397.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-24 relative z-10 min-h-screen bg-cover bg-center bg-no-repeat bg-fixed" style={{ backgroundImage: `url(${gradientBg})` }}>
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-[#07090e]/70" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-[#e0218a] mb-4">
            <Globe className="w-3.5 h-3.5" />
            <span>Our Office</span>
          </div>

          <h2 className="font-display-modern text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white mb-4">
            AGENCY HEADQUARTERS
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Located in the heart of Harare, Zimbabwe. Our vision is to identify and support talented youth and young women from disadvantaged backgrounds by using arts, sports, and culture platforms as a pathway to education and opportunity.
          </p>
        </div>

        {/* Global Cities Cards Grid */}
        <div className="flex justify-center mb-16">
          <div className="w-full max-w-sm">
          {AGENCY_INFO.locations.map((loc) => (
            <div
              key={loc.city}
              className="rounded-3xl bg-[#0c101a] border border-white/10 hover:border-[#e0218a]/50 overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-xl"
            >
              <div className="h-40 relative overflow-hidden">
                <img
                  src={loc.image}
                  alt={loc.city}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c101a] via-[#0c101a]/30 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <h3 className="font-display-modern text-2xl font-black uppercase tracking-wider text-white">
                    {loc.city}
                  </h3>
                  <span className="text-[10px] text-[#fef08a] font-mono font-semibold">{loc.timeZone}</span>
                </div>
              </div>

              <div className="p-4 space-y-3 text-xs flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-neutral-400">
                    <MapPin className="w-3.5 h-3.5 text-[#e0218a] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{loc.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Phone className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                    <a href={`tel:${loc.phone}`} className="text-neutral-200 hover:underline">{loc.phone}</a>
                  </div>
                </div>

                <a
                  href={`mailto:${loc.email}`}
                  className="w-full py-2 rounded-xl bg-white/5 hover:bg-[#e0218a] text-neutral-300 hover:text-white font-bold text-[11px] uppercase tracking-wider text-center transition-all block mt-3"
                >
                  Contact Desk
                </a>
              </div>
            </div>
          ))}
          </div>
        </div>

        {/* Agency Values & Standards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 rounded-3xl bg-white/5 border border-white/10">
          <div className="space-y-2">
            <h4 className="font-display-modern font-black text-lg uppercase text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#e0218a]" /> Ethical Representation
            </h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              We uphold strict model health, financial transparency, and ethical workplace safety codes across every show and editorial booking.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-display-modern font-black text-lg uppercase text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#d4af37]" /> Local Roots, Global Reach
            </h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              We believe in long-term career longevity over fleeting seasons, nurturing our models from their roots in Zimbabwe.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-display-modern font-black text-lg uppercase text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-neutral-300" /> Direct Client Concierge
            </h4>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Immediate option confirmations for fashion houses, photographers, and casting directors.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

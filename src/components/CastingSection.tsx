import React, { useState } from 'react';
import { User, Globe, Phone, Mail, FileText, Play, ChevronDown, Quote, Sparkles, Camera, Sun, Smartphone, Focus } from 'lucide-react';
import { MODELS_DATA } from '../data/agencyData';
import imgPanashe from '../assets/images/photographer_panashe_1787308905703.jpg';
import zimbabweMaleBg from '../assets/images/zimbabwean_male_model_1_1787263925172.jpg';

export const CastingSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const filters = ['ALL', 'FASHION', 'STUDIO', 'SESSION', 'TOP'];
  const models = MODELS_DATA.slice(0, 4); // Use first 4 models for carousel

  const scrollToForm = () => {
    const formSection = document.getElementById('casting-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#111] text-white pt-32 lg:pt-40">
      
      {/* Top Action & Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
          <h1 className="text-3xl font-display-modern text-white">Model Casting</h1>
          <button
            onClick={scrollToForm}
            className="relative group overflow-hidden px-4 sm:px-5 py-2.5 rounded-full font-display-modern text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 shadow-lg hover:shadow-[#e0218a]/40"
            style={{
              background: 'linear-gradient(135deg, #e0218a 0%, #a2125e 100%)',
              border: '1px solid rgba(255, 255, 255, 0.25)'
            }}
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#fef08a] animate-spin" style={{ animationDuration: '8s' }} />
              Schedule Casting
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 text-xs font-bold tracking-widest border transition-colors ${
                  activeFilter === filter 
                    ? 'bg-[#e0218a] border-[#e0218a] text-white' 
                    : 'bg-transparent border-white/20 text-white hover:border-white/40'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-3 px-4 py-2 text-xs font-bold tracking-widest border border-white/20 hover:border-white/40 transition-colors">
              DEFAULT SORTING
              <ChevronDown className="w-3.5 h-3.5 text-[#e0218a]" />
            </button>
            <button className="flex items-center gap-3 px-4 py-2 text-xs font-bold tracking-widest border border-white/20 hover:border-white/40 transition-colors">
              DESCENDING
              <ChevronDown className="w-3.5 h-3.5 text-[#e0218a]" />
            </button>
          </div>

        </div>
      </div>

      {/* 2. Model Carousel / Grid */}
      <div className="relative w-full h-[60vh] md:h-[75vh] flex mb-20 bg-black">
        {/* PREV Label */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center z-20 mix-blend-difference">
          <span className="text-white text-[10px] font-bold tracking-[0.3em] uppercase -rotate-90 whitespace-nowrap cursor-pointer hover:text-[#e0218a] transition-colors">
            PREV
          </span>
        </div>

        {/* Carousel Grid */}
        <div className="w-full h-full grid grid-cols-4 gap-0">
          {models.map((model, idx) => {
            const isActive = idx === 2; // Make Rachel Tate (3rd item) the active highlighted one
            return (
              <div key={model.id} className="relative h-full overflow-hidden group cursor-pointer border-r border-black/20">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${model.image})` }}
                />
                
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#4a1c36] to-[#e0218a]/80 p-6 pt-12">
                    <h3 className="text-3xl font-display-modern text-center text-white mb-1">{model.name}</h3>
                    <p className="text-center text-[#ffcce6] text-[10px] tracking-widest uppercase font-bold mb-6">TOP MODEL</p>
                    
                    <div className="grid grid-cols-4 gap-y-4 gap-x-2 text-center">
                      <div>
                        <p className="text-white font-bold text-xs">HEIGHT</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.heightCm}</p>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs">BUST</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.bust}</p>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs">WAIST</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.waist}</p>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs">HIPS</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.hips}</p>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs">SHOES</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.shoes}</p>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs">EYES</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.eyes.toUpperCase()}</p>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs">HAIR</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.hair.toUpperCase()}</p>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs">SIZE</p>
                        <p className="text-[#ffcce6] text-[11px]">{model.dressSize}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* NEXT Label */}
        <div className="absolute right-0 top-0 bottom-0 w-12 flex items-center justify-center z-20 mix-blend-difference">
          <span className="text-white text-[10px] font-bold tracking-[0.3em] uppercase rotate-90 whitespace-nowrap cursor-pointer hover:text-[#e0218a] transition-colors">
            NEXT
          </span>
        </div>
      </div>

      {/* 3. Testimonial Section */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-24">
        <div className="mb-6 flex flex-col items-center">
          <img 
            src={imgPanashe} 
            alt="Panashe Mafunde"
            className="w-20 h-20 rounded-full object-cover border-2 border-[#e0218a] p-1 mb-4"
          />
          <h3 className="text-2xl font-display-modern text-white">Panashe Mafunde</h3>
          <p className="text-[#e0218a] text-[10px] tracking-widest font-bold uppercase mt-1">PHOTOGRAPHER</p>
        </div>
        
        <div className="relative inline-block max-w-2xl px-12">
          <span className="absolute top-0 left-0 text-[#e0218a] text-7xl font-serif leading-none rotate-180" style={{ transform: 'scaleY(-1)' }}>"</span>
          <p className="text-lg md:text-xl text-neutral-400 italic leading-relaxed px-4">
            Fabulous modeling agency has the best faces, the best texture, and the best poses of models I've ever taken pictures of. They are simply the best.
          </p>
          <span className="absolute top-0 right-0 text-[#e0218a] text-7xl font-serif leading-none rotate-180">"</span>
        </div>
        
        <div className="flex justify-center items-center gap-2 mt-8">
          <div className="w-2.5 h-2.5 rounded-full border border-[#e0218a] bg-transparent"></div>
          <div className="w-2.5 h-2.5 rounded-full border border-white/40 bg-transparent"></div>
          <div className="w-2.5 h-2.5 rounded-full border border-white/40 bg-transparent"></div>
        </div>
      </div>

      
      {/* 3.5. Digital Scouting Guidelines */}
      <section className="relative w-full py-24 border-t border-white/10 flex items-center justify-center">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${zimbabweMaleBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#111]/90 via-[#05070a]/80 to-[#111]/90" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-16">
          <p className="text-[#e0218a] uppercase tracking-[0.2em] text-[11px] font-bold mb-3">
            How to Apply
          </p>
          <h2 className="text-3xl md:text-5xl font-display-modern text-white mb-6">Digital Scouting Guidelines</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm leading-relaxed">
            We are actively scouting natural, unedited beauty. When preparing your digital submission, 
            please adhere to the following industry-standard guidelines to ensure our agents can properly evaluate your potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#e0218a]/50 transition-colors">
            <Camera className="w-8 h-8 text-[#e0218a] mb-4" />
            <h4 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">Natural Appearance</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              No makeup, no filters, and no retouching. We want to see your bare skin, natural hair texture, and true bone structure.
            </p>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#e0218a]/50 transition-colors">
            <Sun className="w-8 h-8 text-[#d4af37] mb-4" />
            <h4 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">Clear Lighting</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Shoot in natural daylight. Stand facing a window so the light evenly hits your face. Avoid harsh shadows or dark rooms.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#e0218a]/50 transition-colors">
            <Smartphone className="w-8 h-8 text-neutral-300 mb-4" />
            <h4 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">Simple Background</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Use a plain white or light-grey wall. Ensure the space is uncluttered so the sole focus of the image remains on you.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#e0218a]/50 transition-colors">
            <Focus className="w-8 h-8 text-[#e0218a] mb-4" />
            <h4 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">Fitted Clothing</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Wear form-fitting basics (e.g., a simple black tank top and skinny jeans or plain swimwear) to clearly show your silhouette.
            </p>
          </div>
        </div>
        </div>
      </section>

{/* 4. Casting Form Section */}
      <section id="casting-form" className="relative w-full py-24 flex items-center justify-center">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/95 via-black/80 to-black/90" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display-modern text-white mb-3">Casting</h2>
            <p className="text-[#ff77bb] uppercase tracking-[0.2em] text-[11px] font-bold">
              For a chance to join us
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            <div className="text-neutral-300">
              <h3 className="text-2xl font-bold text-white mb-6 leading-snug">
                Do you want to be a famous supermodel of the best model agency in the world?
              </h3>
              <p className="text-sm leading-relaxed mb-8 text-neutral-400">
                Chicken meatball tail t-bone. Rump sirloin turkey meatball. Spare ribs frankfurter
                beef brisket ribeye tongue bacon kevin fatback swine meatloaf ball tip rump corned
                beef. Swine sirloin turducken kielbasa ground round porchetta sausage doner filet
                mignon landjaeger. Bresaola porchetta sirloin.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Play className="w-2.5 h-2.5 mt-1 text-[#ff77bb] fill-[#ff77bb]" />
                  <span className="text-sm text-neutral-300">Vestibulum ac diam sit amet quam vehicula</span>
                </li>
                <li className="flex items-start gap-3">
                  <Play className="w-2.5 h-2.5 mt-1 text-[#ff77bb] fill-[#ff77bb]" />
                  <span className="text-sm text-neutral-300">Quisque velit nisi, pretium ut lacinia in</span>
                </li>
                <li className="flex items-start gap-3">
                  <Play className="w-2.5 h-2.5 mt-1 text-[#ff77bb] fill-[#ff77bb]" />
                  <span className="text-sm text-neutral-300">Nulla quis lorem ut libero malesuada feugiat</span>
                </li>
              </ul>
            </div>

            <div>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-3.5 w-3.5 text-[#ff77bb]" />
                    </div>
                    <input
                      type="text"
                      placeholder="NAME"
                      className="w-full pl-10 pr-4 py-3 bg-transparent border border-white/30 text-white placeholder-white text-xs font-semibold tracking-wider focus:outline-none focus:border-[#ff77bb] transition-colors rounded-none"
                    />
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Globe className="h-3.5 w-3.5 text-[#ff77bb]" />
                    </div>
                    <input
                      type="text"
                      placeholder="COUNTRY"
                      className="w-full pl-10 pr-4 py-3 bg-transparent border border-white/30 text-white placeholder-white text-xs font-semibold tracking-wider focus:outline-none focus:border-[#ff77bb] transition-colors rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-3.5 w-3.5 text-[#ff77bb]" />
                    </div>
                    <input
                      type="tel"
                      placeholder="PHONE NUMBER"
                      className="w-full pl-10 pr-4 py-3 bg-transparent border border-white/30 text-white placeholder-white text-xs font-semibold tracking-wider focus:outline-none focus:border-[#ff77bb] transition-colors rounded-none"
                    />
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-3.5 w-3.5 text-[#ff77bb]" />
                    </div>
                    <input
                      type="email"
                      placeholder="EMAIL ADDRESS"
                      className="w-full pl-10 pr-4 py-3 bg-transparent border border-white/30 text-white placeholder-white text-xs font-semibold tracking-wider focus:outline-none focus:border-[#ff77bb] transition-colors rounded-none"
                    />
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute top-4 left-0 pl-4 flex items-center pointer-events-none">
                    <FileText className="h-3.5 w-3.5 text-[#ff77bb]" />
                  </div>
                  <textarea
                    placeholder="YOUR RESUME"
                    rows={6}
                    className="w-full pl-10 pr-4 py-3 bg-transparent border border-white/30 text-white placeholder-white text-xs font-semibold tracking-wider focus:outline-none focus:border-[#ff77bb] transition-colors rounded-none resize-none"
                  />
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#ff77bb] hover:text-white transition-colors rounded-none"
                  >
                    Submit
                  </button>
                  <button
                    type="reset"
                    className="px-8 py-3 bg-transparent border border-white/30 text-white text-xs font-bold uppercase tracking-widest hover:border-white transition-colors rounded-none"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};


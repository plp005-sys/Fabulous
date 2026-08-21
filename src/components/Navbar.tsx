import React, { useState, useEffect } from 'react';
import { FMA_Logo } from './FMA_Logo';
import { ActivePage } from '../types';
import { ambientSound } from '../utils/ambientAudio';
import { 
  Phone, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  BookmarkCheck, 
  Menu, 
  X, 
  Search, 
  ChevronRight,
  Globe
} from 'lucide-react';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onOpenScouting: () => void;
  onOpenCasting: () => void;
  onOpenLightbox: () => void;
  lightboxCount: number;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenScouting,
  onOpenCasting,
  onOpenLightbox,
  lightboxCount,
  onOpenSearch
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const active = ambientSound.toggle();
    setAudioActive(active);
  };

  const navItems: { label: string; page: ActivePage; badge?: string }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Talent Roster', page: 'roster' },
    { label: 'Mentorship & Coaching', page: 'mentorship' },
    { label: 'Casting', page: 'castings' },
    { label: 'About Us', page: 'about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#07090e]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#07090e]/95 via-[#07090e]/60 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Navigation Bar */}
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e0218a] rounded"
            >
              <FMA_Logo size="lg" />
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => {
                const isActive = activePage === item.page;
                return (
                  <button
                    key={item.page}
                    onClick={() => onNavigate(item.page)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                      isActive
                        ? 'text-white bg-white/10 font-bold'
                        : 'text-neutral-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {item.label}
                      {item.badge && (
                        <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-medium tracking-normal ${
                          isActive 
                            ? 'bg-[#e0218a] text-white' 
                            : 'bg-white/10 text-neutral-400'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#e0218a] via-[#d4af37] to-[#e0218a] rounded-full" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Quick Search */}
              <button
                onClick={onOpenSearch}
                aria-label="Search models and programs"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-all"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Casting Deck / Lightbox Drawer Button */}
              <button
                onClick={onOpenLightbox}
                className="relative p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-all flex items-center gap-1.5 px-3"
                title="Saved Casting Lightbox"
              >
                <BookmarkCheck className={`w-4 h-4 ${lightboxCount > 0 ? 'text-[#d4af37]' : 'text-neutral-400'}`} />
                <span className="hidden sm:inline text-xs font-medium">Casting Deck</span>
                {lightboxCount > 0 && (
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#e0218a] text-white text-[10px] font-bold shadow-md">
                    {lightboxCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-neutral-200 hover:text-white"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md" 
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-sm bg-[#0a0e17] border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto h-full z-10 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <FMA_Logo size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg bg-white/5 text-neutral-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.page}
                    onClick={() => {
                      onNavigate(item.page);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-left text-sm font-semibold uppercase tracking-wider transition-all ${
                      activePage === item.page
                        ? 'bg-white/10 text-white font-bold border-l-4 border-[#e0218a]'
                        : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-500" />
                  </button>
                ))}
              </div>

              {/* Action Buttons in Drawer */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                <button
                  onClick={() => {
                    onOpenScouting();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#e0218a]/20 to-[#d4af37]/20 border border-[#e0218a]/40 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#e0218a]" />
                  Become A Model (Apply)
                </button>

                <button
                  onClick={() => {
                    onOpenCasting();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#e0218a] hover:bg-[#c21473] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                >
                  Schedule Casting Session
                </button>
              </div>
            </div>

            {/* Bottom Contact in Mobile Drawer */}
            <div className="pt-6 border-t border-white/10 text-xs text-neutral-400 space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                <a href="tel:8001234567" className="text-neutral-200 font-semibold">800 123 4567</a>
              </div>
              <p className="text-[11px] text-neutral-500">
                Fabulous Modelling Agency • Worldwide Representation
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

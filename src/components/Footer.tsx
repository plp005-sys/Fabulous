import React, { useState } from 'react';
import { FMA_Logo } from './FMA_Logo';
import { ActivePage } from '../types';
import { Phone, Mail, MapPin, Sparkles, ArrowRight, Instagram, Twitter, Linkedin, Check } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: ActivePage) => void;
  onOpenScouting: () => void;
  onOpenCasting: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenScouting,
  onOpenCasting
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-[#05070a] bg-gradient-to-br from-purple-900/40 to-[#d4af37]/20 border-t border-white/10 pt-8 pb-4 relative z-10 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <FMA_Logo size="lg" />
            
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm font-light">
              Fabulous Modelling Agency represents the fashion world's most iconic faces. Dedicated to international mentorship, talent management, and haute couture runway coaching
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-neutral-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#e0218a]" />
                <a href="tel:+263774632812" className="hover:text-white font-bold text-sm">+263 77 463 2812</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#d4af37]" />
                <a href="mailto:castings@fabulousagency.com" className="hover:text-white">castings@fabulousagency.com</a>
              </div>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="text-[#25D366]">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                <a href="https://wa.me/263779134364" target="_blank" rel="noopener noreferrer" className="hover:text-white">+263 77 913 4364</a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-display-modern font-black text-sm uppercase tracking-wider text-white mb-4">
              Divisions & Agency
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                  Home Showcase
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('roster')} className="hover:text-white transition-colors">
                  Talent Roster (Top Models)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('mentorship')} className="hover:text-white transition-colors">
                  Mentorship & Coaching
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('campaigns')} className="hover:text-white transition-colors">
                  Editorial & Stories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Actions */}
          <div>
            <h4 className="font-display-modern font-black text-sm uppercase tracking-wider text-white mb-4">
              Casting & Scouting
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={onOpenScouting} className="text-[#e0218a] hover:text-[#ff77bb] font-semibold transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Become A Model (Apply)
                </button>
              </li>
              <li>
                <button onClick={onOpenCasting} className="text-[#d4af37] hover:text-[#fef08a] font-semibold transition-colors">
                  Schedule Casting Session
                </button>
              </li>

            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="font-display-modern font-black text-sm uppercase tracking-wider text-white mb-4">
              Casting Calls & News
            </h4>
            <p className="text-neutral-400 text-xs mb-3 font-light">
              Receive confidential fashion week casting callouts and agency updates.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-white/5 border border-emerald-500/30 text-emerald-400 flex items-center gap-2 text-xs">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscribed to FMA Dispatch</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="editor@fashion.com"
                  className="flex-1 min-w-0 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 text-white text-xs placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-bold uppercase tracking-wider text-[11px] transition-all flex items-center justify-center shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>



        {/* Bottom Credits */}
        <div className="pt-4 border-t border-white/5 mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-neutral-500 gap-4">
          <div>
            © {new Date().getFullYear()} Fabulous Modelling Agency. All Rights Reserved. <span className="mx-2 text-white/20">|</span> site by PLP Media
          </div>

          <div className="flex items-center gap-4">
            <span className="hover:text-neutral-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Representation</span>
            <span>•</span>
            <span className="hover:text-neutral-400 cursor-pointer">Model Protection Code</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { X, Sparkles, Calendar, Building, CheckCircle2, UserCheck, Mail, Phone, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FMA_Logo } from './FMA_Logo';
import { Model, CastingInquiry } from '../types';

interface ScheduleCastingModalProps {
  isOpen: boolean;
  onClose: () => void;
  allModels: Model[];
  initialSelectedModel?: Model | null;
  savedModelIds: string[];
}

export const ScheduleCastingModal: React.FC<ScheduleCastingModalProps> = ({
  isOpen,
  onClose,
  allModels,
  initialSelectedModel,
  savedModelIds
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<CastingInquiry>({
    clientName: '',
    companyOrBrand: '',
    email: '',
    phone: '',
    projectType: 'Haute Couture Runway',
    dates: 'September 2026 (Fashion Week Window)',
    location: 'Harare, Zimbabwe',
    selectedModelIds: initialSelectedModel 
      ? [initialSelectedModel.id] 
      : savedModelIds.length > 0 
      ? savedModelIds 
      : ['megan'],
    budgetTier: '$15,000 - $35,000',
    creativeBrief: ''
  });

  if (!isOpen) return null;

  const toggleModelSelection = (modelId: string) => {
    setFormData((prev) => {
      const exists = prev.selectedModelIds.includes(modelId);
      if (exists) {
        return { ...prev, selectedModelIds: prev.selectedModelIds.filter((id) => id !== modelId) };
      } else {
        return { ...prev, selectedModelIds: [...prev.selectedModelIds, modelId] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#e0218a', '#d4af37', '#ffffff']
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />

      <div className="relative w-full max-w-3xl bg-[#090d15] border border-white/15 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0c111c]">
          <div className="flex items-center gap-3">
            <FMA_Logo variant="symbol" size="sm" />
            <div>
              <h3 className="font-display-modern text-lg font-black uppercase tracking-wider text-white flex items-center gap-2">
                <span>SCHEDULE CASTING SESSION</span>
                <span className="text-xs text-[#d4af37] font-semibold tracking-normal font-sans">Direct Booking Desk</span>
              </h3>
              <p className="text-xs text-neutral-400">Request availability, rates, and option dates from agency bookers</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-12 px-4 space-y-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#e0218a] to-[#d4af37] flex items-center justify-center text-white mx-auto shadow-xl shadow-[#e0218a]/30">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="max-w-md mx-auto space-y-3">
                <h4 className="font-display-modern text-2xl font-black uppercase text-white">
                  Casting Request Dispatched
                </h4>
                <p className="text-sm text-neutral-300 leading-relaxed font-light">
                  Thank you, <strong className="text-[#fef08a]">{formData.clientName || 'Casting Director'}</strong> ({formData.companyOrBrand || 'Brand'}). Our senior talent agent has received your request for {formData.selectedModelIds.length} model(s).
                </p>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-400 text-left space-y-2">
                  <div className="text-white font-semibold flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" /> Response SLA:
                  </div>
                  <p className="text-neutral-300 text-[11px]">
                    Option confirmation & rate deck will be delivered to <span className="text-[#ff77bb]">{formData.email || 'your email'}</span> within 2 hours during agency office hours.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-8 py-3 rounded-full bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-bold text-xs uppercase tracking-widest transition-all"
              >
                Close Desk
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Brand & Client Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Your Name / Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="e.g. Sarah Jenkins (Casting Director)"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Brand / Production House *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.companyOrBrand}
                    onChange={(e) => setFormData({ ...formData, companyOrBrand: e.target.value })}
                    placeholder="e.g. Maison Margiela, Vogue, Harper's"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="casting@brand.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Phone / Office Direct
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 212 555 0199"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                  />
                </div>
              </div>

              {/* Project Type and Location */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Project Type
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0c111c] border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                  >
                    <option value="Haute Couture Runway">Haute Couture Runway</option>
                    <option value="Editorial Campaign">Editorial Campaign</option>
                    <option value="E-Commerce / Lookbook">E-Commerce / Lookbook</option>
                    <option value="Commercial / TVC">Commercial / TVC</option>
                    <option value="Billboard / Print">Billboard / Print</option>
                    <option value="Fitting / Showroom">Fitting / Showroom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Production Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Harare"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Project Budget
                  </label>
                  <select
                    value={formData.budgetTier}
                    onChange={(e) => setFormData({ ...formData, budgetTier: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0c111c] border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                  >
                    <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                    <option value="$15,000 - $35,000">$15,000 - $35,000</option>
                    <option value="$35,000 - $75,000">$35,000 - $75,000</option>
                    <option value="$75,000+ (Global Campaign)">$75,000+ (Global Campaign)</option>
                  </select>
                </div>
              </div>

              {/* Models to Option / Request */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                  Select Talent to Option ({formData.selectedModelIds.length} Selected)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto p-2 bg-black/40 rounded-xl border border-white/10">
                  {allModels.map((m) => {
                    const isSelected = formData.selectedModelIds.includes(m.id);
                    return (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => toggleModelSelection(m.id)}
                        className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all ${
                          isSelected
                            ? 'bg-[#e0218a]/20 border-[#e0218a] text-white'
                            : 'bg-white/5 border-transparent text-neutral-400 hover:text-white'
                        }`}
                      >
                        <img src={m.image} alt={m.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                        <div className="truncate">
                          <span className="font-bold text-xs block leading-tight truncate">{m.name}</span>
                          <span className="text-[10px] text-neutral-500">{m.division}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Creative Brief / Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Creative Brief & Usage Terms
                </label>
                <textarea
                  rows={3}
                  value={formData.creativeBrief}
                  onChange={(e) => setFormData({ ...formData, creativeBrief: e.target.value })}
                  placeholder="Describe concept, dates, day rates, buyouts, photographer, stylist, or hair & makeup requirements..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm resize-none"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="text-xs text-neutral-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" /> Direct Agency Confirmation
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-[#e0218a] to-[#d4af37] text-white font-display-modern text-xs font-bold uppercase tracking-widest shadow-xl shadow-[#e0218a]/30 hover:scale-105 transition-all"
                >
                  Send Casting Inquiry
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

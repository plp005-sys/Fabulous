import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Upload, 
  Check, 
  AlertCircle, 
  Camera, 
  User, 
  Ruler, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { FMA_Logo } from './FMA_Logo';
import { ScoutingApplication } from '../types';

interface ScoutingApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScoutingApplicationModal: React.FC<ScoutingApplicationModalProps> = ({
  isOpen,
  onClose
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState<ScoutingApplication>({
    fullName: '',
    email: '',
    phone: '',
    age: 19,
    city: '',
    country: '',
    heightCm: 178,
    bust: '32',
    waist: '24',
    hips: '35',
    eyeColor: 'Hazel Green',
    hairColor: 'Brown',
    instagram: '',
    experienceLevel: 'Beginner / Aspirant',
    bio: '',
    headshotUrl: '',
    fullBodyUrl: '',
    profileUrl: '',
    naturalUrl: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (field: keyof ScoutingApplication, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Simulate Photo Upload with high-quality sample image or file reader
  const handlePhotoUpload = (field: 'headshotUrl' | 'fullBodyUrl' | 'profileUrl' | 'naturalUrl', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setFormData((prev) => ({
          ...prev,
          [field]: uploadEvent.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSetSamplePhoto = (field: 'headshotUrl' | 'fullBodyUrl' | 'profileUrl' | 'naturalUrl', sampleUrl: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: sampleUrl
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#e0218a', '#d4af37', '#ffffff', '#10b981']
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-xl transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-[#090d15] border border-white/15 rounded-3xl overflow-hidden shadow-2xl z-10 my-auto flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0c111c]">
          <div className="flex items-center gap-3">
            <FMA_Logo variant="symbol" size="sm" />
            <div>
              <h3 className="font-display-modern text-lg font-black uppercase tracking-wider text-white flex items-center gap-2">
                <span>BECOME A MODEL</span>
                <span className="text-xs text-[#e0218a] font-normal tracking-normal font-sans">Digital Scouting Portal</span>
              </h3>
              <p className="text-xs text-neutral-400">Direct evaluation by Fabulous Global Talent Committee</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {submitted ? (
            /* Submission Success Screen */
            <div className="text-center py-12 px-4 space-y-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#e0218a] to-[#d4af37] flex items-center justify-center text-white mx-auto shadow-xl shadow-[#e0218a]/30 animate-pulse">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="max-w-md mx-auto space-y-3">
                <h4 className="font-display-modern text-2xl sm:text-3xl font-black uppercase text-white">
                  Application Received!
                </h4>
                <p className="text-sm text-neutral-300 leading-relaxed font-light">
                  Thank you, <strong className="text-[#fef08a]">{formData.fullName || 'Talent'}</strong>. Your polaroids and measurements have been sent directly to our Senior Mother Agency Scouting Directors in Harare.
                </p>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-400 text-left space-y-2">
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-[#e0218a]" /> Next Steps in Scouting Review:
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-[11px] text-neutral-300">
                    <li>Our agents review natural digitals within 5–7 business days.</li>
                    <li>Shortlisted candidates receive an invitation for an in-person or live video casting.</li>
                    <li>Remember: Fabulous never charges an application fee for scouting submissions.</li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-8 py-3 rounded-full bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-bold text-xs uppercase tracking-widest transition-all"
              >
                Done
              </button>
            </div>
          ) : (
            /* Multi-step Application Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Step indicator */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step >= 1 ? 'bg-[#e0218a] text-white' : 'bg-white/10 text-neutral-500'
                  }`}>
                    1
                  </span>
                  <span className="text-xs font-semibold text-neutral-300 hidden sm:inline">Identity</span>
                </div>
                <div className="h-[1px] flex-1 bg-white/10 mx-2" />
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step >= 2 ? 'bg-[#e0218a] text-white' : 'bg-white/10 text-neutral-500'
                  }`}>
                    2
                  </span>
                  <span className="text-xs font-semibold text-neutral-300 hidden sm:inline">Measurements</span>
                </div>
                <div className="h-[1px] flex-1 bg-white/10 mx-2" />
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step >= 3 ? 'bg-[#e0218a] text-white' : 'bg-white/10 text-neutral-500'
                  }`}>
                    3
                  </span>
                  <span className="text-xs font-semibold text-neutral-300 hidden sm:inline">Digitals / Polaroids</span>
                </div>
                <div className="h-[1px] flex-1 bg-white/10 mx-2" />
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    step === 4 ? 'bg-[#e0218a] text-white' : 'bg-white/10 text-neutral-500'
                  }`}>
                    4
                  </span>
                  <span className="text-xs font-semibold text-neutral-300 hidden sm:inline">Review</span>
                </div>
              </div>

              {/* Step 1: Personal Information */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Full Legal Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder="e.g. Clara Novak"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="clara@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+1 555 0192"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Age *
                      </label>
                      <input
                        type="number"
                        min={14}
                        max={35}
                        required
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 18)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Instagram / TikTok
                      </label>
                      <input
                        type="text"
                        value={formData.instagram}
                        onChange={(e) => handleInputChange('instagram', e.target.value)}
                        placeholder="@claranovak"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Current City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="e.g. Harare, Bulawayo, Mutare"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Country *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        placeholder="e.g. Sweden, United States"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Physical Specifications */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-400">
                    <p>Accurate measurements allow our scouts to evaluate runway vs commercial suitability. No professional measurements required—approximate values are accepted.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Height (cm) *
                      </label>
                      <input
                        type="number"
                        min={160}
                        max={205}
                        required
                        value={formData.heightCm}
                        onChange={(e) => handleInputChange('heightCm', parseInt(e.target.value) || 178)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Bust (inches)
                      </label>
                      <input
                        type="text"
                        value={formData.bust}
                        onChange={(e) => handleInputChange('bust', e.target.value)}
                        placeholder="32"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Waist (inches)
                      </label>
                      <input
                        type="text"
                        value={formData.waist}
                        onChange={(e) => handleInputChange('waist', e.target.value)}
                        placeholder="24"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Hips (inches)
                      </label>
                      <input
                        type="text"
                        value={formData.hips}
                        onChange={(e) => handleInputChange('hips', e.target.value)}
                        placeholder="35"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Eye Color
                      </label>
                      <input
                        type="text"
                        value={formData.eyeColor}
                        onChange={(e) => handleInputChange('eyeColor', e.target.value)}
                        placeholder="e.g. Green, Blue, Brown, Hazel"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                        Hair Color
                      </label>
                      <input
                        type="text"
                        value={formData.hairColor}
                        onChange={(e) => handleInputChange('hairColor', e.target.value)}
                        placeholder="e.g. Platinum Blonde, Dark Brown"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-[#e0218a] text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Digitals / Polaroids */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 flex items-start gap-2">
                    <Camera className="w-4 h-4 text-[#e0218a] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Digital Requirements:</span>
                      <span>Natural daylight, clean skin (no makeup/filters), simple fitted attire (tank top & jeans or swimwear). You can upload your own photos or click 'Use Quick Sample' to test.</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Headshot */}
                    <div className="p-4 rounded-xl bg-black/40 border border-white/15 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white uppercase">1. Headshot (Natural) *</span>
                        {formData.headshotUrl && <Check className="w-4 h-4 text-emerald-400" />}
                      </div>
                      {formData.headshotUrl ? (
                        <div className="relative h-40 rounded-lg overflow-hidden border border-white/10">
                          <img src={formData.headshotUrl} alt="Headshot" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => handleInputChange('headshotUrl', '')}
                            className="absolute top-2 right-2 p-1 rounded-full bg-black/70 text-white"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-white/20 rounded-lg hover:border-[#e0218a] transition-all p-3 text-center">
                          <Upload className="w-6 h-6 text-neutral-400 mb-1" />
                          <label className="cursor-pointer text-xs font-semibold text-[#ff77bb] hover:underline">
                            Upload Photo
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload('headshotUrl', e)} />
                          </label>
                          <button
                            type="button"
                            onClick={() => handleSetSamplePhoto('headshotUrl', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80')}
                            className="text-[10px] text-neutral-500 hover:text-white mt-1 underline"
                          >
                            Use Sample Headshot
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Full Length */}
                    <div className="p-4 rounded-xl bg-black/40 border border-white/15 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white uppercase">2. Full Length Body *</span>
                        {formData.fullBodyUrl && <Check className="w-4 h-4 text-emerald-400" />}
                      </div>
                      {formData.fullBodyUrl ? (
                        <div className="relative h-40 rounded-lg overflow-hidden border border-white/10">
                          <img src={formData.fullBodyUrl} alt="Full Body" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => handleInputChange('fullBodyUrl', '')}
                            className="absolute top-2 right-2 p-1 rounded-full bg-black/70 text-white"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-white/20 rounded-lg hover:border-[#e0218a] transition-all p-3 text-center">
                          <Upload className="w-6 h-6 text-neutral-400 mb-1" />
                          <label className="cursor-pointer text-xs font-semibold text-[#ff77bb] hover:underline">
                            Upload Photo
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhotoUpload('fullBodyUrl', e)} />
                          </label>
                          <button
                            type="button"
                            onClick={() => handleSetSamplePhoto('fullBodyUrl', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80')}
                            className="text-[10px] text-neutral-500 hover:text-white mt-1 underline"
                          >
                            Use Sample Full Body
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Review & Submit */}
              {step === 4 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">Application Summary</h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div><span className="text-neutral-500">Name:</span> <span className="font-semibold text-white">{formData.fullName || 'Not provided'}</span></div>
                      <div><span className="text-neutral-500">Age:</span> <span className="font-semibold text-white">{formData.age} years</span></div>
                      <div><span className="text-neutral-500">Location:</span> <span className="font-semibold text-white">{formData.city}, {formData.country}</span></div>
                      <div><span className="text-neutral-500">Height:</span> <span className="font-semibold text-white">{formData.heightCm} cm</span></div>
                      <div><span className="text-neutral-500">B/W/H:</span> <span className="font-semibold text-white">{formData.bust}/{formData.waist}/{formData.hips}</span></div>
                      <div><span className="text-neutral-500">Instagram:</span> <span className="font-semibold text-white">{formData.instagram || 'None'}</span></div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                      Tell us about your passions & goals (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      placeholder="Why do you want to join Fabulous Modeling Agency? Any prior dance, athletics, or runway experience?"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#e0218a] text-sm resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Action Navigation Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev - 1) as any)}
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                ) : <div />}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev + 1) as any)}
                    className="px-6 py-2.5 rounded-xl bg-[#e0218a] hover:bg-[#ff2a9d] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-[#e0218a]/30"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-[#e0218a] to-[#d4af37] text-white font-display-modern text-xs font-black uppercase tracking-widest shadow-xl shadow-[#e0218a]/40 hover:scale-105 transition-all"
                  >
                    Submit Scouting Application
                  </button>
                )}
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};

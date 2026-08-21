import React, { useState } from 'react';
import { CoachingProgram } from '../types';
import { COACHING_PROGRAMS } from '../data/agencyData';
import { Sparkles, Check, Clock, User, Award, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface MentorshipSectionProps {
  onOpenScouting: () => void;
}

export const MentorshipSection: React.FC<MentorshipSectionProps> = ({ onOpenScouting }) => {
  const [selectedProgram, setSelectedProgram] = useState<CoachingProgram | null>(null);
  const [enrolledSuccess, setEnrolledSuccess] = useState(false);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnrolledSuccess(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#e0218a', '#d4af37', '#ffffff']
    });
  };

  return (
    <section className="py-24 bg-[#07090e] bg-gradient-to-br from-[#d4af37]/25 via-transparent to-[#e0218a]/15 animate-gradient relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-[#d4af37] mb-4">
            <Award className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>FMA International Academy</span>
          </div>

          <h2 className="font-display-modern text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white mb-4">
            MENTORSHIP • MANAGEMENT • COACHING
          </h2>

          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Behind every iconic fashion week stride and flawless magazine cover lies rigorous, master-level training. Our academy transforms natural charisma into an enduring international career.
          </p>
        </div>

        {/* 3 Core Academy Masterclasses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {COACHING_PROGRAMS.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl bg-[#0c101a] border border-white/10 hover:border-[#e0218a]/50 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-[#e0218a]/10 group"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                    program.category === 'Coaching'
                      ? 'bg-[#e0218a]/20 text-[#ff77bb] border border-[#e0218a]/30'
                      : program.category === 'Mentorship'
                      ? 'bg-[#d4af37]/20 text-[#fef08a] border border-[#d4af37]/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {program.category}
                  </span>

                  
                </div>

                <h3 className="font-display-modern text-xl font-black uppercase text-white mb-2 group-hover:text-[#fef08a] transition-colors">
                  {program.title}
                </h3>

                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-6">
                  {program.description}
                </p>

                {/* Coach info */}
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 mb-6">
                  <img
                    src={program.coachImage}
                    alt={program.coach}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block truncate">{program.coach}</span>
                    <span className="text-[10px] text-neutral-400 block truncate">{program.coachRole}</span>
                  </div>
                </div>

                {/* Curriculum Bullet points */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 block">
                    Curriculum Highlights:
                  </span>
                  {program.curriculum.slice(0, 3).map((curr, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-neutral-400">
                      <Check className="w-3.5 h-3.5 text-[#e0218a] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{curr}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setSelectedProgram(program)}
                className="w-full py-3 rounded-xl bg-white/10 group-hover:bg-[#e0218a] text-white font-display-modern text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
              >
                <span>View Syllabus & Enroll</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Direct Pathway Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#141a29] via-[#1a0f24] to-[#12241d] p-8 sm:p-12 border border-white/15 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h3 className="font-display-modern text-2xl sm:text-3xl font-black uppercase text-white mb-2">
              Ready for Agency Representation?
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed font-light">
              We scout talent globally throughout the entire year. Complete our online digital scouting form to receive an evaluation from our agents in Harare.
            </p>
          </div>

          <button
            onClick={onOpenScouting}
            className="px-8 py-4 rounded-full bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-display-modern text-xs font-black uppercase tracking-widest shadow-2xl shadow-[#e0218a]/40 transition-all hover:scale-105 shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#fef08a]" />
            Submit Scouting Application
          </button>
        </div>

      </div>

      {/* Program Syllabus & Enrollment Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={() => setSelectedProgram(null)} />
          <div className="relative w-full max-w-xl bg-[#0a0e17] border border-white/15 rounded-3xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#e0218a]">{selectedProgram.category} Masterclass</span>
              <button onClick={() => setSelectedProgram(null)} className="text-neutral-400 hover:text-white">
                ✕
              </button>
            </div>

            {enrolledSuccess ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-display-modern text-2xl font-black uppercase text-white">Enrollment Request Received</h4>
                <p className="text-sm text-neutral-300">
                  Our Academy Director will contact you within 24 hours with session dates and preparation guidelines.
                </p>
                <button
                  onClick={() => {
                    setEnrolledSuccess(false);
                    setSelectedProgram(null);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#e0218a] text-white font-bold text-xs uppercase"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display-modern text-2xl font-black uppercase text-white mb-2">{selectedProgram.title}</h3>
                  <p className="text-xs text-neutral-300 font-light leading-relaxed">{selectedProgram.description}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">Complete Course Syllabus:</h4>
                  <ul className="space-y-2">
                    {selectedProgram.curriculum.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                        <Check className="w-4 h-4 text-[#e0218a] shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <form onSubmit={handleEnrollSubmit} className="space-y-3 pt-4 border-t border-white/10">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-[#e0218a]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email Address"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs focus:outline-none focus:border-[#e0218a]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#e0218a] to-[#d4af37] text-white font-bold text-xs uppercase tracking-widest shadow-lg"
                  >
                    Reserve Academy Spot 
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

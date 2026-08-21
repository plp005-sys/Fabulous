import React, { useState } from 'react';
import { Model, CoachingProgram } from '../types';
import { Search, X, ArrowUpRight, Sparkles } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  models: Model[];
  programs: CoachingProgram[];
  onSelectModel: (model: Model) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  models,
  programs,
  onSelectModel
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matchedModels = models.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.division.toLowerCase().includes(query.toLowerCase()) ||
    m.location.toLowerCase().includes(query.toLowerCase()) ||
    m.eyes.toLowerCase().includes(query.toLowerCase()) ||
    m.hair.toLowerCase().includes(query.toLowerCase())
  );

  const matchedPrograms = programs.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.coach.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-20">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-[#0a0e17] border border-white/15 rounded-3xl p-6 shadow-2xl z-10 space-y-4">
        
        <div className="flex items-center gap-3 pb-4 border-b border-white/10">
          <Search className="w-5 h-5 text-[#e0218a]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search models (e.g. Megan, Amy, High Fashion), locations, or masterclasses..."
            className="w-full bg-transparent text-white text-base focus:outline-none placeholder:text-neutral-500"
          />
          <button onClick={onClose} className="p-1 rounded-lg text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto space-y-4 pr-1">
          {/* Models */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
              Models ({matchedModels.length})
            </div>
            <div className="space-y-1.5">
              {matchedModels.map((m) => (
                <div
                  key={m.id}
                  onClick={() => {
                    onSelectModel(m);
                    onClose();
                  }}
                  className="p-2.5 rounded-xl hover:bg-white/10 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img src={m.image} alt={m.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <span className="font-display-modern font-black text-sm uppercase text-white block">{m.name}</span>
                      <span className="text-[11px] text-neutral-400">{m.division} • {m.height}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#e0218a]" />
                </div>
              ))}
            </div>
          </div>

          {/* Programs */}
          {matchedPrograms.length > 0 && (
            <div className="pt-2 border-t border-white/10">
              <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Academy Masterclasses ({matchedPrograms.length})
              </div>
              <div className="space-y-1.5">
                {matchedPrograms.map((p) => (
                  <div key={p.id} className="p-2.5 rounded-xl bg-white/5 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-xs text-white block">{p.title}</span>
                      <span className="text-[10px] text-[#d4af37]">{p.category} • Coach: {p.coach}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-300">{p.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

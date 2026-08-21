import React from 'react';
import { Model } from '../types';
import { X, Trash2, Calendar, FileDown, Sparkles, ExternalLink, BookmarkCheck } from 'lucide-react';
import { FMA_Logo } from './FMA_Logo';

interface CastingLightboxDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedModels: Model[];
  onRemoveModel: (id: string) => void;
  onClearAll: () => void;
  onSelectModel: (model: Model) => void;
  onProceedToBooking: () => void;
}

export const CastingLightboxDrawer: React.FC<CastingLightboxDrawerProps> = ({
  isOpen,
  onClose,
  savedModels,
  onRemoveModel,
  onClearAll,
  onSelectModel,
  onProceedToBooking
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#090d15] border-l border-white/15 h-full z-10 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-[#0c111c]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <BookmarkCheck className="w-5 h-5 text-[#d4af37]" />
              <h3 className="font-display-modern text-lg font-black uppercase tracking-wider text-white">
                Casting Lightbox
              </h3>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-neutral-300">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>{savedModels.length} Model(s) Selected for Option</span>
            {savedModels.length > 0 && (
              <button onClick={onClearAll} className="text-[#ff77bb] hover:underline flex items-center gap-1 text-[11px]">
                <Trash2 className="w-3 h-3" /> Clear All
              </button>
            )}
          </div>
        </div>

        {/* Content list */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {savedModels.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-500 mx-auto">
                <BookmarkCheck className="w-8 h-8" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Your Casting Deck is Empty</h4>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">
                Click the bookmark icon on any model card or comp card to compile a customized casting package.
              </p>
            </div>
          ) : (
            savedModels.map((model) => (
              <div
                key={model.id}
                className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 flex items-center gap-3 transition-all group"
              >
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-14 h-16 rounded-xl object-cover shrink-0 cursor-pointer"
                  onClick={() => {
                    onSelectModel(model);
                    onClose();
                  }}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 
                      className="font-display-modern font-black text-sm uppercase text-white truncate cursor-pointer hover:text-[#fef08a]"
                      onClick={() => {
                        onSelectModel(model);
                        onClose();
                      }}
                    >
                      {model.name}
                    </h4>
                    <button
                      onClick={() => onRemoveModel(model.id)}
                      className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                      title="Remove from deck"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-[11px] text-neutral-400 flex items-center gap-2 mt-0.5">
                    <span>{model.division}</span>
                    <span>•</span>
                    <span>{model.height.split('/')[0]}</span>
                  </div>
                  <div className="text-[10px] text-neutral-500 mt-1 font-mono">
                    B:{model.bust.split('/')[0]} W:{model.waist.split('/')[0]} H:{model.hips.split('/')[0]}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {savedModels.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#0c111c] space-y-3">
            <button
              onClick={() => {
                onProceedToBooking();
                onClose();
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-[#e0218a] hover:bg-[#ff2a9d] text-white font-display-modern text-xs font-bold uppercase tracking-widest transition-all shadow-xl shadow-[#e0218a]/30 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Request Option for {savedModels.length} Model(s)
            </button>
            <div className="text-center text-[10px] text-neutral-500">
              Agency confirmation sent directly to client within 2 hours
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

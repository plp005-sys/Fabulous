/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ActivePage, Model } from './types';
import { MODELS_DATA, COACHING_PROGRAMS } from './data/agencyData';
import { Navbar } from './components/Navbar';
import { SpotlightBackground } from './components/SpotlightBackground';
import { HeroSection } from './components/HeroSection';
import { TopModelsGrid } from './components/TopModelsGrid';
import { AgencyStoryHello } from './components/AgencyStoryHello';
import { MentorshipSection } from './components/MentorshipSection';
import { AboutSection } from './components/AboutSection';
import { CastingSection } from './components/CastingSection';
import { RosterView } from './components/RosterView';
import { Footer } from './components/Footer';
import { ModelCompCardModal } from './components/ModelCompCardModal';
import { ScoutingApplicationModal } from './components/ScoutingApplicationModal';
import { ScheduleCastingModal } from './components/ScheduleCastingModal';
import { CastingLightboxDrawer } from './components/CastingLightboxDrawer';
import { SearchModal } from './components/SearchModal';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [savedModelIds, setSavedModelIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('fma_casting_deck');
      return stored ? JSON.parse(stored) : ['megan', 'amy'];
    } catch {
      return ['megan', 'amy'];
    }
  });

  const [isScoutingOpen, setIsScoutingOpen] = useState(false);
  const [isCastingOpen, setIsCastingOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [castingPreselectModel, setCastingPreselectModel] = useState<Model | null>(null);

  // Sync saved models to local storage
  useEffect(() => {
    try {
      localStorage.setItem('fma_casting_deck', JSON.stringify(savedModelIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedModelIds]);

  const handleToggleLightbox = (modelId: string) => {
    setSavedModelIds((prev) => {
      if (prev.includes(modelId)) {
        return prev.filter((id) => id !== modelId);
      } else {
        return [...prev, modelId];
      }
    });
  };

  const isSavedInLightbox = (modelId: string) => {
    return savedModelIds.includes(modelId);
  };

  const handleClearLightbox = () => {
    setSavedModelIds([]);
  };

  const handleRemoveFromLightbox = (modelId: string) => {
    setSavedModelIds((prev) => prev.filter((id) => id !== modelId));
  };

  const handleBookModelFromCompCard = (model: Model) => {
    setCastingPreselectModel(model);
    setIsCastingOpen(true);
  };

  const handleSelectModelByName = (name: string) => {
    const found = MODELS_DATA.find((m) => m.name.toLowerCase() === name.toLowerCase());
    if (found) {
      setSelectedModel(found);
    }
  };

  const savedModelsList = MODELS_DATA.filter((m) => savedModelIds.includes(m.id));

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-neutral-100 font-sans selection:bg-[#e0218a] selection:text-white relative">
      
      {/* Interactive Mouse-Following Spotlight & Ambient Aura (inspired by the style.png) */}
      <SpotlightBackground />

      {/* Floating Modern Luxury Navigation Bar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenScouting={() => setIsScoutingOpen(true)}
        onOpenCasting={() => {
          setCastingPreselectModel(null);
          setIsCastingOpen(true);
        }}
        onOpenLightbox={() => setIsLightboxOpen(true)}
        lightboxCount={savedModelIds.length}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Page Routing Views */}
      <main className="relative z-10">
        {activePage === 'home' && (
          <>
            {/* Cinematic Hero */}
            <HeroSection
              onExploreRoster={() => {
                const el = document.getElementById('topmodels-section');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleNavigate('roster');
                }
              }}
              onOpenScouting={() => setIsScoutingOpen(true)}
              onOpenCasting={() => {
                setCastingPreselectModel(null);
                setIsCastingOpen(true);
              }}
            />

            {/* TOPMODELS Grid (Megan, Amy, Rachel, Elena, Afyna from the page.jfif) */}
            <TopModelsGrid
              models={MODELS_DATA}
              onSelectModel={(model) => setSelectedModel(model)}
              onToggleLightbox={handleToggleLightbox}
              isSavedInLightbox={isSavedInLightbox}
              onViewAllRoster={() => handleNavigate('roster')}
            />

            {/* Agency Story "Hello!" Section (from the page.jfif) */}
            <AgencyStoryHello
              onOpenScouting={() => setIsScoutingOpen(true)}
              onOpenCasting={() => {
                setCastingPreselectModel(null);
                setIsCastingOpen(true);
              }}
            />



          </>
        )}

        {activePage === 'roster' && (
          <RosterView
            models={MODELS_DATA}
            onSelectModel={(model) => setSelectedModel(model)}
            onToggleLightbox={handleToggleLightbox}
            isSavedInLightbox={isSavedInLightbox}
            onOpenScouting={() => setIsScoutingOpen(true)}
            onOpenLightbox={() => setIsLightboxOpen(true)}
            lightboxCount={savedModelIds.length}
          />
        )}

        {activePage === 'mentorship' && (
          <div className="pt-16">
            <MentorshipSection
              onOpenScouting={() => setIsScoutingOpen(true)}
            />
          </div>
        )}

        {activePage === 'castings' && (
          <div className="pt-0">
            <CastingSection />
          </div>
        )}

        {activePage === 'about' && (
          <div className="pt-16">
            <AboutSection />
            <AgencyStoryHello
              onOpenScouting={() => setIsScoutingOpen(true)}
              onOpenCasting={() => {
                setCastingPreselectModel(null);
                setIsCastingOpen(true);
              }}
            />
          </div>
        )}
      </main>

      {/* Global Luxury Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenScouting={() => setIsScoutingOpen(true)}
        onOpenCasting={() => {
          setCastingPreselectModel(null);
          setIsCastingOpen(true);
        }}
      />

      {/* Model Comp Card & Portfolio Modal */}
      {selectedModel && (
        <ModelCompCardModal
          model={selectedModel}
          onClose={() => setSelectedModel(null)}
          onBookModel={handleBookModelFromCompCard}
          isSavedInLightbox={isSavedInLightbox(selectedModel.id)}
          onToggleLightbox={handleToggleLightbox}
        />
      )}

      {/* Scouting Application Modal ("Become A Model") */}
      <ScoutingApplicationModal
        isOpen={isScoutingOpen}
        onClose={() => setIsScoutingOpen(false)}
      />

      {/* Schedule Casting & Booking Desk Modal */}
      <ScheduleCastingModal
        isOpen={isCastingOpen}
        onClose={() => {
          setIsCastingOpen(false);
          setCastingPreselectModel(null);
        }}
        allModels={MODELS_DATA}
        initialSelectedModel={castingPreselectModel}
        savedModelIds={savedModelIds}
      />

      {/* Casting Lightbox / Deck Drawer */}
      <CastingLightboxDrawer
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        savedModels={savedModelsList}
        onRemoveModel={handleRemoveFromLightbox}
        onClearAll={handleClearLightbox}
        onSelectModel={(model) => setSelectedModel(model)}
        onProceedToBooking={() => {
          setCastingPreselectModel(null);
          setIsCastingOpen(true);
        }}
      />

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        models={MODELS_DATA}
        programs={COACHING_PROGRAMS}
        onSelectModel={(model) => setSelectedModel(model)}
      />

    </div>
  );
}

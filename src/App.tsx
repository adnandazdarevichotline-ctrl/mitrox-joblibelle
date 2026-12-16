import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ApplyModal } from './components/ApplyModal';
import {
  AusbildungView,
  BewerbungView,
  UnterkunftView,
} from './components/DedicatedViews';
import { GamesArcadeView } from './components/GamesArcadeView';
import { HomeOceanView } from './components/HomeOceanView';
import { JobBoardView } from './components/JobBoardView';
import { PortalHeader } from './components/PortalHeader';
import { PortalHubView } from './components/PortalHubView';
import { RegionalCardsView } from './components/RegionalCardsView';
import { SidePanel } from './components/SidePanel';
import { REGIONS } from './data/portalData';
import { ASSETS } from './data/translations';
import type {
  ApplicantProfile,
  HubFocus,
  JobListing,
  Language,
  MiniGameId,
  PortalView,
  RegionId,
} from './types';

const STORAGE_KEYS = {
  lang: 'mitrox_lang_v3',
  appliedJobs: 'mitrox_applied_jobs',
  housingRequests: 'mitrox_housing_requests',
  ausbildungApplied: 'mitrox_ausbildung_applied',
  profile: 'mitrox_profile',
} as const;

const DEFAULT_PROFILE: ApplicantProfile = {
  fullName: '',
  email: '',
  phone: '',
  targetRole: '',
  germanLevel: 'B1',
  needsHousing: true,
  experienceYears: '',
  notes: '',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      return saved === 'DE' || saved === 'EN' || saved === 'BHS' ? saved : 'DE';
    } catch {
      return 'DE';
    }
  });

  const [currentView, setCurrentView] = useState<PortalView>('home');
  const [hubFocus, setHubFocus] = useState<HubFocus>(null);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [activeGame, setActiveGame] = useState<MiniGameId>('memory');
  const [selectedRegion, setSelectedRegion] = useState<RegionId>('deutschland');
  const [activeApplyJob, setActiveApplyJob] = useState<JobListing | null>(null);

  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.appliedJobs, [])
  );
  const [requestedHousingIds, setRequestedHousingIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.housingRequests, [])
  );
  const [appliedAusbildungIds, setAppliedAusbildungIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.ausbildungApplied, [])
  );
  const [profile, setProfile] = useState<ApplicantProfile>(() =>
    readJson<ApplicantProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = language === 'BHS' ? 'bs' : language.toLowerCase();
  }, [language]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedRegion]);

  const handleGoHome = () => {
    setHubFocus(null);
    setCurrentView('home');
  };

  const handleEnterHub = (focus: HubFocus) => {
    setHubFocus(focus);
    setCurrentView('hub');
  };

  const handleNavigate = (view: PortalView) => {
    if (view === 'home') {
      setHubFocus(null);
    }
    setCurrentView(view);
  };

  const handleBackToHub = () => {
    setCurrentView('hub');
  };

  const handleOpenGame = (gameId: MiniGameId) => {
    setActiveGame(gameId);
    setCurrentView('games');
  };

  const handleSelectRegion = (regionId: RegionId) => {
    setSelectedRegion(regionId);
    setCurrentView('jobs');
  };

  const handleSubmitJobApplication = (jobId: string, updatedProfile: ApplicantProfile) => {
    setAppliedJobIds((prev) => {
      const next = prev.includes(jobId) ? prev : [...prev, jobId];
      try {
        localStorage.setItem(STORAGE_KEYS.appliedJobs, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setProfile(updatedProfile);
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(updatedProfile));
    } catch {
      // ignore storage errors
    }
  };

  const handleRequestHousing = (id: string) => {
    setRequestedHousingIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEYS.housingRequests, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleApplyAusbildung = (id: string) => {
    setAppliedAusbildungIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEYS.ausbildungApplied, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleSaveProfile = (nextProfile: ApplicantProfile) => {
    setProfile(nextProfile);
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(nextProfile));
    } catch {
      // ignore storage errors
    }
  };

  const isHome = currentView === 'home';

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#05080F] text-[#EEF0F4]">
      {/* Full-bleed vivid artwork backdrop — zero milky white fog or washout */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05080F]">
        <AnimatePresence mode="sync" initial={false}>
          {isHome ? (
            <motion.img
              key="bg-ocean-cave"
              src={ASSETS.stoneCaveShip}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="vivid-artwork absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : (
            <motion.img
              key="bg-pirate-map"
              src={ASSETS.pirateShipMap}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="vivid-artwork absolute inset-0 h-full w-full object-cover object-[50%_38%]"
            />
          )}
        </AnimatePresence>
      </div>

      <PortalHeader
        language={language}
        onLanguageChange={setLanguage}
        currentView={currentView}
        onNavigate={handleNavigate}
        onGoHome={handleGoHome}
        onToggleSidePanel={() => setIsSidePanelOpen((prev) => !prev)}
      />

      <SidePanel
        isOpen={isSidePanelOpen}
        onOpen={() => setIsSidePanelOpen(true)}
        onClose={() => setIsSidePanelOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
        currentView={currentView}
        activeGame={activeGame}
        onNavigate={handleNavigate}
        onOpenGame={handleOpenGame}
      />

      <main className="relative z-10 flex flex-1 flex-col">
        {currentView === 'home' && (
          <HomeOceanView language={language} onEnterHub={handleEnterHub} />
        )}

        {currentView === 'hub' && (
          <PortalHubView
            language={language}
            focus={hubFocus}
            onSelectView={handleNavigate}
            onBackHome={handleGoHome}
          />
        )}

        {currentView === 'regions' && (
          <RegionalCardsView
            language={language}
            onSelectRegion={handleSelectRegion}
            onBack={handleBackToHub}
          />
        )}

        {currentView === 'jobs' && (
          <JobBoardView
            language={language}
            regionId={selectedRegion}
            onSelectRegion={setSelectedRegion}
            onBack={() => setCurrentView('regions')}
            appliedJobIds={appliedJobIds}
            onOpenApply={(job) => setActiveApplyJob(job)}
          />
        )}

        {currentView === 'unterkunft' && (
          <UnterkunftView
            language={language}
            onBack={handleBackToHub}
            requestedIds={requestedHousingIds}
            onRequestHousing={handleRequestHousing}
          />
        )}

        {currentView === 'ausbildung' && (
          <AusbildungView
            language={language}
            onBack={handleBackToHub}
            appliedAusbildungIds={appliedAusbildungIds}
            onApplyAusbildung={handleApplyAusbildung}
          />
        )}

        {currentView === 'bewerbung' && (
          <BewerbungView
            language={language}
            onBack={handleBackToHub}
            profile={profile}
            onSaveProfile={handleSaveProfile}
          />
        )}

        {currentView === 'games' && (
          <GamesArcadeView
            language={language}
            activeGame={activeGame}
            onSelectGame={setActiveGame}
            onBack={handleBackToHub}
          />
        )}
      </main>

      {!isHome && (
        <footer className="relative z-10 border-t border-[#E6D2A2]/25 bg-[#050A14]/78 px-4 py-4 backdrop-blur-[12px] md:px-8">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 text-xs text-[#E5E7EB]/85">
            <span className="font-display tracking-[0.14em] text-[#F7E8C4]">
              MITROX · JobLibelle
            </span>
            <span>{REGIONS.map((r) => r.title[language]).join(' · ')}</span>
          </div>
        </footer>
      )}

      <ApplyModal
        key={activeApplyJob?.id ?? 'closed'}
        language={language}
        job={activeApplyJob}
        profile={profile}
        onClose={() => setActiveApplyJob(null)}
        onSubmitApplication={handleSubmitJobApplication}
      />
    </div>
  );
}

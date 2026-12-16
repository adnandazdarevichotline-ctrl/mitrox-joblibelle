import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Building2,
  Compass,
  FileText,
  Gamepad2,
  GraduationCap,
  Grid2x2,
  Home,
  LayoutGrid,
  PanelLeftOpen,
  X,
  Zap,
} from 'lucide-react';
import { ASSETS, UI_COPY } from '../data/translations';
import type { Language, MiniGameId, PortalView } from '../types';

interface SidePanelProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentView: PortalView;
  activeGame: MiniGameId;
  onNavigate: (view: PortalView) => void;
  onOpenGame: (game: MiniGameId) => void;
}

const LANGUAGES: Language[] = ['DE', 'EN', 'BHS'];

export function SidePanel({
  isOpen,
  onOpen,
  onClose,
  language,
  onLanguageChange,
  currentView,
  activeGame,
  onNavigate,
  onOpenGame,
}: SidePanelProps) {
  const t = UI_COPY[language].sidePanel;
  const nav = UI_COPY[language].nav;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const quickLinks: { view: PortalView; label: string; icon: typeof Home }[] = [
    { view: 'home', label: t.homeLink, icon: Home },
    { view: 'hub', label: t.hubLink, icon: LayoutGrid },
    { view: 'regions', label: nav.job, icon: Briefcase },
    { view: 'unterkunft', label: nav.unterkunft, icon: Building2 },
    { view: 'ausbildung', label: nav.ausbildung, icon: GraduationCap },
    { view: 'bewerbung', label: nav.bewerbung, icon: FileText },
  ];

  const gameLinks: { id: MiniGameId; icon: typeof Compass; name: string; tag: string }[] = [
    { id: 'memory', icon: Compass, name: t.games.memory.name, tag: t.games.memory.tag },
    { id: '2048', icon: Grid2x2, name: t.games['2048'].name, tag: t.games['2048'].tag },
    { id: 'reflex', icon: Zap, name: t.games.reflex.name, tag: t.games.reflex.tag },
  ];

  const handleLinkClick = (view: PortalView) => {
    onNavigate(view);
    onClose();
  };

  const handleGameClick = (gameId: MiniGameId) => {
    onOpenGame(gameId);
    onClose();
  };

  return (
    <>
      {/* Subtle left-edge handle tab on tablet/desktop when collapsed */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={t.openAria}
          className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 cursor-pointer flex-col items-center gap-2 rounded-r-2xl border border-l-0 border-[#E6D2A2]/60 bg-[#060C18]/78 px-2 py-4 text-[#E6D2A2] backdrop-blur-md shadow-[0_10px_28px_rgba(0,0,0,0.75)] transition-all hover:bg-[#0D172B]/90 hover:pr-3 hover:text-[#F7E8C4] focus-visible:outline-2 focus-visible:outline-[#E6D2A2] sm:flex"
        >
          <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
          <span
            className="font-display text-[10px] font-bold tracking-[0.22em] uppercase"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {t.edgeLabel}
          </span>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop click-away */}
            <motion.div
              key="sidepanel-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              aria-hidden="true"
              className="fixed inset-0 z-50 bg-[#03060C]/62 backdrop-blur-[2px]"
            />

            {/* Collapsible Left Drawer ("Seitenpanel") */}
            <motion.aside
              key="sidepanel-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t.title}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="water-droplet-glass fixed inset-y-0 left-0 z-50 flex w-[86vw] max-w-[320px] flex-col justify-between overflow-y-auto border-y-0 border-l-0 border-r border-[#E6D2A2]/50 p-5"
            >
              <div>
                {/* Drawer Header with Mascot Emblem */}
                <div className="flex items-center justify-between gap-3 border-b border-[#E6D2A2]/25 pb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={ASSETS.mascotEmblem}
                      alt="JobLibelle"
                      referrerPolicy="no-referrer"
                      className="h-11 w-11 shrink-0 rounded-full border border-[#E6D2A2]/80 object-cover shadow-md"
                    />
                    <div className="min-w-0">
                      <p className="font-display truncate text-xs font-bold tracking-[0.14em] text-[#F7E8C4]">
                        MITROX · JobLibelle
                      </p>
                      <p className="truncate text-[11px] font-medium tracking-wider uppercase text-[#C5A869]">
                        {t.title}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={t.closeAria}
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E6D2A2]/35 bg-[#060C18]/70 text-[#E6D2A2] transition-colors hover:border-[#F7E8C4] hover:text-[#F7E8C4]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Quick Links */}
                <div className="mt-5">
                  <p className="px-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C5A869]">
                    {t.quickLinks}
                  </p>
                  <nav aria-label={t.quickLinks} className="mt-2 space-y-1">
                    {quickLinks.map((item) => {
                      const Icon = item.icon;
                      const isActive =
                        currentView === item.view ||
                        (item.view === 'regions' && currentView === 'jobs');
                      return (
                        <button
                          key={item.view}
                          type="button"
                          onClick={() => handleLinkClick(item.view)}
                          className={`flex w-full min-h-[42px] cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                            isActive
                              ? 'border border-[#E6D2A2]/60 bg-[#C5A869]/22 text-[#F7E8C4]'
                              : 'border border-transparent text-[#E5E7EB] hover:bg-[#0B1426]/70 hover:text-[#F7E8C4]'
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0 text-[#E6D2A2]" aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* SPIELE Section with 3 Instant Mini-Games */}
                <div className="mt-6 border-t border-[#E6D2A2]/25 pt-5">
                  <div className="flex items-center justify-between px-2">
                    <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#E6D2A2]">
                      <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.gamesTitle}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleLinkClick('games')}
                      className="cursor-pointer text-[11px] font-medium text-[#C5A869] underline-offset-4 hover:text-[#F7E8C4] hover:underline"
                    >
                      {t.openAllGames}
                    </button>
                  </div>

                  <div className="mt-2.5 space-y-1.5">
                    {gameLinks.map((game) => {
                      const Icon = game.icon;
                      const isSelected = currentView === 'games' && activeGame === game.id;
                      return (
                        <button
                          key={game.id}
                          type="button"
                          onClick={() => handleGameClick(game.id)}
                          className={`flex w-full min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? 'border-[#E6D2A2]/75 bg-[#C5A869]/25 text-[#F7E8C4]'
                              : 'border-[#E6D2A2]/25 bg-[#050A14]/65 text-[#E5E7EB] hover:border-[#E6D2A2]/60 hover:text-[#F7E8C4]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon className="h-4 w-4 shrink-0 text-[#E6D2A2]" aria-hidden="true" />
                            <span className="truncate text-sm font-semibold">{game.name}</span>
                          </span>
                          <span className="font-mono-num shrink-0 text-[11px] text-[#C5A869]">
                            {game.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Language Switcher at Drawer Footer */}
              <div className="mt-6 border-t border-[#E6D2A2]/25 pt-4">
                <p className="mb-2 px-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C5A869]">
                  {t.languageLabel}
                </p>
                <div
                  role="group"
                  aria-label={t.languageLabel}
                  className="grid grid-cols-3 gap-1 rounded-xl border border-[#E6D2A2]/35 bg-[#050A14]/75 p-1"
                >
                  {LANGUAGES.map((lang) => {
                    const active = language === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => onLanguageChange(lang)}
                        className={`min-h-[38px] cursor-pointer rounded-lg text-xs font-bold tracking-wider transition-colors ${
                          active
                            ? 'bg-[#C5A869] text-[#0E121A]'
                            : 'text-[#E5E7EB]/85 hover:text-[#F7E8C4]'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

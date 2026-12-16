import { PanelLeft } from 'lucide-react';
import { ASSETS, UI_COPY } from '../data/translations';
import type { Language, PortalView } from '../types';

interface PortalHeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  currentView: PortalView;
  onNavigate: (view: PortalView) => void;
  onGoHome: () => void;
  onToggleSidePanel: () => void;
}

const LANGUAGES: Language[] = ['DE', 'EN', 'BHS'];

export function PortalHeader({
  language,
  onLanguageChange,
  currentView,
  onNavigate,
  onGoHome,
  onToggleSidePanel,
}: PortalHeaderProps) {
  const t = UI_COPY[language];

  const navItems: { view: PortalView; label: string; active: boolean }[] = [
    { view: 'regions', label: t.nav.job, active: currentView === 'regions' || currentView === 'jobs' },
    { view: 'unterkunft', label: t.nav.unterkunft, active: currentView === 'unterkunft' },
    { view: 'ausbildung', label: t.nav.ausbildung, active: currentView === 'ausbildung' },
    { view: 'bewerbung', label: t.nav.bewerbung, active: currentView === 'bewerbung' },
    { view: 'games', label: t.nav.spiele, active: currentView === 'games' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6D2A2]/30 bg-[#050A14]/72 backdrop-blur-[12px]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-3 py-2.5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Side Panel Trigger + Brand Wordmark */}
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          <button
            type="button"
            onClick={onToggleSidePanel}
            aria-label={t.sidePanel.openAria}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E6D2A2]/45 bg-[#081020]/80 text-[#E6D2A2] transition-colors hover:border-[#F7E8C4] hover:text-[#F7E8C4] focus-visible:outline-2 focus-visible:outline-[#E6D2A2]"
          >
            <PanelLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="flex cursor-pointer items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2A2]"
          >
            <img
              src={ASSETS.mascotEmblem}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="hidden h-8 w-8 shrink-0 rounded-full border border-[#E6D2A2]/75 object-cover sm:block"
            />
            <span className="font-display text-xs font-bold tracking-[0.06em] text-[#F7E8C4] transition-colors hover:text-[#FFFFFF] sm:text-base sm:tracking-[0.12em] lg:text-lg">
              MITROX · JobLibelle
            </span>
          </button>
        </div>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className={`cursor-pointer text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2A2] ${
                item.active
                  ? 'text-[#F7E8C4] underline decoration-[#E6D2A2] decoration-2 underline-offset-8'
                  : 'text-[#E5E7EB]/90 hover:text-[#F7E8C4]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: DE | EN | BHS Switcher */}
        <div className="flex items-center shrink-0">
          <div
            role="group"
            aria-label={t.sidePanel.languageLabel}
            className="flex items-center rounded-xl border border-[#E6D2A2]/40 bg-[#081020]/82 p-0.5"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`min-h-[32px] cursor-pointer rounded-lg px-2 py-1 text-[11px] font-bold tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#E6D2A2] sm:px-3 sm:text-xs ${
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
      </div>
    </header>
  );
}

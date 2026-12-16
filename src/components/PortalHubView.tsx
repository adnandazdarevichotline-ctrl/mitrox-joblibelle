import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { ASSETS, HUB_BADGE_LABELS, UI_COPY } from '../data/translations';
import type { HubFocus, Language, PortalView } from '../types';

interface PortalHubViewProps {
  language: Language;
  focus: HubFocus;
  onSelectView: (view: PortalView) => void;
  onBackHome: () => void;
}

export function PortalHubView({
  language,
  focus,
  onSelectView,
  onBackHome,
}: PortalHubViewProps) {
  const t = UI_COPY[language].hub;

  const cards: {
    id: 'job' | 'unterkunft' | 'ausbildung' | 'bewerbung';
    view: PortalView;
    icon: typeof Briefcase;
    title: string;
    subtitle: string;
    metric: string;
    highlighted: boolean;
  }[] = [
    {
      id: 'job',
      view: 'regions',
      icon: Briefcase,
      title: t.cards.job.title,
      subtitle: t.cards.job.subtitle,
      metric: t.cards.job.metric,
      highlighted: focus === 'job',
    },
    {
      id: 'unterkunft',
      view: 'unterkunft',
      icon: Building2,
      title: t.cards.unterkunft.title,
      subtitle: t.cards.unterkunft.subtitle,
      metric: t.cards.unterkunft.metric,
      highlighted: focus === 'unterkunft',
    },
    {
      id: 'ausbildung',
      view: 'ausbildung',
      icon: GraduationCap,
      title: t.cards.ausbildung.title,
      subtitle: t.cards.ausbildung.subtitle,
      metric: t.cards.ausbildung.metric,
      highlighted: false,
    },
    {
      id: 'bewerbung',
      view: 'bewerbung',
      icon: FileText,
      title: t.cards.bewerbung.title,
      subtitle: t.cards.bewerbung.subtitle,
      metric: t.cards.bewerbung.metric,
      highlighted: false,
    },
  ];

  return (
    <section
      aria-label="Portal Hub"
      className="relative flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 md:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="hub-glass-shell w-full max-w-[1040px] rounded-3xl p-5 sm:p-8 lg:p-10"
      >
        {/* Hub Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6D2A2]/30 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.mascotEmblem}
              alt="JobLibelle Emblem"
              referrerPolicy="no-referrer"
              className="h-14 w-14 shrink-0 rounded-full border-2 border-[#E6D2A2]/80 object-cover shadow-[0_8px_22px_rgba(0,0,0,0.75)] sm:h-16 sm:w-16"
            />
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#E6D2A2]">
                {t.kicker}
              </p>
              <h1
                className="font-display mt-1 text-2xl font-bold tracking-wide text-[#F7E8C4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {t.headline}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[42px] self-start cursor-pointer rounded-xl border border-[#E6D2A2]/55 bg-[#060C18]/70 px-4 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#F7E8C4] whitespace-nowrap shrink-0 backdrop-blur-md transition-colors hover:border-[#F7E8C4] hover:bg-[#0D172B]/85 sm:self-center"
          >
            {t.backToOcean}
          </button>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F1F3F6] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
          {t.subcopy}
        </p>

        {/* 4 Organized Inner Glass Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + idx * 0.05, duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelectView(card.view)}
                className={`water-droplet-glass group flex min-h-[170px] cursor-pointer flex-col justify-between rounded-2xl p-5 text-left hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2A2] sm:min-h-[195px] sm:p-6 ${
                  card.highlighted
                    ? 'ring-2 ring-[#E6D2A2]/85 ring-offset-0'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6D2A2]/45 bg-[#050A14]/70 text-[#E6D2A2]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono-num text-xs font-medium tracking-wide text-[#E6D2A2]">
                        {card.metric}
                        {card.highlighted && (
                          <span className="ml-2 text-[#F7E8C4]">
                            · {HUB_BADGE_LABELS[card.id === 'job' ? 'job' : 'unterkunft'][language]}
                          </span>
                        )}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#E6D2A2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="font-display mt-4 text-xl font-bold tracking-[0.1em] text-[#F7E8C4] sm:text-2xl">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E8ECF2] sm:text-sm">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex justify-end border-t border-[#E6D2A2]/25 pt-3">
                  <span className="font-display text-xs font-bold tracking-[0.16em] uppercase text-[#E6D2A2] group-hover:text-[#F7E8C4]">
                    {t.openSection}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

import { motion } from 'motion/react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { JOB_LISTINGS, REGIONS } from '../data/portalData';
import { UI_COPY } from '../data/translations';
import type { Language, RegionId } from '../types';
import { BackBar } from './BackBar';

interface RegionalCardsViewProps {
  language: Language;
  onSelectRegion: (regionId: RegionId) => void;
  onBack: () => void;
}

export function RegionalCardsView({
  language,
  onSelectRegion,
  onBack,
}: RegionalCardsViewProps) {
  const t = UI_COPY[language].regions;
  const contextLabel =
    language === 'DE' ? 'MITROX · JOB' : language === 'EN' ? 'MITROX · JOBS' : 'MITROX · POSAO';

  return (
    <div className="relative z-10 min-h-[calc(100vh-61px)] pb-16">
      <BackBar language={language} onBack={onBack} contextLabel={contextLabel} />

      <section className="mx-auto max-w-[1360px] px-4 pt-8 md:px-8 md:pt-10">
        <div className="water-droplet-glass max-w-3xl rounded-3xl p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E6D2A2]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{t.kicker}</span>
          </div>
          <h1
            className="font-display mt-2 text-3xl font-bold tracking-wide text-[#F7E8C4] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t.headline}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
            {t.subcopy}
          </p>
        </div>

        {/* 4 Large Frosted Water-Droplet Glass Regional Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REGIONS.map((region, idx) => {
            const count = JOB_LISTINGS.filter((j) => j.region === region.id).length;

            return (
              <motion.button
                key={region.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelectRegion(region.id)}
                className="water-droplet-glass group flex min-h-[240px] cursor-pointer flex-col justify-between rounded-3xl p-6 text-left hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2A2] sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono-num text-xs font-semibold tracking-widest text-[#E6D2A2]">
                      {count} {t.openRoles}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#E6D2A2] transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="font-display mt-3 text-2xl font-bold tracking-[0.08em] text-[#F7E8C4] sm:text-3xl">
                    {region.title[language]}
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#EEF0F4] sm:text-base">
                    {region.subtitle[language]}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#E5E7EB]/85 sm:text-sm">
                    {region.accentNote[language]}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6D2A2]/25 pt-4">
                  <div className="flex items-center gap-2 text-xs text-[#E5E7EB]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E6D2A2]" aria-hidden="true" />
                    <span className="max-w-[240px] truncate sm:max-w-[320px]">
                      {region.cities.slice(0, 6).join(' · ')}
                    </span>
                  </div>

                  <span className="font-mono-num text-sm font-semibold text-[#F7E8C4]">
                    {region.highlightMetric}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-end">
                  <span className="font-display text-xs font-bold tracking-[0.14em] uppercase text-[#E6D2A2] group-hover:text-[#F7E8C4]">
                    {t.exploreCta}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

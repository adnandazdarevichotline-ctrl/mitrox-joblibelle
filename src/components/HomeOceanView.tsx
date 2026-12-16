import { motion } from 'motion/react';
import { ArrowUpRight, Briefcase, Building2 } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { HubFocus, Language } from '../types';

interface HomeOceanViewProps {
  language: Language;
  onEnterHub: (focus: HubFocus) => void;
}

export function HomeOceanView({ language, onEnterHub }: HomeOceanViewProps) {
  const t = UI_COPY[language].home;

  return (
    <section
      aria-label="MITROX JobLibelle Home"
      className="relative flex flex-1 flex-col justify-end overflow-hidden px-4 pb-6 pt-24 sm:px-12 sm:pb-10 lg:px-16 lg:pb-14"
    >
      {/* Left & Right crystal-clear glassmorphism window panels framing the ship in the center */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3.5 md:flex-row md:items-end md:justify-between md:gap-8">
        {/* Left Window: JOB / POSAO / JOBS */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => onEnterHub('job')}
          className="crystal-glass group flex w-full cursor-pointer flex-col justify-between rounded-3xl p-5 text-left hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2A2] sm:p-7 md:min-h-[210px] md:w-[310px] lg:min-h-[235px] lg:w-[390px] lg:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E6D2A2]/50 bg-[#050A14]/55 text-[#E6D2A2]">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <ArrowUpRight
              className="h-6 w-6 shrink-0 text-[#E6D2A2] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </div>

          <div className="mt-5 sm:mt-8">
            <h1 className="font-display text-2xl font-bold tracking-[0.14em] text-[#F7E8C4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-3xl lg:text-4xl">
              {t.leftTitle}
            </h1>
            <p className="mt-2 text-xs font-medium leading-relaxed text-[#F1F3F6] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] sm:text-sm">
              {t.leftSubtitle}
            </p>
            <p className="font-display mt-3 text-[11px] font-bold tracking-[0.18em] uppercase text-[#E6D2A2] sm:mt-4">
              {t.enterCta}
            </p>
          </div>
        </motion.button>

        {/* Right Window: UNTERKUNFT / SMJEŠTAJ / ACCOMMODATION */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => onEnterHub('unterkunft')}
          className="crystal-glass group flex w-full cursor-pointer flex-col justify-between rounded-3xl p-5 text-left hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6D2A2] sm:p-7 md:min-h-[210px] md:w-[310px] lg:min-h-[235px] lg:w-[390px] lg:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E6D2A2]/50 bg-[#050A14]/55 text-[#E6D2A2]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <ArrowUpRight
              className="h-6 w-6 shrink-0 text-[#E6D2A2] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </div>

          <div className="mt-5 sm:mt-8">
            <h2 className="font-display text-xl font-bold tracking-[0.06em] text-[#F7E8C4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-2xl lg:text-[1.9rem] lg:tracking-[0.08em]">
              {t.rightTitle}
            </h2>
            <p className="mt-2 text-xs font-medium leading-relaxed text-[#F1F3F6] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] sm:text-sm">
              {t.rightSubtitle}
            </p>
            <p className="font-display mt-3 text-[11px] font-bold tracking-[0.18em] uppercase text-[#E6D2A2] sm:mt-4">
              {t.enterCta}
            </p>
          </div>
        </motion.button>
      </div>
    </section>
  );
}

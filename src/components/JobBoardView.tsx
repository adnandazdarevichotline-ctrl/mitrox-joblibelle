import { useMemo, useState } from 'react';
import { Building2, CheckCircle2, MapPin, Search } from 'lucide-react';
import { JOB_LISTINGS, REGIONS } from '../data/portalData';
import { UI_COPY } from '../data/translations';
import type { JobListing, JobSector, Language, RegionId } from '../types';
import { BackBar } from './BackBar';

interface JobBoardViewProps {
  language: Language;
  regionId: RegionId;
  onSelectRegion: (regionId: RegionId) => void;
  onBack: () => void;
  appliedJobIds: string[];
  onOpenApply: (job: JobListing) => void;
}

const PAGE_SIZE = 24;
const LANGUAGE_LEVELS: JobListing['germanLevel'][] = ['A2', 'B1', 'B2', 'C1', 'EN'];
type SortOption = 'newest' | 'salary_desc' | 'salary_asc';

export function JobBoardView({
  language,
  regionId,
  onSelectRegion,
  onBack,
  appliedJobIds,
  onOpenApply,
}: JobBoardViewProps) {
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState<string>('ALL');
  const [sectorFilter, setSectorFilter] = useState<string>('ALL');
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [housingOnly, setHousingOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [page, setPage] = useState(1);

  const t = UI_COPY[language].jobs;
  const activeRegion = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];

  const handleRegionTabClick = (nextId: RegionId) => {
    setCityFilter('ALL');
    setSectorFilter('ALL');
    setLevelFilter('ALL');
    setSearch('');
    setHousingOnly(false);
    setPage(1);
    onSelectRegion(nextId);
  };

  const regionJobs = useMemo(
    () => JOB_LISTINGS.filter((j) => j.region === regionId),
    [regionId]
  );

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matched = regionJobs.filter((job) => {
      if (cityFilter !== 'ALL' && job.city !== cityFilter) return false;
      if (sectorFilter !== 'ALL' && job.sector !== sectorFilter) return false;
      if (levelFilter !== 'ALL' && job.germanLevel !== levelFilter) return false;
      if (housingOnly && !job.accommodationIncluded) return false;
      if (!q) return true;
      return (
        job.title[language].toLowerCase().includes(q) ||
        job.city.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q)
      );
    });

    const sorted = [...matched];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    } else if (sortBy === 'salary_desc') {
      sorted.sort((a, b) => b.salaryMonthlyEur - a.salaryMonthlyEur);
    } else {
      sorted.sort((a, b) => a.salaryMonthlyEur - b.salaryMonthlyEur);
    }
    return sorted;
  }, [regionJobs, cityFilter, sectorFilter, levelFilter, housingOnly, search, language, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const visibleJobs = filteredJobs.slice(startIdx, startIdx + PAGE_SIZE);

  const availableSectors = useMemo(
    () => Array.from(new Set(regionJobs.map((j) => j.sector))) as JobSector[],
    [regionJobs]
  );

  const resetAllFilters = () => {
    setSearch('');
    setCityFilter('ALL');
    setSectorFilter('ALL');
    setLevelFilter('ALL');
    setHousingOnly(false);
    setSortBy('newest');
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backPrefix = language === 'DE' ? 'JOB' : language === 'EN' ? 'JOBS' : 'POSAO';

  return (
    <div className="relative z-10 min-h-[calc(100vh-61px)] pb-16">
      <BackBar
        language={language}
        onBack={onBack}
        contextLabel={`${backPrefix} · ${activeRegion.title[language]}`}
      />

      <section className="mx-auto max-w-[1360px] px-4 pt-6 md:px-8 md:pt-8">
        <div className="water-droplet-glass flex flex-col justify-between gap-4 rounded-3xl p-5 sm:p-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-wide text-[#F7E8C4] sm:text-4xl">
              {activeRegion.title[language]}
            </h1>
            <p className="mt-1.5 text-sm text-[#E5E7EB] sm:text-base">
              {activeRegion.subtitle[language]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E6D2A2]/40 bg-[#050A14]/78 p-1">
            {REGIONS.map((reg) => {
              const isSelected = reg.id === regionId;
              const regCount = JOB_LISTINGS.filter((j) => j.region === reg.id).length;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => handleRegionTabClick(reg.id)}
                  className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#C5A869] text-[#0E121A]'
                      : 'text-[#E5E7EB]/85 hover:text-[#F7E8C4]'
                  }`}
                >
                  {reg.title[language]} ({regCount})
                </button>
              );
            })}
          </div>
        </div>

        {/* Rich Filter Bar */}
        <div className="water-droplet-glass mt-5 grid grid-cols-1 gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative sm:col-span-2 lg:col-span-4">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E6D2A2]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-[#E6D2A2]/35 bg-[#050A14]/82 py-2.5 pl-10 pr-4 text-sm text-[#EEF0F4] placeholder:text-[#E5E7EB]/55 focus:border-[#F7E8C4] focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <select
              aria-label={t.allCities}
              value={cityFilter}
              onChange={(e) => {
                setCityFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-[#E6D2A2]/35 bg-[#050A14]/82 px-3 py-2.5 text-sm text-[#EEF0F4] focus:border-[#F7E8C4] focus:outline-none"
            >
              <option value="ALL" className="bg-[#050A14] text-[#EEF0F4]">
                {t.allCities}
              </option>
              {activeRegion.cities.map((city) => (
                <option key={city} value={city} className="bg-[#050A14] text-[#EEF0F4]">
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              aria-label={t.allSectors}
              value={sectorFilter}
              onChange={(e) => {
                setSectorFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-[#E6D2A2]/35 bg-[#050A14]/82 px-3 py-2.5 text-sm text-[#EEF0F4] focus:border-[#F7E8C4] focus:outline-none"
            >
              <option value="ALL" className="bg-[#050A14] text-[#EEF0F4]">
                {t.allSectors}
              </option>
              {availableSectors.map((sector) => (
                <option key={sector} value={sector} className="bg-[#050A14] text-[#EEF0F4]">
                  {t.sectors[sector]}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <select
              aria-label={t.allLevels}
              value={levelFilter}
              onChange={(e) => {
                setLevelFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-[#E6D2A2]/35 bg-[#050A14]/82 px-3 py-2.5 text-sm text-[#EEF0F4] focus:border-[#F7E8C4] focus:outline-none"
            >
              <option value="ALL" className="bg-[#050A14] text-[#EEF0F4]">
                {t.allLevels}
              </option>
              {LANGUAGE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl} className="bg-[#050A14] text-[#EEF0F4]">
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <button
              type="button"
              onClick={() => {
                setHousingOnly((prev) => !prev);
                setPage(1);
              }}
              aria-pressed={housingOnly}
              className={`flex h-full min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                housingOnly
                  ? 'border-[#F7E8C4] bg-[#C5A869]/30 text-[#F7E8C4]'
                  : 'border-[#E6D2A2]/35 bg-[#050A14]/78 text-[#EEF0F4] hover:border-[#F7E8C4]'
              }`}
            >
              <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.housingFilter}</span>
            </button>
          </div>
        </div>

        {/* City Quick Filters + Count & Sort */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCityFilter('ALL');
                setPage(1);
              }}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap backdrop-blur-md transition-colors ${
                cityFilter === 'ALL'
                  ? 'border border-[#F7E8C4] bg-[#C5A869]/32 text-[#F7E8C4]'
                  : 'border border-[#E6D2A2]/32 bg-[#050A14]/75 text-[#EEF0F4] hover:text-[#F7E8C4]'
              }`}
            >
              {t.allCities}
            </button>
            {activeRegion.cities.slice(0, 8).map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setCityFilter(city);
                  setPage(1);
                }}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap backdrop-blur-md transition-colors ${
                  cityFilter === city
                    ? 'border border-[#F7E8C4] bg-[#C5A869]/32 text-[#F7E8C4]'
                    : 'border border-[#E6D2A2]/32 bg-[#050A14]/75 text-[#EEF0F4] hover:text-[#F7E8C4]'
                }`}
              >
                {city}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Sort jobs"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setPage(1);
              }}
              className="rounded-lg border border-[#E6D2A2]/40 bg-[#050A14]/82 px-3 py-1.5 text-xs font-medium text-[#F7E8C4] backdrop-blur-md focus:border-[#F7E8C4] focus:outline-none"
            >
              <option value="newest" className="bg-[#050A14] text-[#EEF0F4]">
                {t.sortNewest}
              </option>
              <option value="salary_desc" className="bg-[#050A14] text-[#EEF0F4]">
                {t.sortSalaryDesc}
              </option>
              <option value="salary_asc" className="bg-[#050A14] text-[#EEF0F4]">
                {t.sortSalaryAsc}
              </option>
            </select>

            <p className="rounded-lg bg-[#050A14]/75 px-3 py-1.5 font-mono-num text-xs font-semibold text-[#F7E8C4] backdrop-blur-md">
              {filteredJobs.length} {t.resultsCount}
            </p>
          </div>
        </div>

        {/* Job Cards */}
        {visibleJobs.length === 0 ? (
          <div className="water-droplet-glass mt-8 rounded-2xl p-10 text-center">
            <p className="text-sm text-[#EEF0F4] sm:text-base">{t.emptyState}</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 cursor-pointer rounded-lg border border-[#E6D2A2]/60 px-4 py-2 text-xs font-semibold text-[#F7E8C4] hover:bg-[#C5A869]/22"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {visibleJobs.map((job) => {
                const isApplied = appliedJobIds.includes(job.id);
                return (
                  <article
                    key={job.id}
                    className="water-droplet-glass flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#EEF0F4]">
                        <span className="flex flex-wrap items-center gap-1.5 font-medium text-[#E6D2A2]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E6D2A2]" aria-hidden="true" />
                          <span>{job.city}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t.sectors[job.sector]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{job.germanLevel}</span>
                        </span>
                        <span className="font-mono-num text-[#E5E7EB]/80">
                          {job.postedAt[language]}
                        </span>
                      </div>

                      <h2 className="font-display mt-3 text-lg font-bold leading-snug text-[#F7E8C4] sm:text-xl">
                        {job.title[language]}
                      </h2>

                      <p className="mt-1 text-sm font-medium text-[#C5A869]">
                        {job.company} · {job.contractType[language]}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-[#EEF0F4] sm:text-sm">
                        {job.highlights[language].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E6D2A2]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6D2A2]/25 pt-4">
                      <div>
                        <p className="font-mono-num text-base font-bold text-[#F7E8C4] sm:text-lg">
                          {job.salary}
                        </p>
                        <p className="mt-0.5 text-xs text-[#E5E7EB]/80">
                          {job.accommodationIncluded
                            ? t.accommodationIncluded
                            : t.accommodationOptional}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenApply(job)}
                        disabled={isApplied}
                        className={`min-h-[42px] rounded-xl px-5 py-2.5 font-display text-xs font-bold tracking-[0.1em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6D2A2] ${
                          isApplied
                            ? 'inline-flex cursor-default items-center gap-1.5 border border-[#E6D2A2]/50 bg-[#C5A869]/22 text-[#F7E8C4]'
                            : 'btn-antique-gold cursor-pointer'
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-[#E6D2A2]" aria-hidden="true" />
                            <span>{t.appliedLabel}</span>
                          </>
                        ) : (
                          t.applyOneClick
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination Bar */}
            {totalPages > 1 && (
              <div className="water-droplet-glass mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-3.5">
                <p className="font-mono-num text-xs text-[#E5E7EB]">
                  {t.showingRange} {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filteredJobs.length)} /{' '}
                  {filteredJobs.length}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => goToPage(safePage - 1)}
                    className="min-h-[38px] cursor-pointer rounded-xl border border-[#E6D2A2]/45 bg-[#050A14]/75 px-3.5 py-1.5 font-display text-xs font-bold text-[#F7E8C4] whitespace-nowrap transition-colors hover:border-[#F7E8C4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t.prevPage}
                  </button>
                  <span className="font-mono-num px-2 text-xs font-semibold text-[#E6D2A2]">
                    {t.pageLabel} {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => goToPage(safePage + 1)}
                    className="min-h-[38px] cursor-pointer rounded-xl border border-[#E6D2A2]/45 bg-[#050A14]/75 px-3.5 py-1.5 font-display text-xs font-bold text-[#F7E8C4] whitespace-nowrap transition-colors hover:border-[#F7E8C4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t.nextPage}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { Building2, CheckCircle2, FileCheck2, GraduationCap, MapPin } from 'lucide-react';
import { ACCOMMODATION_LISTINGS, AUSBILDUNG_PROGRAMS, REGIONS } from '../data/portalData';
import { UI_COPY } from '../data/translations';
import type { ApplicantProfile, Language, RegionId } from '../types';
import { BackBar } from './BackBar';

interface ModuleBannerProps {
  kicker: string;
  headline: string;
  subcopy: string;
  caption: string;
}

function WaterGlassBanner({ kicker, headline, subcopy, caption }: ModuleBannerProps) {
  return (
    <div className="water-droplet-glass rounded-2xl p-6 sm:p-8">
      <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#C5A869]">
        {kicker}
      </p>
      <h1
        className="font-display mt-2 text-2xl font-bold leading-tight text-[#D6C296] sm:text-4xl"
        style={{ textWrap: 'balance' }}
      >
        {headline}
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
        {subcopy}
      </p>
      <p className="mt-5 border-t border-[#C5A869]/25 pt-4 text-xs font-medium text-[#C5A869]">
        {caption}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. HOUSING / UNTERKUNFT VIEW                                               */
/* -------------------------------------------------------------------------- */
interface UnterkunftViewProps {
  language: Language;
  onBack: () => void;
  requestedIds: string[];
  onRequestHousing: (id: string) => void;
}

export function UnterkunftView({
  language,
  onBack,
  requestedIds,
  onRequestHousing,
}: UnterkunftViewProps) {
  const [regionFilter, setRegionFilter] = useState<'ALL' | RegionId>('ALL');
  const t = UI_COPY[language].unterkunft;

  const filtered =
    regionFilter === 'ALL'
      ? ACCOMMODATION_LISTINGS
      : ACCOMMODATION_LISTINGS.filter((item) => item.region === regionFilter);

  return (
    <div className="relative z-10 min-h-[calc(100vh-61px)] pb-16">
      <BackBar
        language={language}
        onBack={onBack}
        contextLabel={
          language === 'DE'
            ? 'MITROX · UNTERKUNFT'
            : language === 'EN'
              ? 'MITROX · ACCOMMODATION'
              : 'MITROX · SMJEŠTAJ'
        }
      />

      <section className="mx-auto max-w-[1360px] px-4 pt-6 md:px-8 md:pt-8">
        <WaterGlassBanner
          kicker={t.kicker}
          headline={t.headline}
          subcopy={t.subcopy}
          caption={t.caption}
        />

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRegionFilter('ALL')}
            className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap backdrop-blur-md transition-colors ${
              regionFilter === 'ALL'
                ? 'bg-[#C5A869] text-[#11151E]'
                : 'border border-[#C5A869]/35 bg-[#0A101C]/60 text-[#E5E7EB] hover:text-[#D6C296]'
            }`}
          >
            {t.allRegions}
          </button>
          {REGIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegionFilter(r.id)}
              className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap backdrop-blur-md transition-colors ${
                regionFilter === r.id
                  ? 'bg-[#C5A869] text-[#11151E]'
                  : 'border border-[#C5A869]/35 bg-[#0A101C]/60 text-[#E5E7EB] hover:text-[#D6C296]'
              }`}
            >
              {r.title[language]}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const requested = requestedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="water-droplet-glass flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#D6C296]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-[#C5A869]" aria-hidden="true" />
                      <span>{item.city}</span>
                    </span>
                    <span className="font-mono-num text-[#E5E7EB]/75">
                      {item.availableFrom[language]}
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-lg font-bold text-[#D6C296]">
                    {item.title[language]}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#C5A869]">
                    {item.type[language]} · {item.distanceToWork[language]}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#E5E7EB]">
                    {item.features[language].map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A869]" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#C5A869]/25 pt-4">
                  <span className="font-mono-num text-base font-bold text-[#D6C296]">
                    {item.monthlyPrice}
                  </span>

                  <button
                    type="button"
                    disabled={requested}
                    onClick={() => onRequestHousing(item.id)}
                    className={`min-h-[40px] rounded-xl px-4 py-2 font-display text-xs font-bold tracking-wider whitespace-nowrap ${
                      requested
                        ? 'inline-flex items-center gap-1.5 border border-[#C5A869]/45 bg-[#C5A869]/20 text-[#D6C296]'
                        : 'btn-antique-gold cursor-pointer'
                    }`}
                  >
                    {requested ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#C5A869]" aria-hidden="true" />
                        <span>{t.requestedLabel}</span>
                      </>
                    ) : (
                      t.requestBtn
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. APPRENTICESHIP / AUSBILDUNG VIEW                                        */
/* -------------------------------------------------------------------------- */
interface AusbildungViewProps {
  language: Language;
  onBack: () => void;
  appliedAusbildungIds: string[];
  onApplyAusbildung: (id: string) => void;
}

export function AusbildungView({
  language,
  onBack,
  appliedAusbildungIds,
  onApplyAusbildung,
}: AusbildungViewProps) {
  const t = UI_COPY[language].ausbildung;

  return (
    <div className="relative z-10 min-h-[calc(100vh-61px)] pb-16">
      <BackBar
        language={language}
        onBack={onBack}
        contextLabel={
          language === 'DE'
            ? 'MITROX · AUSBILDUNG'
            : language === 'EN'
              ? 'MITROX · APPRENTICESHIP'
              : 'MITROX · OBUKA'
        }
      />

      <section className="mx-auto max-w-[1360px] px-4 pt-6 md:px-8 md:pt-8">
        <WaterGlassBanner
          kicker={t.kicker}
          headline={t.headline}
          subcopy={t.subcopy}
          caption={t.caption}
        />

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {AUSBILDUNG_PROGRAMS.map((prog) => {
            const isApplied = appliedAusbildungIds.includes(prog.id);
            return (
              <article
                key={prog.id}
                className="water-droplet-glass flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D6C296]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <GraduationCap className="h-4 w-4 text-[#C5A869]" aria-hidden="true" />
                      <span>
                        {prog.country} · {prog.city} · {prog.languageRequired}
                      </span>
                    </span>
                    <span className="font-mono-num text-[#E5E7EB]/75">
                      {prog.startDate[language]}
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-xl font-bold text-[#D6C296]">
                    {prog.title[language]}
                  </h2>

                  <div className="mt-4 grid grid-cols-2 gap-4 rounded-xl border border-[#C5A869]/25 bg-[#0A101C]/65 p-3.5">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#E5E7EB]/75">
                        {t.allowanceLabel}
                      </p>
                      <p className="font-mono-num mt-0.5 text-sm font-bold text-[#D6C296]">
                        {prog.monthlyAllowance}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#E5E7EB]/75">
                        {t.durationLabel}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#E5E7EB]">
                        {prog.duration[language]}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#E5E7EB] sm:text-sm">
                    {prog.benefits[language].map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C5A869]" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex justify-end border-t border-[#C5A869]/25 pt-4">
                  <button
                    type="button"
                    disabled={isApplied}
                    onClick={() => onApplyAusbildung(prog.id)}
                    className={`min-h-[42px] rounded-xl px-5 py-2.5 font-display text-xs font-bold tracking-wider whitespace-nowrap ${
                      isApplied
                        ? 'inline-flex items-center gap-1.5 border border-[#C5A869]/45 bg-[#C5A869]/20 text-[#D6C296]'
                        : 'btn-antique-gold cursor-pointer'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#C5A869]" aria-hidden="true" />
                        <span>{t.appliedLabel}</span>
                      </>
                    ) : (
                      t.applyBtn
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. APPLICATION / BEWERBUNG VIEW                                            */
/* -------------------------------------------------------------------------- */
interface BewerbungViewProps {
  language: Language;
  onBack: () => void;
  profile: ApplicantProfile;
  onSaveProfile: (profile: ApplicantProfile) => void;
}

export function BewerbungView({
  language,
  onBack,
  profile,
  onSaveProfile,
}: BewerbungViewProps) {
  const [form, setForm] = useState<ApplicantProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<number[]>([0]);

  const t = UI_COPY[language].bewerbung;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="relative z-10 min-h-[calc(100vh-61px)] pb-16">
      <BackBar
        language={language}
        onBack={onBack}
        contextLabel={
          language === 'DE'
            ? 'MITROX · BEWERBUNG'
            : language === 'EN'
              ? 'MITROX · APPLICATION'
              : 'MITROX · PRIJAVA'
        }
      />

      <section className="mx-auto max-w-[1360px] px-4 pt-6 md:px-8 md:pt-8">
        <WaterGlassBanner
          kicker={t.kicker}
          headline={t.headline}
          subcopy={t.subcopy}
          caption={t.caption}
        />

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="water-droplet-glass rounded-2xl p-6 lg:col-span-7 sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-[#D6C296]">
              {t.profileTitle}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.fullName}
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.email}
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.phone}
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.targetRole}
                </label>
                <input
                  type="text"
                  value={form.targetRole}
                  onChange={(e) => setForm({ ...form, targetRole: e.target.value })}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.germanLevel}
                </label>
                <select
                  value={form.germanLevel}
                  onChange={(e) => setForm({ ...form, germanLevel: e.target.value })}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                >
                  <option value="A2" className="bg-[#0A101C] text-[#E5E7EB]">A2</option>
                  <option value="B1" className="bg-[#0A101C] text-[#E5E7EB]">B1</option>
                  <option value="B2" className="bg-[#0A101C] text-[#E5E7EB]">B2</option>
                  <option value="C1" className="bg-[#0A101C] text-[#E5E7EB]">C1 / Native</option>
                  <option value="EN" className="bg-[#0A101C] text-[#E5E7EB]">English Only</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.experienceYears}
                </label>
                <input
                  type="text"
                  value={form.experienceYears}
                  onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                {t.notes}
              </label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
              />
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-3 text-xs text-[#E5E7EB]">
              <input
                type="checkbox"
                checked={form.needsHousing}
                onChange={(e) => setForm({ ...form, needsHousing: e.target.checked })}
                className="h-4 w-4 accent-[#C5A869]"
              />
              <span>{t.needsHousing}</span>
            </label>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="submit"
                className="btn-antique-gold cursor-pointer rounded-xl px-6 py-3 font-display text-xs font-bold tracking-[0.14em]"
              >
                {t.saveProfile}
              </button>
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6C296]">
                  <CheckCircle2 className="h-4 w-4 text-[#C5A869]" aria-hidden="true" />
                  <span>{t.profileSaved}</span>
                </span>
              )}
            </div>
          </form>

          <div className="water-droplet-glass rounded-2xl p-6 lg:col-span-5 sm:p-8">
            <div className="flex items-center gap-2 text-[#C5A869]">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#D6C296]">
                {t.checklistTitle}
              </h2>
            </div>

            <div className="mt-5 space-y-3">
              {t.checklistItems.map((item, idx) => {
                const checked = checkedDocs.includes(idx);
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => toggleDoc(idx)}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                      checked
                        ? 'border-[#D6C296]/65 bg-[#C5A869]/18'
                        : 'border-[#C5A869]/25 bg-[#0A101C]/60 hover:border-[#C5A869]/45'
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        checked ? 'text-[#C5A869]' : 'text-[#E5E7EB]/35'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#D6C296]">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#E5E7EB]/85">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}



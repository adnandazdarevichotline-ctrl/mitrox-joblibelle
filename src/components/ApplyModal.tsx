import { useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { ApplicantProfile, JobListing, Language } from '../types';

interface ApplyModalProps {
  language: Language;
  job: JobListing | null;
  profile: ApplicantProfile;
  onClose: () => void;
  onSubmitApplication: (jobId: string, updatedProfile: ApplicantProfile) => void;
}

export function ApplyModal({
  language,
  job,
  profile,
  onClose,
  onSubmitApplication,
}: ApplyModalProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [germanLevel, setGermanLevel] = useState(profile.germanLevel || 'B1');
  const [needsHousing, setNeedsHousing] = useState(profile.needsHousing);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!job) return null;
  const t = UI_COPY[language].applyModal;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.validationError);
      return;
    }
    setError('');
    onSubmitApplication(job.id, {
      ...profile,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      germanLevel,
      needsHousing,
      targetRole: job.title[language],
    });
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060910]/68 p-4 backdrop-blur-sm"
    >
      <div className="water-droplet-glass relative w-full max-w-lg rounded-2xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeBtn}
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#C5A869]/35 text-[#E5E7EB] transition-colors hover:border-[#D6C296] hover:text-[#D6C296]"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#C5A869]" aria-hidden="true" />
            <h2 id="apply-modal-title" className="font-display mt-4 text-2xl font-bold text-[#D6C296]">
              {t.successTitle}
            </h2>
            <p className="mt-2 text-sm font-medium text-[#C5A869]">
              {job.title[language]} · {job.city}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#E5E7EB]">{t.successCopy}</p>
            <button
              type="button"
              onClick={onClose}
              className="btn-antique-gold mt-6 cursor-pointer rounded-xl px-6 py-3 font-display text-xs font-bold tracking-[0.12em]"
            >
              {t.closeBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A869]">
              {job.city} · {job.salary}
            </p>
            <h2 id="apply-modal-title" className="font-display mt-1 text-xl font-bold text-[#D6C296] sm:text-2xl">
              {t.title}
            </h2>
            <p className="mt-1 text-xs text-[#E5E7EB] sm:text-sm">{job.title[language]}</p>
            <p className="mt-1 text-xs text-[#E5E7EB]/75">{t.subtitle}</p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#D6C296]">
                  {t.levelLabel}
                </label>
                <select
                  value={germanLevel}
                  onChange={(e) => setGermanLevel(e.target.value)}
                  className="w-full rounded-xl border border-[#C5A869]/35 bg-[#0A101C]/75 px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D6C296] focus:outline-none"
                >
                  <option value="A2" className="bg-[#0A101C] text-[#E5E7EB]">A2</option>
                  <option value="B1" className="bg-[#0A101C] text-[#E5E7EB]">B1</option>
                  <option value="B2" className="bg-[#0A101C] text-[#E5E7EB]">B2</option>
                  <option value="C1" className="bg-[#0A101C] text-[#E5E7EB]">C1 / Native</option>
                  <option value="EN" className="bg-[#0A101C] text-[#E5E7EB]">English Only (Dubai / Tech)</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#C5A869]/25 bg-[#0A101C]/65 p-3 text-xs text-[#E5E7EB]">
                <input
                  type="checkbox"
                  checked={needsHousing}
                  onChange={(e) => setNeedsHousing(e.target.checked)}
                  className="h-4 w-4 accent-[#C5A869]"
                />
                <span>{t.housingLabel}</span>
              </label>
            </div>

            {error && (
              <p className="mt-3 text-xs font-medium text-red-300" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-antique-gold mt-6 w-full cursor-pointer rounded-xl px-6 py-3.5 font-display text-xs font-bold tracking-[0.14em]"
            >
              {t.submitBtn}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

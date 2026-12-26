import { Phone, MapPin, ShieldCheck, Clock } from 'lucide-react';
import { MYSURU_TALUKS } from '../data/mysuruData';
import { TRANSLATIONS } from '../i18n/translations';
import { useBloodStore } from '../store/useBloodStore';
import { evaluate90DayGap, maskPhoneNumber } from '../utils/bloodRules';
import type { Donor } from '../types/blood';
import { TiltCard } from './TiltCard';

export function DonorCard({ donor }: { donor: Donor }) {
  const language = useBloodStore((s) => s.language);
  const unlockedDonorIds = useBloodStore((s) => s.unlockedDonorIds);
  const requestDonorAcceptance = useBloodStore((s) => s.requestDonorAcceptance);
  const t = TRANSLATIONS[language];

  const gap = evaluate90DayGap(donor.lastDonationDate);
  const isReady = donor.available && gap.eligible;
  const isUnlocked = unlockedDonorIds.includes(donor.id);
  const talukMeta = MYSURU_TALUKS.find((tl) => tl.id === donor.taluk);

  return (
    <TiltCard maxTilt={3.5} className="h-full">
      <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex items-center justify-between text-xs">
            <span
              className={`font-medium ${
                donor.verified
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {donor.verified ? t.common.verified : t.common.pendingVerification}
            </span>
            <span className="font-mono-num text-slate-400 dark:text-slate-500">
              {donor.donationsCount} {language === 'en' ? 'donations' : 'ದಾನಗಳು'}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-rose-50 font-display text-xl font-extrabold text-[#e11d48] dark:bg-rose-950/50">
              {donor.bloodGroup}
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {donor.name}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Age <span className="font-mono-num">{donor.age}</span> ·{' '}
                {language === 'en' ? talukMeta?.nameEn : talukMeta?.nameKn}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="truncate">
                  {donor.locality} · <span className="font-mono-num">{donor.pincode}</span>
                </span>
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-slate-950/60">
            {isReady ? (
              <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400">
                <span className="font-semibold">{t.common.available}</span>
                <span className="font-mono-num text-slate-500 dark:text-slate-400">
                  {gap.daysSince !== null ? `${gap.daysSince}d since last` : 'First-time ready'}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between text-amber-700 dark:text-amber-400">
                <span className="flex items-center gap-1 font-semibold">
                  <Clock className="h-3.5 w-3.5" />
                  {t.common.cooldown90}
                </span>
                <span className="font-mono-num">
                  {gap.daysRemaining > 0 ? `${gap.daysRemaining}d left` : 'Paused'}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#e11d48]" />
              <span className="font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isUnlocked ? donor.phone : maskPhoneNumber(donor.phone)}
              </span>
            </div>

            {isUnlocked ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Accepted</span>
              </span>
            ) : (
              <button
                type="button"
                disabled={!isReady}
                onClick={() => requestDonorAcceptance(donor.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isReady
                    ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#e11d48] dark:hover:bg-rose-700 cursor-pointer'
                    : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                {isReady
                  ? language === 'en'
                    ? 'Request & Reveal'
                    : 'ಸಂಪರ್ಕ ವಿನಂತಿಸಿ'
                  : 'In Cooldown'}
              </button>
            )}
          </div>
          {!isUnlocked && (
            <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500">
              {t.common.maskedPhoneNote}
            </p>
          )}
        </div>
      </article>
    </TiltCard>
  );
}

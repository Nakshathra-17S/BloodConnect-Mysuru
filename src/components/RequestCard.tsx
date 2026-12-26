import { useEffect, useState } from 'react';
import { Phone, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { MYSURU_TALUKS } from '../data/mysuruData';
import { TRANSLATIONS } from '../i18n/translations';
import { useBloodStore } from '../store/useBloodStore';
import { formatCountdown, maskPhoneNumber, normalizeIndianPhone } from '../utils/bloodRules';
import type { BloodRequest } from '../types/blood';
import { TiltCard } from './TiltCard';

export function RequestCard({ request }: { request: BloodRequest }) {
  const language = useBloodStore((s) => s.language);
  const unlockedRequestIds = useBloodStore((s) => s.unlockedRequestIds);
  const acceptEmergencyRequest = useBloodStore((s) => s.acceptEmergencyRequest);
  const t = TRANSLATIONS[language];

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [acceptOpen, setAcceptOpen] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [formErr, setFormErr] = useState('');

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = formatCountdown(request.expiresAt, nowMs);
  const talukMeta = MYSURU_TALUKS.find((tl) => tl.id === request.taluk);
  const isUnmasked =
    unlockedRequestIds.includes(request.id) ||
    request.status === 'accepted' ||
    request.status === 'fulfilled';

  const urgencyLabel =
    request.urgency === 'critical'
      ? language === 'en'
        ? 'Critical'
        : 'ಅತ್ಯಂತ ತುರ್ತು'
      : request.urgency === 'urgent'
        ? language === 'en'
          ? 'Urgent'
          : 'ತುರ್ತು'
        : language === 'en'
          ? 'Scheduled'
          : 'ನಿಗದಿತ';

  const handleConfirmAccept = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr('');
    const normalized = normalizeIndianPhone(donorPhone);
    if (!donorName.trim()) {
      setFormErr('Enter your full name to confirm voluntary acceptance.');
      return;
    }
    if (!normalized) {
      setFormErr('Enter a valid 10-digit mobile number.');
      return;
    }
    acceptEmergencyRequest(request.id, donorName.trim(), normalized);
    setAcceptOpen(false);
  };

  return (
    <TiltCard maxTilt={3.5} className="h-full">
      <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          {/* Unboxed metadata header */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span
                className={`font-semibold ${
                  request.urgency === 'critical'
                    ? 'text-[#e11d48]'
                    : request.urgency === 'urgent'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {urgencyLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{request.id.toUpperCase()}</span>
            </div>

            <div
              className={`flex items-center gap-1.5 font-mono-num text-xs font-semibold ${
                countdown.expired
                  ? 'text-slate-400'
                  : countdown.underOneHour
                    ? 'text-[#e11d48]'
                    : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{countdown.expired ? 'Expired' : countdown.label}</span>
            </div>
          </div>

          {/* Primary Blood Group + Patient & Hospital */}
          <div className="mt-4 flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-rose-50 font-display text-xl font-extrabold text-[#e11d48] dark:bg-rose-950/50">
              {request.bloodGroup}
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {request.patientName}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                {request.hospital}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>
                  {language === 'en' ? talukMeta?.nameEn : talukMeta?.nameKn} · PIN{' '}
                  <span className="font-mono-num">{request.pincode}</span>
                </span>
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {request.notes}
          </p>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Units:{' '}
              <strong className="font-mono-num text-slate-900 dark:text-slate-100">
                {request.unitsFulfilled}/{request.unitsNeeded}
              </strong>{' '}
              matched
            </span>
            <span>Attendant: {request.contactName}</span>
          </div>

          {/* Masked vs Unmasked Phone */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#e11d48]" />
              <span className="font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isUnmasked ? request.phone : maskPhoneNumber(request.phone)}
              </span>
            </div>

            {isUnmasked ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>{t.common.contactRevealed}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setAcceptOpen((v) => !v)}
                className="rounded-xl bg-[#e11d48] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-700 cursor-pointer"
              >
                {t.common.acceptReveal}
              </button>
            )}
          </div>

          {!isUnmasked && !acceptOpen && (
            <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500">
              {t.common.maskedPhoneNote} · Voluntary donation, no payment.
            </p>
          )}

          {acceptOpen && !isUnmasked && (
            <form
              onSubmit={handleConfirmAccept}
              className="mt-3 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950/60"
            >
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Confirm your voluntary pledge to unmask attendant phone number:
              </p>
              {formErr && <p className="text-xs text-[#e11d48]">{formErr}</p>}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <input
                  type="tel"
                  value={donorPhone}
                  onChange={(e) => setDonorPhone(e.target.value)}
                  placeholder="10-digit mobile"
                  className="font-mono-num rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAcceptOpen(false)}
                  className="rounded-lg px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-[#e11d48] cursor-pointer"
                >
                  Confirm & Unmask
                </button>
              </div>
            </form>
          )}
        </div>
      </article>
    </TiltCard>
  );
}

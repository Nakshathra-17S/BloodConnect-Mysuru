import { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, ArrowRight, ArrowLeft } from 'lucide-react';
import { EligibilityQuiz } from '../components/EligibilityQuiz';
import { BLOOD_GROUPS, MYSURU_TALUKS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import {
  evaluate90DayGap,
  isValidMysuruPincode,
  normalizeIndianPhone,
} from '../utils/bloodRules';
import type { BloodGroup, TalukId } from '../types/blood';

export function BecomeDonorPage() {
  const registerDonor = useBloodStore((s) => s.registerDonor);
  const setPage = useBloodStore((s) => s.setPage);
  const language = useBloodStore((s) => s.language);

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1
  const [name, setName] = useState('');
  const [age, setAge] = useState('24');
  const [taluk, setTaluk] = useState<TalukId>('mysuru-urban');
  const [locality, setLocality] = useState('');
  const [pincode, setPincode] = useState('570023');

  // Step 2
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [firstTimeDonor, setFirstTimeDonor] = useState(false);
  const [lastDonationDate, setLastDonationDate] = useState('2026-07-01');

  // Step 3
  const [phone, setPhone] = useState('');
  const [available, setAvailable] = useState(true);
  const [voluntaryPledge, setVoluntaryPledge] = useState(false);

  const [error, setError] = useState('');
  const [registeredName, setRegisteredName] = useState<string | null>(null);

  const gapStatus = evaluate90DayGap(firstTimeDonor ? null : lastDonationDate);

  const goStep2 = () => {
    setError('');
    const parsedAge = Number(age);
    if (!name.trim() || !locality.trim()) {
      setError('Please enter your full name and locality in Mysuru.');
      return;
    }
    if (Number.isNaN(parsedAge) || parsedAge < 18 || parsedAge > 65) {
      setError('Donor age must be strictly between 18 and 65 years.');
      return;
    }
    if (!isValidMysuruPincode(pincode)) {
      setError('Only Mysuru District pincodes (570xxx–571xxx) are accepted.');
      return;
    }
    setStep(2);
  };

  const goStep3 = () => {
    setError('');
    if (!firstTimeDonor && !lastDonationDate) {
      setError('Select your last donation date or mark first-time donor.');
      return;
    }
    if (!gapStatus.eligible) {
      // Enforce 90-day rule on active availability automatically
      setAvailable(false);
    }
    setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const normalized = normalizeIndianPhone(phone);
    if (!normalized) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!voluntaryPledge) {
      setError('Please accept the voluntary donation (no payment) pledge.');
      return;
    }

    const created = registerDonor({
      name: name.trim(),
      age: Number(age),
      bloodGroup,
      taluk,
      locality: locality.trim(),
      pincode: pincode.trim(),
      phone: normalized,
      lastDonationDate: firstTimeDonor ? null : lastDonationDate,
      available: gapStatus.eligible ? available : false,
    });
    setRegisteredName(created.name);
  };

  return (
    <div className="space-y-12 pb-16">
      <div>
        <p className="text-xs font-semibold text-[#e11d48]">
          Ages 18–65 · Mysuru Pincodes 570xxx–571xxx · Mandatory 90-Day Gap
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {language === 'en' ? 'Become a Voluntary Donor' : 'ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತದಾನಿಯಾಗಿ ನೋಂದಾಯಿಸಿ'}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Join the Mysuru directory in 3 quick steps. Your phone number stays masked until you
          explicitly accept an emergency match.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Multi-step Form */}
        <div className="lg:col-span-7">
          {registeredName ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                Thank you, {registeredName}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                Your profile is added to the Mysuru directory and queued for admin verification.{' '}
                {!gapStatus.eligible &&
                  `Because of the 90-day safety rule, your availability will activate automatically after ${gapStatus.daysRemaining} days.`}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPage('find-donors')}
                  className="rounded-xl bg-[#e11d48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
                >
                  View in Donor Directory
                </button>
                <button
                  type="button"
                  onClick={() => setPage('admin')}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Review in Admin Dashboard
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
              {/* Step Indicator */}
              <div className="mb-6 grid grid-cols-3 gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                {[
                  { num: 1, label: '01. Mysuru Profile' },
                  { num: 2, label: '02. Blood & 90-Day Rule' },
                  { num: 3, label: '03. Contact & Pledge' },
                ].map((s) => (
                  <div
                    key={s.num}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                      step === s.num
                        ? 'bg-rose-50 text-[#e11d48] dark:bg-rose-950/50'
                        : step > s.num
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {s.label}
                  </div>
                ))}
              </div>

              {error && (
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Abhishek Gowda"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        Age (Strictly 18–65)
                      </label>
                      <input
                        type="number"
                        min={18}
                        max={65}
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        Mysuru Taluk
                      </label>
                      <select
                        value={taluk}
                        onChange={(e) => {
                          const next = e.target.value as TalukId;
                          setTaluk(next);
                          const meta = MYSURU_TALUKS.find((t) => t.id === next);
                          if (meta) setPincode(meta.pincodeRange.slice(0, 6));
                        }}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {MYSURU_TALUKS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.nameEn}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        Mysuru Pincode (570xxx–571xxx)
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                        className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Locality / Landmark
                    </label>
                    <input
                      type="text"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      placeholder="e.g. Jayalakshmipuram, Bogadi Ring Road"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={goStep2}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-[#e11d48] cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Blood Group
                    </label>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {BLOOD_GROUPS.map((bg) => (
                        <button
                          key={bg}
                          type="button"
                          onClick={() => setBloodGroup(bg)}
                          className={`rounded-xl py-2.5 font-mono-num text-sm font-bold transition-colors cursor-pointer ${
                            bloodGroup === bg
                              ? 'bg-[#e11d48] text-white'
                              : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                          }`}
                        >
                          {bg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/60">
                    <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={firstTimeDonor}
                        onChange={(e) => setFirstTimeDonor(e.target.checked)}
                        className="h-4 w-4 accent-[#e11d48]"
                      />
                      <span>I am a first-time blood donor</span>
                    </label>

                    {!firstTimeDonor && (
                      <div>
                        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                          Last Whole-Blood Donation Date (90-day gap rule checked automatically)
                        </label>
                        <input
                          type="date"
                          max={new Date().toISOString().split('T')[0]}
                          value={lastDonationDate}
                          onChange={(e) => setLastDonationDate(e.target.value)}
                          className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        />

                        <div className="mt-3 flex items-center gap-2 text-xs">
                          <Clock className="h-4 w-4 text-[#e11d48]" />
                          {gapStatus.eligible ? (
                            <span className="font-medium text-emerald-700 dark:text-emerald-400">
                              90-day gap satisfied ({gapStatus.daysSince} days elapsed — ready to
                              donate).
                            </span>
                          ) : (
                            <span className="font-medium text-amber-700 dark:text-amber-400">
                              Only {gapStatus.daysSince} days elapsed. {gapStatus.daysRemaining}{' '}
                              days remaining until {gapStatus.nextEligibleDate} (you can still
                              register in cooldown).
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={goStep3}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-[#e11d48] cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      10-Digit Mobile Number (Masked publicly until you accept a request)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98450 00000"
                      className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      required
                    />
                  </div>

                  <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3.5 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      disabled={!gapStatus.eligible}
                      checked={gapStatus.eligible ? available : false}
                      onChange={(e) => setAvailable(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#e11d48]"
                    />
                    <span>
                      Mark me as available for Mysuru hospital alerts right now{' '}
                      {!gapStatus.eligible && '(Locked by 90-day safety gap)'}
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700 dark:bg-slate-950/60 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={voluntaryPledge}
                      onChange={(e) => setVoluntaryPledge(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#e11d48]"
                    />
                    <span>
                      Voluntary Donation Pledge: I am donating strictly out of goodwill with zero
                      monetary payment or compensation.
                    </span>
                  </label>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#e11d48] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 cursor-pointer"
                    >
                      Complete Donor Registration
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Eligibility Quiz */}
        <div className="lg:col-span-5">
          <EligibilityQuiz />
        </div>
      </div>
    </div>
  );
}

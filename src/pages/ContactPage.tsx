import { useState } from 'react';
import { Phone, MapPin, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { MYSURU_BLOOD_BANKS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import { isValidMysuruPincode, normalizeIndianPhone } from '../utils/bloodRules';

export function ContactPage() {
  const language = useBloodStore((s) => s.language);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pincode, setPincode] = useState('570001');
  const [topic, setTopic] = useState('College Blood Donation Camp');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message.');
      return;
    }
    if (!isValidMysuruPincode(pincode)) {
      setError('Enter a Mysuru District pincode (570xxx–571xxx).');
      return;
    }
    if (!normalizeIndianPhone(phone)) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setSent(true);
  };

  return (
    <div className="space-y-12 pb-16">
      <div>
        <p className="text-xs font-semibold text-[#e11d48]">
          Licensed Blood Centres & Campus Coordinators · Mysuru
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {language === 'en' ? 'Contact & Mysuru Blood Banks' : 'ಸಂಪರ್ಕ ಮತ್ತು ಮೈಸೂರು ರಕ್ತ ನಿಧಿಗಳು'}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Direct contact details for major licensed blood centres in Mysuru district, plus our
          volunteer coordination desk for NSS/college camps and hospital tie-ups.
        </p>
      </div>

      {/* Mysuru Blood Bank Directory */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MYSURU_BLOOD_BANKS.map((bank) => (
          <div
            key={bank.name}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {bank.name}
              </h2>
              <p className="mt-2 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e11d48]" />
                <span>
                  {bank.area} · PIN <span className="font-mono-num">{bank.pincode}</span>
                </span>
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span>{bank.hours}</span>
              </p>
            </div>
            <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
              <p className="flex items-center gap-2 font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Phone className="h-3.5 w-3.5 text-[#e11d48]" />
                <span>{bank.phone}</span>
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Coordinator Contact Form */}
      <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
          Message Mysuru Volunteer Desk
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Organizing a blood donation camp at a Mysuru college, IT park, or taluk centre? Reach
          our coordinators.
        </p>

        {sent ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Message Recorded
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Our Mysuru district coordinator will call back shortly. No fees apply for camp
              coordination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setMessage('');
              }}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-[#e11d48] cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Mobile Number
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
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Inquiry Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option>College Blood Donation Camp</option>
                  <option>Hospital Blood Bank Partnership</option>
                  <option>Donor Verification Help</option>
                  <option>Report Commercial / Misuse</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                required
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#e11d48] px-6 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
            >
              Send Inquiry
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

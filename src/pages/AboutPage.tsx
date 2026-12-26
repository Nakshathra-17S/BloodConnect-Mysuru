import { ShieldCheck, MapPin, Lock, HeartHandshake } from 'lucide-react';
import { useBloodStore } from '../store/useBloodStore';

export function AboutPage() {
  const language = useBloodStore((s) => s.language);
  const setPage = useBloodStore((s) => s.setPage);

  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-16">
      <div>
        <p className="text-xs font-semibold text-[#e11d48]">
          Hyper-Local Public Utility · Mysuru District, Karnataka
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {language === 'en' ? 'About BloodConnect Mysuru' : 'BloodConnect ಮೈಸೂರು ಬಗ್ಗೆ'}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          BloodConnect is built specifically for Mysuru district (pincodes 570xxx–571xxx) to
          eliminate frantic social-media forwards during hospital emergencies. By keeping donor
          matching strictly local across all nine Mysuru taluks, travel time to K.R. Hospital,
          JSS, Apollo BGS, or taluk hospitals drops from hours to minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {[
          {
            icon: MapPin,
            title: 'Strictly Mysuru District',
            desc: 'All donor registrations and SOS broadcasts enforce Mysuru pincodes (570xxx–571xxx) so every match is genuinely reachable within the district.',
          },
          {
            icon: Lock,
            title: 'Phone Masking Privacy',
            desc: 'Donor and attendant phone numbers remain masked (+91 98*** **840) across public listings until a verified match is accepted.',
          },
          {
            icon: HeartHandshake,
            title: 'Voluntary Donation Only',
            desc: 'Buying, selling, or brokering blood is illegal in India under the National Blood Policy. BloodConnect operates with zero charges or payments.',
          },
          {
            icon: ShieldCheck,
            title: '90-Day Recovery Safeguard',
            desc: 'Donor availability respects a mandatory 90-day interval from the last donation date to protect donor iron stores and health.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <Icon className="h-5 w-5 text-[#e11d48]" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {card.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {card.desc}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Ready to strengthen Mysuru’s donor standby?
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Register in under two minutes or explore active hospital needs.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setPage('become-donor')}
            className="rounded-xl bg-[#e11d48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
          >
            Become a Donor
          </button>
          <button
            type="button"
            onClick={() => setPage('contact')}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            Blood Bank Directory
          </button>
        </div>
      </div>
    </div>
  );
}

import { EligibilityQuiz } from '../components/EligibilityQuiz';
import { TiltCard } from '../components/TiltCard';
import { BLOOD_COMPATIBILITY, BLOOD_GROUPS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';

const MYTHS_VS_FACTS = [
  {
    myth: 'Donating blood weakens your immune system or takes months to recover.',
    fact: 'Plasma volume replenishes within 24–48 hours and red blood cells regenerate smoothly within 4–6 weeks. The 90-day gap ensures complete iron recovery.',
  },
  {
    myth: 'You can contract infections while donating blood at a licensed centre.',
    fact: 'Every licensed Mysuru blood bank uses brand-new, sterile, single-use needle kits disposed immediately after your 10-minute donation.',
  },
  {
    myth: 'Only O-negative donors matter in emergencies.',
    fact: 'While O-negative is vital for trauma, O+, B+, and A+ make up over 80% of daily surgical, maternity, and oncology needs across Mysuru.',
  },
  {
    myth: 'People on mild blood pressure or thyroid medication can never donate.',
    fact: 'Well-controlled hypertension or stabilized thyroid levels are often eligible after on-site medical officer screening.',
  },
];

export function AwarenessPage() {
  const language = useBloodStore((s) => s.language);

  return (
    <div className="space-y-14 pb-16">
      <div>
        <p className="text-xs font-semibold text-[#e11d48]">
          Medical Facts & Compatibility · Mysuru Voluntary Network
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {language === 'en' ? 'Blood Donation Awareness' : 'ರಕ್ತದಾನ ಜಾಗೃತಿ ಮಾಹಿತಿ'}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Understanding the 350ml/450ml donation cycle, blood group compatibility, and why safe
          voluntary donors save more lives than emergency replacement drives.
        </p>
      </div>

      {/* 3-Step Donation Journey */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            idx: '01',
            title: 'Pre-Donation Mini Check',
            body: 'At a licensed Mysuru blood bank, hemoglobin (≥ 12.5 g/dL), weight (≥ 45 kg), pulse, and blood pressure are checked in 5 minutes.',
          },
          {
            idx: '02',
            title: '10-Minute Safe Collection',
            body: 'Sterile single-use collection takes 8–10 minutes for 350 ml (or 450 ml if ≥ 55 kg). One unit separates into red cells, plasma, and platelets.',
          },
          {
            idx: '03',
            title: 'Hydration & 90-Day Recovery',
            body: 'Rest 15 minutes with fluids and snacks. Avoid heavy lifting for 24 hours and observe the mandatory 90-day recovery window.',
          },
        ].map((step) => (
          <TiltCard key={step.idx} maxTilt={3.5}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span className="font-mono-num text-xs font-bold text-[#e11d48]">{step.idx}</span>
              <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.body}
              </p>
            </div>
          </TiltCard>
        ))}
      </section>

      {/* Compatibility Reference Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
          Red Cell Compatibility Matrix
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4 font-semibold">Group</th>
                <th className="py-3 pr-4 font-semibold">Can Donate To</th>
                <th className="py-3 pr-4 font-semibold">Can Receive From</th>
                <th className="py-3 font-semibold">Clinical Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {BLOOD_GROUPS.map((bg) => {
                const info = BLOOD_COMPATIBILITY[bg];
                return (
                  <tr key={bg} className="text-slate-700 dark:text-slate-300">
                    <td className="py-3 pr-4 font-mono-num font-bold text-[#e11d48]">{bg}</td>
                    <td className="py-3 pr-4 font-mono-num text-xs">
                      {info.donateTo.join(', ')}
                    </td>
                    <td className="py-3 pr-4 font-mono-num text-xs">
                      {info.receiveFrom.join(', ')}
                    </td>
                    <td className="py-3 text-xs text-slate-600 dark:text-slate-400">
                      {language === 'en' ? info.noteEn : info.noteKn}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Myths vs Facts */}
      <section>
        <h2 className="mb-5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
          Common Myths vs Medical Facts
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MYTHS_VS_FACTS.map((item) => (
            <div
              key={item.myth}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Myth</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                “{item.myth}”
              </p>
              <p className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Medical Fact
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.fact}
              </p>
            </div>
          ))}
        </div>
      </section>

      <EligibilityQuiz />
    </div>
  );
}

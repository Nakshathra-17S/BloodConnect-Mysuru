import { useEffect, useRef, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { useBloodStore } from '../store/useBloodStore';

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const runAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const start = performance.now();
      const duration = 900;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  useEffect(() => {
    if (hasAnimated.current) {
      setValue(target);
    }
  }, [target]);

  return (
    <span ref={ref} className="font-mono-num">
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function ImpactCounters() {
  const donors = useBloodStore((s) => s.donors);
  const unitsCoordinatedBase = useBloodStore((s) => s.unitsCoordinatedBase);
  const language = useBloodStore((s) => s.language);
  const t = TRANSLATIONS[language];

  const verifiedCount = donors.filter((d) => d.verified).length;
  const activeTalukCount = new Set(donors.map((d) => d.taluk)).size;

  const items = [
    {
      label: t.stats.verifiedDonors,
      value: verifiedCount,
      suffix: '+',
      note: language === 'en' ? 'Active in Mysuru directory' : 'ಮೈಸೂರು ಡೈರೆಕ್ಟರಿಯಲ್ಲಿ ಸಕ್ರಿಯ',
    },
    {
      label: t.stats.unitsCoordinated,
      value: unitsCoordinatedBase,
      suffix: '',
      note: language === 'en' ? 'Zero-fee hospital matches' : 'ಶುಲ್ಕ ರಹಿತ ಆಸ್ಪತ್ರೆ ಹೊಂದಾಣಿಕೆ',
    },
    {
      label: t.stats.taluksCovered,
      value: activeTalukCount,
      suffix: '/9',
      note: language === 'en' ? 'Pincodes 570xxx–571xxx' : 'ಪಿನ್‌ಕೋಡ್ 570xxx–571xxx',
    },
    {
      label: t.stats.avgResponse,
      value: 14,
      suffix: ' min',
      note: language === 'en' ? 'Emergency SOS dispatch' : 'ತುರ್ತು SOS ಸ್ಪಂದನೆ',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            <AnimatedNumber target={item.value} suffix={item.suffix} />
          </p>
          <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
            {item.label}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.note}</p>
        </div>
      ))}
    </div>
  );
}

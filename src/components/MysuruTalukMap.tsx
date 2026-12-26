import { useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { MYSURU_TALUKS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import type { TalukId } from '../types/blood';

export function MysuruTalukMap() {
  const donors = useBloodStore((s) => s.donors);
  const requests = useBloodStore((s) => s.requests);
  const language = useBloodStore((s) => s.language);
  const setSearchFilters = useBloodStore((s) => s.setSearchFilters);
  const setPage = useBloodStore((s) => s.setPage);

  const [hoveredId, setHoveredId] = useState<TalukId>('mysuru-urban');
  const activeTaluk = MYSURU_TALUKS.find((t) => t.id === hoveredId) ?? MYSURU_TALUKS[0];

  const getTalukStats = (id: TalukId) => {
    const talukDonors = donors.filter((d) => d.taluk === id);
    const availableDonors = talukDonors.filter((d) => d.available).length;
    const verifiedDonors = talukDonors.filter((d) => d.verified).length;
    const activeSos = requests.filter((r) => r.taluk === id && r.status === 'active').length;
    return {
      total: talukDonors.length,
      available: availableDonors,
      verified: verifiedDonors,
      activeSos,
    };
  };

  const activeStats = getTalukStats(activeTaluk.id);

  const handleExploreTaluk = (talukId: TalukId) => {
    setSearchFilters('ALL', talukId);
    setPage('find-donors');
  };

  return (
    <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
      {/* Stylized 3D-tilted Mysuru District Map */}
      <div className="lg:col-span-7">
        <div
          className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          style={{ perspective: '1000px' }}
        >
          <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {language === 'en'
                ? 'Mysuru District · 9 Taluk Network'
                : 'ಮೈಸೂರು ಜಿಲ್ಲೆ · 9 ತಾಲ್ಲೂಕುಗಳ ಜಾಲ'}
            </span>
            <span className="font-mono-num">12.2958° N, 76.6394° E</span>
          </div>

          <div
            className="relative aspect-[16/11] w-full rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 overflow-hidden"
            style={{
              transform: 'rotateX(10deg)',
              transformOrigin: 'center center',
            }}
          >
            {/* Stylized Mysuru District Boundary & Kaveri/Kabini River Paths */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Subtle topographic grid */}
              <defs>
                <pattern id="mysuruGrid" width="8" height="8" patternUnits="userSpaceOnUse">
                  <path
                    d="M 8 0 L 0 0 0 8"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.06"
                    strokeWidth="0.3"
                  />
                </pattern>
                <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e11d48" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="100" height="100" fill="url(#mysuruGrid)" className="text-slate-400" />

              {/* District silhouette polygon approximating Mysuru District */}
              <path
                d="M10 34 L25 22 L43 12 L57 26 L68 38 L88 46 L91 64 L73 74 L63 86 L46 92 L29 84 L20 66 L10 50 Z"
                className="fill-rose-50/70 stroke-rose-200 dark:fill-rose-950/20 dark:stroke-rose-900/50"
                strokeWidth="0.8"
              />

              {/* Kaveri & Kabini river lines */}
              <path
                d="M15 24 Q 42 30, 56 44 T 87 56"
                fill="none"
                stroke="#94a3b8"
                strokeOpacity="0.28"
                strokeWidth="0.8"
                strokeDasharray="1.8 1.2"
              />
              <path
                d="M28 83 Q 48 76, 62 72 T 82 59"
                fill="none"
                stroke="#94a3b8"
                strokeOpacity="0.24"
                strokeWidth="0.7"
                strokeDasharray="1.5 1.2"
              />

              {/* Hub connection spokes from Mysuru City */}
              {MYSURU_TALUKS.filter((t) => t.id !== 'mysuru-urban').map((taluk) => (
                <line
                  key={taluk.id}
                  x1={54}
                  y1={49}
                  x2={taluk.mapX}
                  y2={taluk.mapY}
                  stroke={hoveredId === taluk.id ? '#e11d48' : '#cbd5e1'}
                  strokeOpacity={hoveredId === taluk.id ? 0.65 : 0.35}
                  strokeWidth={hoveredId === taluk.id ? 0.6 : 0.35}
                />
              ))}
            </svg>

            {/* Interactive Taluk Pins */}
            {MYSURU_TALUKS.map((taluk) => {
              const stats = getTalukStats(taluk.id);
              const isSelected = hoveredId === taluk.id;
              return (
                <button
                  key={taluk.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(taluk.id)}
                  onFocus={() => setHoveredId(taluk.id)}
                  onClick={() => handleExploreTaluk(taluk.id)}
                  style={{
                    left: `${taluk.mapX}%`,
                    top: `${taluk.mapY}%`,
                  }}
                  aria-label={`${taluk.nameEn}: ${stats.total} donors`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
                >
                  {/* Soft ambient glow */}
                  <span
                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-200 ${
                      isSelected
                        ? 'h-11 w-11 bg-[#e11d48]/25 scale-110'
                        : 'h-7 w-7 bg-[#e11d48]/15 group-hover:scale-125'
                    }`}
                  />
                  {/* Core Pin */}
                  <span
                    className={`relative flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 font-mono-num text-[11px] font-bold shadow-md transition-colors ${
                      isSelected
                        ? 'bg-[#e11d48] text-white ring-4 ring-[#e11d48]/20'
                        : 'bg-white text-slate-900 border border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 hover:bg-[#e11d48] hover:text-white'
                    }`}
                  >
                    {stats.total}
                  </span>
                  <span
                    className={`mt-1 block whitespace-nowrap text-center text-[11px] font-medium transition-colors ${
                      isSelected
                        ? 'text-[#e11d48] font-semibold'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {language === 'en' ? taluk.nameEn : taluk.nameKn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Taluk Detail Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#e11d48]">
              {language === 'en' ? 'Taluk Snapshot' : 'ತಾಲ್ಲೂಕು ವಿವರ'}
            </span>
            <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
              PIN {activeTaluk.pincodeRange}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {language === 'en' ? activeTaluk.nameEn : activeTaluk.nameKn}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {activeTaluk.sampleLocality}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-100 py-5 dark:border-slate-800">
            <div>
              <p className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
                {activeStats.available}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {language === 'en' ? 'Ready now' : 'ಸಿದ್ಧ ದಾನಿಗಳು'}
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
                {activeStats.verified}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {language === 'en' ? 'Verified' : 'ಪರಿಶೀಲಿಸಿದ'}
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl font-bold text-[#e11d48]">
                {activeStats.activeSos}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {language === 'en' ? 'Active SOS' : 'ತುರ್ತು ಕರೆ'}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {language === 'en' ? 'Key Hospitals Served' : 'ಪ್ರಮುಖ ಆಸ್ಪತ್ರೆಗಳು'}
            </p>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {activeTaluk.hospitals.slice(0, 3).map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#e11d48]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleExploreTaluk(activeTaluk.id)}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-[#e11d48] dark:hover:bg-rose-700 cursor-pointer"
        >
          <span>
            {language === 'en'
              ? `View Donors in ${activeTaluk.nameEn}`
              : `${activeTaluk.nameKn} ದಾನಿಗಳನ್ನು ನೋಡಿ`}
          </span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

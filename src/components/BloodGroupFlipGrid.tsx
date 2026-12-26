import { BLOOD_COMPATIBILITY, BLOOD_GROUPS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import type { BloodGroup } from '../types/blood';

export function BloodGroupFlipGrid() {
  const donors = useBloodStore((s) => s.donors);
  const language = useBloodStore((s) => s.language);
  const setSearchFilters = useBloodStore((s) => s.setSearchFilters);
  const setPage = useBloodStore((s) => s.setPage);

  const countForGroup = (bg: BloodGroup) =>
    donors.filter((d) => d.bloodGroup === bg && d.available).length;

  const handleSelectGroup = (bg: BloodGroup) => {
    setSearchFilters(bg, 'ALL');
    setPage('find-donors');
  };

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
      {BLOOD_GROUPS.map((bg) => {
        const availableCount = countForGroup(bg);
        const compat = BLOOD_COMPATIBILITY[bg];
        return (
          <button
            key={bg}
            type="button"
            onClick={() => handleSelectGroup(bg)}
            aria-label={`Search ${bg} donors in Mysuru (${availableCount} available)`}
            className="group perspective-1000 h-36 w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] rounded-2xl cursor-pointer"
          >
            <div className="flip-card-inner relative h-full w-full rounded-2xl">
              {/* Front Face */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-start justify-between">
                  <span className="font-display text-2xl font-extrabold tracking-tight text-[#e11d48]">
                    {bg}
                  </span>
                  <span className="font-mono-num text-xs text-slate-400 dark:text-slate-500">
                    MYS
                  </span>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {availableCount}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'en' ? 'Ready donors' : 'ಸಿದ್ಧ ದಾನಿಗಳು'}
                  </p>
                </div>
              </div>

              {/* Back Face (3D Flipped on hover/focus) */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#e11d48]/40 bg-[#e11d48] p-3.5 text-white shadow-md">
                <div>
                  <p className="text-[11px] font-medium text-rose-100">
                    {language === 'en' ? 'Donates to' : 'ನೀಡಬಹುದು'}
                  </p>
                  <p className="mt-0.5 font-mono-num text-xs font-semibold leading-snug">
                    {compat.donateTo.join(', ')}
                  </p>
                </div>
                <div className="border-t border-white/20 pt-2">
                  <p className="text-[11px] font-medium text-white">
                    {language === 'en' ? 'Find' : 'ಹುಡುಕಿ'} {bg} →
                  </p>
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

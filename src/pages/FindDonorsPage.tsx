import { useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { DonorCard } from '../components/DonorCard';
import { BLOOD_GROUPS, MYSURU_TALUKS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import { evaluate90DayGap } from '../utils/bloodRules';
import type { BloodGroup, TalukId } from '../types/blood';

export function FindDonorsPage() {
  const donors = useBloodStore((s) => s.donors);
  const language = useBloodStore((s) => s.language);
  const searchBloodGroup = useBloodStore((s) => s.searchBloodGroup);
  const searchTaluk = useBloodStore((s) => s.searchTaluk);
  const setSearchFilters = useBloodStore((s) => s.setSearchFilters);

  const [query, setQuery] = useState('');
  const [onlyReady, setOnlyReady] = useState(true);
  const [onlyVerified, setOnlyVerified] = useState(false);

  const filtered = donors.filter((donor) => {
    if (searchBloodGroup !== 'ALL' && donor.bloodGroup !== searchBloodGroup) return false;
    if (searchTaluk !== 'ALL' && donor.taluk !== searchTaluk) return false;
    if (onlyVerified && !donor.verified) return false;
    if (onlyReady) {
      const gap = evaluate90DayGap(donor.lastDonationDate);
      if (!donor.available || !gap.eligible) return false;
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const matchLocality = donor.locality.toLowerCase().includes(q);
      const matchPin = donor.pincode.includes(q);
      const matchName = donor.name.toLowerCase().includes(q);
      if (!matchLocality && !matchPin && !matchName) return false;
    }
    return true;
  });

  const resetAll = () => {
    setSearchFilters('ALL', 'ALL');
    setQuery('');
    setOnlyReady(false);
    setOnlyVerified(false);
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#e11d48]">
            Mysuru District Donor Directory · Pincodes 570xxx–571xxx
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {language === 'en' ? 'Find Voluntary Blood Donors' : 'ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತದಾನಿಗಳನ್ನು ಹುಡುಕಿ'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Phone numbers remain masked until a donor accepts your request. Zero payment or
            brokerage fees.
          </p>
        </div>
        <span className="font-mono-num text-sm font-semibold text-slate-700 dark:text-slate-300">
          {filtered.length} {filtered.length === 1 ? 'donor matched' : 'donors matched'}
        </span>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Locality or Mysuru Pincode
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Kuvempunagar, 570023"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-[#e11d48] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Taluk in Mysuru District
            </label>
            <select
              value={searchTaluk}
              onChange={(e) => setSearchFilters(searchBloodGroup, e.target.value as TalukId | 'ALL')}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="ALL">All 9 Mysuru Taluks</option>
              {MYSURU_TALUKS.map((t) => (
                <option key={t.id} value={t.id}>
                  {language === 'en' ? t.nameEn : t.nameKn} ({t.pincodeRange})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 flex flex-col justify-end gap-2">
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyReady}
                  onChange={(e) => setOnlyReady(e.target.checked)}
                  className="h-4 w-4 accent-[#e11d48]"
                />
                <span>90-day eligible & ready</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyVerified}
                  onChange={(e) => setOnlyVerified(e.target.checked)}
                  className="h-4 w-4 accent-[#e11d48]"
                />
                <span>Verified only</span>
              </label>
            </div>
          </div>
        </div>

        {/* Blood Group Segmented Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchFilters('ALL', searchTaluk)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                searchBloodGroup === 'ALL'
                  ? 'bg-slate-900 text-white dark:bg-[#e11d48]'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              All Groups
            </button>
            {BLOOD_GROUPS.map((bg: BloodGroup) => (
              <button
                key={bg}
                type="button"
                onClick={() => setSearchFilters(bg, searchTaluk)}
                className={`rounded-lg px-3 py-1.5 font-mono-num text-xs font-bold transition-colors cursor-pointer ${
                  searchBloodGroup === bg
                    ? 'bg-[#e11d48] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {bg}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            No matching donors found for this filter
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Try clearing the taluk filter or unchecking the 90-day ready toggle to view standby
            donors.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#e11d48] cursor-pointer"
          >
            Show All Mysuru Donors
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((donor) => (
            <DonorCard key={donor.id} donor={donor} />
          ))}
        </div>
      )}
    </div>
  );
}

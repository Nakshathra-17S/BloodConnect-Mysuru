import { useState } from 'react';
import { Siren } from 'lucide-react';
import { RequestCard } from '../components/RequestCard';
import { BLOOD_GROUPS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import type { BloodGroup, UrgencyLevel } from '../types/blood';

export function EmergencyFeedPage() {
  const requests = useBloodStore((s) => s.requests);
  const language = useBloodStore((s) => s.language);
  const setSosModalOpen = useBloodStore((s) => s.setSosModalOpen);

  const [bloodFilter, setBloodFilter] = useState<BloodGroup | 'ALL'>('ALL');
  const [urgencyFilter, setUrgencyFilter] = useState<UrgencyLevel | 'ALL'>('ALL');
  const [showFulfilled, setShowFulfilled] = useState(false);

  const visibleRequests = requests.filter((req) => {
    if (!showFulfilled && req.status === 'fulfilled') return false;
    if (bloodFilter !== 'ALL' && req.bloodGroup !== bloodFilter) return false;
    if (urgencyFilter !== 'ALL' && req.urgency !== urgencyFilter) return false;
    return true;
  });

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#e11d48]">
            Live Hospital Requests · Mysuru District Only
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {language === 'en' ? 'Emergency Blood Feed' : 'ತುರ್ತು ರಕ್ತ ಬೇಡಿಕೆಗಳ ಪಟ್ಟಿ'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Real-time countdown timers track urgency. Accept a request to unmask the attendant
            contact number and coordinate directly at the hospital blood bank.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSosModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#e11d48] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700 cursor-pointer"
        >
          <Siren className="h-4 w-4" />
          <span>New Emergency SOS</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setBloodFilter('ALL')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              bloodFilter === 'ALL'
                ? 'bg-slate-900 text-white dark:bg-[#e11d48]'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            All Groups
          </button>
          {BLOOD_GROUPS.map((bg) => (
            <button
              key={bg}
              type="button"
              onClick={() => setBloodFilter(bg)}
              className={`rounded-lg px-3 py-1.5 font-mono-num text-xs font-bold transition-colors cursor-pointer ${
                bloodFilter === bg
                  ? 'bg-[#e11d48] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {bg}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={urgencyFilter}
            onChange={(e) => setUrgencyFilter(e.target.value as UrgencyLevel | 'ALL')}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="ALL">All Urgencies</option>
            <option value="critical">Critical</option>
            <option value="urgent">Urgent</option>
            <option value="scheduled">Scheduled</option>
          </select>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={showFulfilled}
              onChange={(e) => setShowFulfilled(e.target.checked)}
              className="h-4 w-4 accent-[#e11d48]"
            />
            <span>Include fulfilled</span>
          </label>
        </div>
      </div>

      {visibleRequests.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            No active requests match these filters
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            All matching requests may already be fulfilled or try switching filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleRequests.map((req) => (
            <RequestCard key={req.id} request={req} />
          ))}
        </div>
      )}
    </div>
  );
}

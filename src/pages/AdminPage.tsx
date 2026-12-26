import { useState } from 'react';
import { ShieldCheck, Trash2, RotateCcw, CheckCircle2 } from 'lucide-react';
import { MYSURU_TALUKS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import { evaluate90DayGap, maskPhoneNumber } from '../utils/bloodRules';

export function AdminPage() {
  const donors = useBloodStore((s) => s.donors);
  const requests = useBloodStore((s) => s.requests);
  const toggleDonorVerified = useBloodStore((s) => s.toggleDonorVerified);
  const updateRequestStatus = useBloodStore((s) => s.updateRequestStatus);
  const deleteDonor = useBloodStore((s) => s.deleteDonor);
  const resetDemoData = useBloodStore((s) => s.resetDemoData);

  const [tab, setTab] = useState<'donors' | 'requests'>('donors');

  const pendingDonors = donors.filter((d) => !d.verified).length;
  const activeRequests = requests.filter((r) => r.status === 'active').length;

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#e11d48]">
            District Coordinator Console · Mysuru
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Admin Verification & Requests
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Verify newly registered Mysuru donors (570xxx–571xxx) and manage live SOS request
            fulfillment.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Mock Data</span>
        </button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
            {donors.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Donors</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono-num text-2xl font-bold text-amber-600 dark:text-amber-400">
            {pendingDonors}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pending Verification</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono-num text-2xl font-bold text-[#e11d48]">{activeRequests}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Active SOS Requests</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono-num text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {requests.filter((r) => r.status === 'fulfilled').length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Fulfilled Requests</p>
        </div>
      </div>

      {/* Segmented Switch */}
      <div className="inline-flex rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => setTab('donors')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'donors'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          Donor Verification ({donors.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('requests')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'requests'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          Emergency Requests ({requests.length})
        </button>
      </div>

      {tab === 'donors' ? (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="px-5 py-3.5 font-semibold">Donor</th>
                <th className="px-4 py-3.5 font-semibold">Group</th>
                <th className="px-4 py-3.5 font-semibold">Taluk & Pincode</th>
                <th className="px-4 py-3.5 font-semibold">90-Day Status</th>
                <th className="px-4 py-3.5 font-semibold">Phone (Masked)</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {donors.map((d) => {
                const taluk = MYSURU_TALUKS.find((t) => t.id === d.taluk);
                const gap = evaluate90DayGap(d.lastDonationDate);
                return (
                  <tr key={d.id} className="text-slate-700 dark:text-slate-300">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{d.name}</p>
                      <p className="text-xs text-slate-500">Age {d.age}</p>
                    </td>
                    <td className="px-4 py-3.5 font-mono-num font-bold text-[#e11d48]">
                      {d.bloodGroup}
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p>{taluk?.nameEn}</p>
                      <p className="font-mono-num text-slate-500">{d.pincode}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      {gap.eligible ? (
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          Eligible
                        </span>
                      ) : (
                        <span className="font-mono-num font-medium text-amber-600 dark:text-amber-400">
                          {gap.daysRemaining}d left
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-mono-num text-xs">
                      {maskPhoneNumber(d.phone)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleDonorVerified(d.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            d.verified
                              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#e11d48]'
                          }`}
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>{d.verified ? 'Verified' : 'Verify Donor'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteDonor(d.id)}
                          aria-label={`Remove ${d.name}`}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-[#e11d48] dark:hover:bg-rose-950/40 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="px-5 py-3.5 font-semibold">Patient & Hospital</th>
                <th className="px-4 py-3.5 font-semibold">Group / Units</th>
                <th className="px-4 py-3.5 font-semibold">Urgency</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 text-right font-semibold">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {requests.map((r) => (
                <tr key={r.id} className="text-slate-700 dark:text-slate-300">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {r.patientName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {r.hospital} · <span className="font-mono-num">{r.pincode}</span>
                    </p>
                  </td>
                  <td className="px-4 py-3.5 font-mono-num">
                    <span className="font-bold text-[#e11d48]">{r.bloodGroup}</span> ·{' '}
                    {r.unitsFulfilled}/{r.unitsNeeded}
                  </td>
                  <td className="px-4 py-3.5 text-xs capitalize">{r.urgency}</td>
                  <td className="px-4 py-3.5 text-xs font-semibold capitalize">
                    <span
                      className={
                        r.status === 'fulfilled'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : r.status === 'accepted'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-[#e11d48]'
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      {r.status !== 'fulfilled' ? (
                        <button
                          type="button"
                          onClick={() => updateRequestStatus(r.id, 'fulfilled')}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Mark Fulfilled</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateRequestStatus(r.id, 'active')}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
                        >
                          Reopen
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

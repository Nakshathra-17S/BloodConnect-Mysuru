import { useState } from 'react';
import { AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { BLOOD_GROUPS, MYSURU_TALUKS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import { isValidMysuruPincode, normalizeIndianPhone } from '../utils/bloodRules';
import type { BloodGroup, TalukId, UrgencyLevel } from '../types/blood';

export function RequestBloodPage() {
  const createRequest = useBloodStore((s) => s.createRequest);
  const setPage = useBloodStore((s) => s.setPage);
  const language = useBloodStore((s) => s.language);

  const [patientName, setPatientName] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [unitsNeeded, setUnitsNeeded] = useState(1);
  const [taluk, setTaluk] = useState<TalukId>('mysuru-urban');
  const [hospital, setHospital] = useState('K.R. Hospital (MMC&RI)');
  const [pincode, setPincode] = useState('570001');
  const [urgency, setUrgency] = useState<UrgencyLevel>('urgent');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [voluntaryAck, setVoluntaryAck] = useState(false);
  const [error, setError] = useState('');
  const [createdId, setCreatedId] = useState<string | null>(null);

  const talukMeta = MYSURU_TALUKS.find((t) => t.id === taluk) ?? MYSURU_TALUKS[0];

  const handleTalukChange = (next: TalukId) => {
    setTaluk(next);
    const found = MYSURU_TALUKS.find((t) => t.id === next);
    if (found) {
      setHospital(found.hospitals[0] ?? '');
      setPincode(found.pincodeRange.slice(0, 6));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!patientName.trim() || !hospital.trim() || !contactName.trim()) {
      setError('Patient name, Mysuru hospital, and attendant contact name are required.');
      return;
    }
    if (!isValidMysuruPincode(pincode)) {
      setError('Only Mysuru District pincodes (570xxx–571xxx) are accepted.');
      return;
    }
    const normalizedPhone = normalizeIndianPhone(phone);
    if (!normalizedPhone) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!voluntaryAck) {
      setError('You must confirm voluntary donation with no monetary exchange.');
      return;
    }

    const req = createRequest({
      patientName: patientName.trim(),
      bloodGroup,
      unitsNeeded,
      taluk,
      hospital: hospital.trim(),
      pincode: pincode.trim(),
      urgency,
      contactName: contactName.trim(),
      phone: normalizedPhone,
      notes: notes.trim() || 'Blood bank requisition slip ready at hospital.',
    });
    setCreatedId(req.id);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-16">
      <div>
        <p className="text-xs font-semibold text-[#e11d48]">
          Mysuru Hospitals Only · Pincodes 570xxx–571xxx
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          {language === 'en' ? 'Request Voluntary Blood Support' : 'ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತಕ್ಕಾಗಿ ವಿನಂತಿಸಿ'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Publish a verified patient need to the Mysuru Emergency Feed. Your phone number stays
          masked until a donor accepts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {createdId ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                Request Published ({createdId.toUpperCase()})
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                Your blood request is now active on the Mysuru Emergency Feed with a live countdown
                timer.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPage('emergency-feed')}
                  className="rounded-xl bg-[#e11d48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
                >
                  Open Emergency Feed
                </button>
                <button
                  type="button"
                  onClick={() => setCreatedId(null)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
            >
              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Patient Name & Ward
                  </label>
                  <input
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Srinivas R (Surgical ICU)"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Required Blood Group & Units
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <select
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                      className="w-1/2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    >
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                    <select
                      value={unitsNeeded}
                      onChange={(e) => setUnitsNeeded(Number(e.target.value))}
                      className="w-1/2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    >
                      {[1, 2, 3, 4].map((u) => (
                        <option key={u} value={u}>
                          {u} {u === 1 ? 'Unit' : 'Units'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Mysuru Taluk
                  </label>
                  <select
                    value={taluk}
                    onChange={(e) => handleTalukChange(e.target.value as TalukId)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {MYSURU_TALUKS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.nameEn} ({t.pincodeRange})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Hospital Name
                  </label>
                  <input
                    type="text"
                    list="request-page-hospitals"
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    required
                  />
                  <datalist id="request-page-hospitals">
                    {talukMeta.hospitals.map((h) => (
                      <option key={h} value={h} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Hospital Pincode (570xxx–571xxx)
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
                    Urgency Window
                  </label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="critical">Critical (3 hr countdown)</option>
                    <option value="urgent">Urgent (8 hr countdown)</option>
                    <option value="scheduled">Scheduled (24 hr countdown)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Attendant Name
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Kiran Kumar"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Attendant Phone (Masked until accepted)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98450 12345"
                    className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Blood Bank Counter / Doctor Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Include ward number, requisition slip status, or component type (PRBC / Platelets / Whole Blood)."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <label className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600 dark:bg-slate-950/60 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={voluntaryAck}
                  onChange={(e) => setVoluntaryAck(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#e11d48]"
                />
                <span>
                  Voluntary donation only: no monetary payment or donor compensation will be
                  offered or demanded. Strictly Mysuru District.
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#e11d48] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-700 cursor-pointer"
              >
                Submit Blood Request
              </button>
            </form>
          )}
        </div>

        {/* Guidelines Sidebar */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <ShieldAlert className="h-4 w-4 text-[#e11d48]" />
              <span>Hospital Verification Rules</span>
            </div>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <li>1. Keep the hospital blood requisition slip ready when the donor arrives.</li>
              <li>2. Only Mysuru District pincodes (570xxx–571xxx) are eligible.</li>
              <li>3. Your mobile number is masked automatically to protect family privacy.</li>
              <li>4. Hospital blood bank processing fees (if any) are paid strictly to the hospital counter, never to a donor.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

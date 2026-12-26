import { useState } from 'react';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOOD_GROUPS, MYSURU_TALUKS } from '../data/mysuruData';
import { useBloodStore } from '../store/useBloodStore';
import { isValidMysuruPincode, normalizeIndianPhone } from '../utils/bloodRules';
import type { BloodGroup, TalukId, UrgencyLevel } from '../types/blood';

export function EmergencySOSModal() {
  const sosModalOpen = useBloodStore((s) => s.sosModalOpen);
  const setSosModalOpen = useBloodStore((s) => s.setSosModalOpen);
  const createRequest = useBloodStore((s) => s.createRequest);
  const setPage = useBloodStore((s) => s.setPage);
  const language = useBloodStore((s) => s.language);

  const [patientName, setPatientName] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [unitsNeeded, setUnitsNeeded] = useState(1);
  const [taluk, setTaluk] = useState<TalukId>('mysuru-urban');
  const [hospital, setHospital] = useState('K.R. Hospital (MMC&RI)');
  const [pincode, setPincode] = useState('570001');
  const [urgency, setUrgency] = useState<UrgencyLevel>('critical');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [voluntaryAgree, setVoluntaryAgree] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const currentTalukMeta = MYSURU_TALUKS.find((t) => t.id === taluk) ?? MYSURU_TALUKS[0];

  const handleTalukChange = (nextTaluk: TalukId) => {
    setTaluk(nextTaluk);
    const meta = MYSURU_TALUKS.find((t) => t.id === nextTaluk);
    if (meta && meta.hospitals.length > 0) {
      setHospital(meta.hospitals[0]);
      setPincode(meta.pincodeRange.slice(0, 6));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!patientName.trim() || !contactName.trim() || !hospital.trim()) {
      setError('Please fill patient name, hospital, and attendant contact name.');
      return;
    }
    if (!isValidMysuruPincode(pincode)) {
      setError('Only Mysuru District pincodes (570xxx–571xxx) are permitted.');
      return;
    }
    const normalizedPhone = normalizeIndianPhone(phone);
    if (!normalizedPhone) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!voluntaryAgree) {
      setError('Please confirm this is a voluntary, non-commercial request.');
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
      notes: notes.trim() || 'Attendant waiting near hospital blood centre.',
    });
    setSubmittedId(req.id);
  };

  const handleClose = () => {
    setSosModalOpen(false);
    setTimeout(() => {
      setSubmittedId(null);
      setError('');
    }, 200);
  };

  return (
    <AnimatePresence>
      {sosModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sos-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-[#e11d48]">
                  {language === 'en'
                    ? 'Mysuru District Emergency SOS · 570xxx–571xxx'
                    : 'ಮೈಸೂರು ಜಿಲ್ಲಾ ತುರ್ತು SOS · 570xxx–571xxx'}
                </p>
                <h2
                  id="sos-modal-title"
                  className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100"
                >
                  {language === 'en'
                    ? 'Broadcast Urgent Blood Request'
                    : 'ತುರ್ತು ರಕ್ತದ ವಿನಂತಿ ಕಳುಹಿಸಿ'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close emergency form"
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedId ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  SOS Request Live in Mysuru Feed
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                  Request <span className="font-mono-num font-semibold">{submittedId}</span> is now
                  broadcasting with a countdown timer. Your phone number stays masked until a
                  verified donor accepts.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      setPage('emergency-feed');
                    }}
                    className="rounded-xl bg-[#e11d48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    View Live Emergency Feed
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Patient Name / Ward
                    </label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Mahesh K (ICU Ward 2)"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Blood Group & Units
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <select
                        value={bloodGroup}
                        onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                        className="w-1/2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
                        className="w-1/2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    >
                      {MYSURU_TALUKS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Hospital in Mysuru
                    </label>
                    <input
                      type="text"
                      list="mysuru-hospitals-list"
                      value={hospital}
                      onChange={(e) => setHospital(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      required
                    />
                    <datalist id="mysuru-hospitals-list">
                      {currentTalukMeta.hospitals.map((h) => (
                        <option key={h} value={h} />
                      ))}
                    </datalist>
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
                      placeholder="570001"
                      className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Urgency Level
                    </label>
                    <select
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    >
                      <option value="critical">Critical (Within 3 hours)</option>
                      <option value="urgent">Urgent (Within 8 hours)</option>
                      <option value="scheduled">Scheduled (Within 24 hours)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Attendant Contact Name
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Raghu N"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Mobile Number (Masked until accepted)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98450 00000"
                      className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Clinical / Blood Bank Counter Notes
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention requisition slip availability or blood centre floor."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#e11d48] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>

                <label className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={voluntaryAgree}
                    onChange={(e) => setVoluntaryAgree(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#e11d48]"
                  />
                  <span>
                    I confirm this request is for a genuine patient inside Mysuru District and
                    involves voluntary donation only with strictly no monetary payment.
                  </span>
                </label>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#e11d48] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 cursor-pointer"
                  >
                    Broadcast SOS
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

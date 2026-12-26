import { useState } from 'react';
import { CheckCircle2, AlertTriangle, RotateCcw } from 'lucide-react';
import { useBloodStore } from '../store/useBloodStore';

interface QuizQuestion {
  id: string;
  questionEn: string;
  questionKn: string;
  expectedYes: boolean;
  failReasonEn: string;
  failReasonKn: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'age',
    questionEn: 'Are you between 18 and 65 years of age?',
    questionKn: 'ನಿಮ್ಮ ವಯಸ್ಸು 18 ರಿಂದ 65 ವರ್ಷಗಳ ಒಳಗಿದೆಯೇ?',
    expectedYes: true,
    failReasonEn: 'Voluntary blood donors in India must be aged 18–65 years.',
    failReasonKn: 'ಭಾರತದಲ್ಲಿ ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತದಾನಿಗಳ ವಯಸ್ಸು 18–65 ವರ್ಷಗಳಾಗಿರಬೇಕು.',
  },
  {
    id: 'weight',
    questionEn: 'Is your body weight at least 45 kg (and hemoglobin ≥ 12.5 g/dL)?',
    questionKn: 'ನಿಮ್ಮ ದೇಹದ ತೂಕ ಕನಿಷ್ಠ 45 ಕೆಜಿ (ಮತ್ತು ಹಿಮೋಗ್ಲೋಬಿನ್ ≥ 12.5 g/dL) ಇದೆಯೇ?',
    expectedYes: true,
    failReasonEn: 'Minimum weight of 45 kg is required for safe whole-blood donation.',
    failReasonKn: 'ಸುರಕ್ಷಿತ ರಕ್ತದಾನಕ್ಕಾಗಿ ಕನಿಷ್ಠ 45 ಕೆಜಿ ತೂಕ ಅಗತ್ಯ.',
  },
  {
    id: 'gap90',
    questionEn: 'Has it been at least 90 days (3 months) since your last blood donation?',
    questionKn: 'ನಿಮ್ಮ ಕೊನೆಯ ರಕ್ತದಾನದಿಂದ ಕನಿಷ್ಠ 90 ದಿನಗಳು (3 ತಿಂಗಳು) ಕಳೆದಿವೆಯೇ?',
    expectedYes: true,
    failReasonEn: 'A mandatory 90-day recovery gap is required between donations.',
    failReasonKn: 'ಎರಡು ರಕ್ತದಾನಗಳ ನಡುವೆ ಕಡ್ಡಾಯ 90 ದಿನಗಳ ಅಂತರವಿರಬೇಕು.',
  },
  {
    id: 'mysuru',
    questionEn: 'Do you live, study, or work within Mysuru District (570xxx–571xxx)?',
    questionKn: 'ನೀವು ಮೈಸೂರು ಜಿಲ್ಲೆಯ (570xxx–571xxx) ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದೀರಾ?',
    expectedYes: true,
    failReasonEn: 'BloodConnect currently serves hospitals strictly inside Mysuru District.',
    failReasonKn: 'BloodConnect ಪ್ರಸ್ತುತ ಮೈಸೂರು ಜಿಲ್ಲೆಯ ಆಸ್ಪತ್ರೆಗಳಿಗೆ ಮಾತ್ರ ಸೇವೆ ನೀಡುತ್ತದೆ.',
  },
  {
    id: 'illness',
    questionEn: 'Have you had fever, antibiotics, or major dental surgery in the last 14 days?',
    questionKn: 'ಕಳೆದ 14 ದಿನಗಳಲ್ಲಿ ಜ್ವರ, ಆಂಟಿಬಯೋಟಿಕ್ಸ್ ಅಥವಾ ದಂತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಆಗಿದೆಯೇ?',
    expectedYes: false,
    failReasonEn: 'Wait at least 14 days after recovery or antibiotics before donating.',
    failReasonKn: 'ಗುಣಮುಖರಾದ ನಂತರ ಅಥವಾ ಆಂಟಿಬಯೋಟಿಕ್ಸ್ ನಿಲ್ಲಿಸಿದ 14 ದಿನಗಳ ನಂತರ ದಾನ ಮಾಡಿ.',
  },
  {
    id: 'tattoo',
    questionEn: 'Have you gotten a tattoo, piercing, or blood transfusion in the past 6 months?',
    questionKn: 'ಕಳೆದ 6 ತಿಂಗಳಲ್ಲಿ ಟ್ಯಾಟೂ, ಪಿಯರ್ಸಿಂಗ್ ಅಥವಾ ರಕ್ತ ವರ್ಗಾವಣೆ ಮಾಡಿಸಿದ್ದೀರಾ?',
    expectedYes: false,
    failReasonEn: 'A 6-month deferral period applies after tattoos, piercings, or transfusions.',
    failReasonKn: 'ಟ್ಯಾಟೂ ಅಥವಾ ಪಿಯರ್ಸಿಂಗ್ ನಂತರ 6 ತಿಂಗಳು ಕಾಯಬೇಕು.',
  },
];

export function EligibilityQuiz() {
  const language = useBloodStore((s) => s.language);
  const setPage = useBloodStore((s) => s.setPage);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const failedReasons = QUIZ_QUESTIONS.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] !== q.expectedYes
  );
  const isEligible = allAnswered && failedReasons.length === 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            {language === 'en'
              ? 'Mysuru Donor Eligibility Quick Check'
              : 'ಮೈಸೂರು ರಕ್ತದಾನಿ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ'}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {language === 'en'
              ? 'Answer all 6 questions to verify NBTC & 90-day gap compliance.'
              : 'NBTC ಮತ್ತು 90 ದಿನಗಳ ನಿಯಮವನ್ನು ಪರಿಶೀಲಿಸಲು ಎಲ್ಲಾ 6 ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
            {answeredCount}/{QUIZ_QUESTIONS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{language === 'en' ? 'Reset' : 'ಮರುಹೊಂದಿಸಿ'}</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {QUIZ_QUESTIONS.map((q, index) => {
          const val = answers[q.id];
          return (
            <div
              key={q.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50 sm:flex-row sm:items-center"
            >
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                <span className="font-mono-num mr-2 text-xs text-slate-400">
                  0{index + 1}.
                </span>
                {language === 'en' ? q.questionEn : q.questionKn}
              </p>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: true }))}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    val === true
                      ? 'bg-slate-900 text-white dark:bg-[#e11d48]'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {language === 'en' ? 'Yes' : 'ಹೌದು'}
                </button>
                <button
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: false }))}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    val === false
                      ? 'bg-slate-900 text-white dark:bg-[#e11d48]'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {language === 'en' ? 'No' : 'ಇಲ್ಲ'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {allAnswered && (
        <div
          className={`mt-6 rounded-xl border p-5 ${
            isEligible
              ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
              : 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30'
          }`}
        >
          {isEligible ? (
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <p className="font-display text-base font-bold text-emerald-950 dark:text-emerald-200">
                    {language === 'en'
                      ? 'You are eligible to donate blood in Mysuru'
                      : 'ಮೈಸೂರಿನಲ್ಲಿ ರಕ್ತದಾನ ಮಾಡಲು ನೀವು ಅರ್ಹರಾಗಿದ್ದೀರಿ'}
                  </p>
                  <p className="mt-0.5 text-sm text-emerald-800 dark:text-emerald-300">
                    {language === 'en'
                      ? 'Final hemoglobin and blood pressure screening happens at the hospital blood centre.'
                      : 'ಅಂತಿಮ ಹಿಮೋಗ್ಲೋಬಿನ್ ಮತ್ತು ಬಿಪಿ ತಪಾಸಣೆ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ನಡೆಯುತ್ತದೆ.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPage('become-donor')}
                className="shrink-0 rounded-xl bg-[#e11d48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 cursor-pointer"
              >
                {language === 'en' ? 'Complete Registration' : 'ನೋಂದಣಿ ಪೂರ್ಣಗೊಳಿಸಿ'}
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="font-display text-base font-bold text-amber-950 dark:text-amber-200">
                  {language === 'en'
                    ? 'Temporary Deferral Recommended'
                    : 'ತಾತ್ಕಾಲಿಕವಾಗಿ ರಕ್ತದಾನ ಮುಂದೂಡುವುದು ಸೂಕ್ತ'}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-amber-900 dark:text-amber-300">
                  {failedReasons.map((r) => (
                    <li key={r.id}>{language === 'en' ? r.failReasonEn : r.failReasonKn}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

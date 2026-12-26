import { motion } from 'motion/react';
import { ArrowRight, HeartHandshake, Siren } from 'lucide-react';
import { BloodGroupFlipGrid } from '../components/BloodGroupFlipGrid';
import { EligibilityQuiz } from '../components/EligibilityQuiz';
import { HeroBloodScene } from '../components/HeroBloodScene';
import { ImpactCounters } from '../components/ImpactCounters';
import { MysuruTalukMap } from '../components/MysuruTalukMap';
import { RequestCard } from '../components/RequestCard';
import { TRANSLATIONS } from '../i18n/translations';
import { useBloodStore } from '../store/useBloodStore';

export function HomePage() {
  const language = useBloodStore((s) => s.language);
  const requests = useBloodStore((s) => s.requests);
  const setPage = useBloodStore((s) => s.setPage);
  const setSosModalOpen = useBloodStore((s) => s.setSosModalOpen);
  const t = TRANSLATIONS[language];

  const activeRequests = requests.filter((r) => r.status === 'active').slice(0, 3);

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Split */}
      <section className="pt-4 lg:pt-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wide text-[#e11d48]">
              {t.hero.regionTag}
            </p>
            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-100"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {t.hero.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setPage('find-donors')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#e11d48] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setPage('become-donor')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <HeartHandshake className="h-4 w-4 text-[#e11d48]" />
                <span>{t.hero.secondaryCta}</span>
              </button>

              <button
                type="button"
                onClick={() => setSosModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm font-semibold text-[#e11d48] transition-colors hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Siren className="h-4 w-4" />
                <span>{t.nav.sosCta}</span>
              </button>
            </div>

            <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
              {t.hero.voluntaryNotice}
            </p>
          </motion.div>

          {/* 3D Glossy Blood Drop & Floating Red Blood Cells */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-rose-50/40 to-slate-100 p-2 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-rose-950/20 dark:to-slate-950">
              <HeroBloodScene />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated District Impact Counters */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t.sections.impactTitle}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Mysuru District · Voluntary Network
          </span>
        </div>
        <ImpactCounters />
      </motion.section>

      {/* 3D Flip Blood Group Cards */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t.sections.bloodGroupsTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {t.sections.bloodGroupsDesc}
          </p>
        </div>
        <BloodGroupFlipGrid />
      </motion.section>

      {/* Stylized Mysuru District Map */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t.sections.mapTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {t.sections.mapDesc}
          </p>
        </div>
        <MysuruTalukMap />
      </motion.section>

      {/* Live Emergency Feed Preview */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {t.sections.liveSosTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {t.sections.liveSosDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPage('emergency-feed')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e11d48] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.sections.viewAllSos}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {activeRequests.map((req) => (
            <RequestCard key={req.id} request={req} />
          ))}
        </div>
      </motion.section>

      {/* Eligibility Quick Quiz */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-6 max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t.sections.quizTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {t.sections.quizDesc}
          </p>
        </div>
        <EligibilityQuiz />
      </motion.section>
    </div>
  );
}

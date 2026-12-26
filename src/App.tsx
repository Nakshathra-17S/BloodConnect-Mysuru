import { useEffect, useState } from 'react';
import { Moon, Sun, Languages, ChevronDown, Menu, X, Siren } from 'lucide-react';
import { EmergencySOSModal } from './components/EmergencySOSModal';
import { LoadingScreen } from './components/LoadingScreen';
import { TRANSLATIONS } from './i18n/translations';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { AwarenessPage } from './pages/AwarenessPage';
import { BecomeDonorPage } from './pages/BecomeDonorPage';
import { ContactPage } from './pages/ContactPage';
import { EmergencyFeedPage } from './pages/EmergencyFeedPage';
import { FindDonorsPage } from './pages/FindDonorsPage';
import { HomePage } from './pages/HomePage';
import { RequestBloodPage } from './pages/RequestBloodPage';
import { useBloodStore } from './store/useBloodStore';
import type { PageId } from './types/blood';

export default function App() {
  const currentPage = useBloodStore((s) => s.currentPage);
  const language = useBloodStore((s) => s.language);
  const darkMode = useBloodStore((s) => s.darkMode);
  const setPage = useBloodStore((s) => s.setPage);
  const toggleLanguage = useBloodStore((s) => s.toggleLanguage);
  const toggleDarkMode = useBloodStore((s) => s.toggleDarkMode);
  const setSosModalOpen = useBloodStore((s) => s.setSosModalOpen);

  const [loadingDone, setLoadingDone] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const navigate = (page: PageId) => {
    setPage(page);
    setMoreOpen(false);
    setMobileMenuOpen(false);
  };

  const primaryNav: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'find-donors', label: t.nav.findDonors },
    { id: 'emergency-feed', label: t.nav.emergencyFeed },
    { id: 'become-donor', label: t.nav.becomeDonor },
    { id: 'awareness', label: t.nav.awareness },
  ];

  const secondaryNav: { id: PageId; label: string }[] = [
    { id: 'request-blood', label: t.nav.requestBlood },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
    { id: 'admin', label: t.nav.admin },
  ];

  const allPages = [...primaryNav, ...secondaryNav];

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 transition-colors dark:bg-[#0B0D11] dark:text-slate-100">
      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}

      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8F9FA]/95 backdrop-blur-sm dark:border-slate-800/80 dark:bg-[#0B0D11]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single clean wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Blood<span className="text-[#e11d48]">Connect</span>
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {primaryNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                  currentPage === item.id
                    ? 'text-[#e11d48] font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                  secondaryNav.some((s) => s.id === currentPage)
                    ? 'text-[#e11d48] font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{t.nav.more}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {moreOpen && (
                <div
                  onMouseLeave={() => setMoreOpen(false)}
                  className="absolute right-0 top-9 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  {secondaryNav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                        currentPage === item.id
                          ? 'bg-rose-50 font-semibold text-[#e11d48] dark:bg-rose-950/50'
                          : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSosModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#e11d48] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-rose-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Siren className="h-3.5 w-3.5" />
              <span>{t.nav.sosCta}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {allPages.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-medium cursor-pointer ${
                    currentPage === item.id
                      ? 'bg-rose-50 text-[#e11d48] font-semibold dark:bg-rose-950/50'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Page Utility Toolbar (English/Kannada & Light/Dark Mode + Voluntary Rule) */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t.common.mysuruOnlyRule} · {t.common.voluntaryBanner}
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch between English and Kannada"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[#e11d48]" />
            <span>{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {darkMode ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span>{t.common.lightMode}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" />
                <span>{t.common.darkMode}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'find-donors' && <FindDonorsPage />}
        {currentPage === 'request-blood' && <RequestBloodPage />}
        {currentPage === 'become-donor' && <BecomeDonorPage />}
        {currentPage === 'emergency-feed' && <EmergencyFeedPage />}
        {currentPage === 'awareness' && <AwarenessPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'admin' && <AdminPage />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-sm">
              <p className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
                Blood<span className="text-[#e11d48]">Connect</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Voluntary blood donor network exclusively for Mysuru District, Karnataka (Pincodes
                570xxx–571xxx). Voluntary donation only — no payment, fees, or commercial exchange.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-xs sm:grid-cols-3">
              {allPages.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate(p.id)}
                  className="text-left font-medium text-slate-600 hover:text-[#e11d48] dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
            <span>© {new Date().getFullYear()} BloodConnect Mysuru · Voluntary Service</span>
            <span>Phone numbers masked until donor acceptance · 90-day donation gap enforced</span>
          </div>
        </div>
      </footer>

      <EmergencySOSModal />
    </div>
  );
}

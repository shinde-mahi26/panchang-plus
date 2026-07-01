import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAppStore } from './stores/appStore'
import { BottomNav } from './components/BottomNav'
import { Today } from './pages/Today'
import { CalendarPage } from './pages/CalendarPage'
import { FestivalsPage } from './pages/FestivalsPage'
import { MuhuratPage } from './pages/MuhuratPage'
import { MorePage } from './pages/MorePage'
import { OnboardingFlow } from './onboarding/OnboardingFlow'
import { PalmReadingPage } from './pages/PalmReadingPage'
import clsx from 'clsx'

const PAGES: Record<string, React.ComponentType> = {
  today:     Today,
  calendar:  CalendarPage,
  festivals: FestivalsPage,
  muhurat:   MuhuratPage,
  more:      MorePage,
}

const PAGE_TITLES: Record<string, string> = {
  today:     'Today • आज',
  calendar:  'Calendar • दिनदर्शिका',
  festivals: 'Festivals • त्योहार',
  muhurat:   'Muhurat • मुहूर्त',
  more:      'Settings • सेटिंग्स',
}

export default function App() {
  const { activeTab, darkMode, hasOnboarded, setHasOnboarded, setActiveTab } = useAppStore()
  const PageComponent = PAGES[activeTab] ?? Today

  // Restore onboarded state from localStorage on first mount
  useEffect(() => {
    if (localStorage.getItem('panchang_onboarded') === '1') {
      setHasOnboarded(true)
    }
  }, [setHasOnboarded])

  // Show onboarding until the user completes it
  if (!hasOnboarded) return <OnboardingFlow />

  // Palm reading is a full-screen overlay page (always dark)
  if (activeTab === 'palm') {
    return (
      <div className="h-dvh w-full flex items-stretch justify-center bg-black">
        <div className="relative flex flex-col w-full max-w-md h-full overflow-hidden bg-indigo-950
                        sm:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_32px_80px_rgba(0,0,0,0.8)]">
          <PalmReadingPage onBack={() => setActiveTab('today')} />
        </div>
      </div>
    )
  }

  return (
    /* Outer shell — fills the viewport; warm stone on desktop sides for light theme */
    <div className={clsx(
      'h-dvh w-full flex items-stretch justify-center',
      darkMode ? 'bg-black' : 'bg-stone-100',
    )}>
      {/* Phone container — max-w-md, full height, column layout */}
      <div className={clsx(
        'relative flex flex-col w-full max-w-md h-full overflow-hidden',
        darkMode ? 'bg-indigo-950' : 'bg-cream',
        /* phone border — white rim on dark, warm shadow on light */
        darkMode
          ? 'sm:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_32px_80px_rgba(0,0,0,0.8)]'
          : 'sm:shadow-[0_0_0_1px_rgba(200,150,60,0.18),0_24px_60px_rgba(180,100,20,0.12)]',
      )}>

        {/* ── Dark mode decorative background ── */}
        {darkMode && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-saffron-600/8 blur-3xl" />
            <div className="absolute bottom-20 right-0 w-64 h-64 rounded-full bg-maroon-700/10 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='1'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '40px 40px',
              }}
            />
          </div>
        )}

        {/* ── Vedic Sunrise light mode decorative background ── */}
        {!darkMode && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {/* Soft saffron glow at the top */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-64 rounded-full bg-saffron-200/60 blur-3xl" />
            {/* Warm amber bloom top-right */}
            <div className="absolute top-8 -right-16 w-56 h-56 rounded-full bg-amber-100/80 blur-2xl" />
            {/* Gold warmth bottom-left */}
            <div className="absolute bottom-40 -left-16 w-48 h-48 rounded-full bg-orange-100/50 blur-2xl" />
            {/* Subtle warm dot texture */}
            <div className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='36' height='36' viewBox='0 0 36 36' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='18' cy='18' r='1.2' fill='%23C07800'/%3E%3C/svg%3E")`,
                backgroundSize: '36px 36px',
              }}
            />
          </div>
        )}

        {/* iOS safe-area top */}
        <div className="shrink-0 z-10" style={{ height: 'env(safe-area-inset-top, 0px)' }} />

        {/* ── Sticky header ── */}
        <header className={clsx(
          'relative z-40 shrink-0 flex items-center justify-between px-4 py-3',
          darkMode
            ? 'bg-indigo-950/80 backdrop-blur-xl border-b border-white/5'
            : 'bg-cream/80 backdrop-blur-xl border-b border-amber-200/60',
        )}>
          <div className="flex items-center gap-2">
            <span className="text-xl">🕉️</span>
            <span className={clsx('font-bold text-base', darkMode ? 'text-white' : 'text-gray-900')}>
              Panchang<span className="text-saffron-400">+</span>
            </span>
          </div>
          <span className={clsx(
            'text-xs font-medium',
            darkMode ? 'text-white/30' : 'text-amber-700/60',
          )}>
            {PAGE_TITLES[activeTab]?.split('•')[1]?.trim() ?? ''}
          </span>
        </header>

        {/* Scrollable content */}
        <main className="relative z-10 flex-1 overflow-y-auto scrollbar-none">
          <div className="px-4 pt-4 pb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              >
                <PageComponent />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Bottom nav */}
        <BottomNav />
      </div>
    </div>
  )
}

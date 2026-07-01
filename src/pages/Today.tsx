import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { computePanchang } from '../lib/panchang'
import { useAppStore } from '../stores/appStore'
import { VibeCard } from '../components/VibeCard'
import { PanchangGrid } from '../components/PanchangGrid'
import { MoodMuhurat } from '../components/MoodMuhurat'
import { StreakRow } from '../components/StreakRow'
import { LocationBanner } from '../components/LocationBanner'
import { RashiHoroscope } from '../components/RashiHoroscope'
import clsx from 'clsx'

function PalmReadingCard() {
  const { setActiveTab } = useAppStore()
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={() => setActiveTab('palm')}
      className="w-full relative overflow-hidden rounded-2xl border border-amber-400/25 bg-gradient-to-r from-amber-900/30 to-indigo-900/40 p-4 text-left"
    >
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-amber-400/15 blur-2xl pointer-events-none" />
      <div className="relative flex items-center gap-3">
        <motion.div
          animate={{ rotate: [0,8,-8,0], scale: [1,1.08,1] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="text-4xl shrink-0"
        >🖐️</motion.div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-white font-bold text-sm">Hasta Rekha</p>
            <span className="text-[9px] bg-amber-400/25 text-amber-300 px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wide">New</span>
          </div>
          <p className="text-white/40 text-xs mt-0.5">Vedic palm reading — scan your hand in seconds</p>
        </div>
        <svg viewBox="0 0 16 16" className="w-4 h-4 text-amber-400/60 shrink-0" fill="none">
          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
    </motion.button>
  )
}

export function Today() {
  const { prefs, darkMode } = useAppStore()
  const { language: lang, location } = prefs

  const today = useMemo(() => new Date(), [])

  const panchang = useMemo(() => {
    if (!location) return null
    try { return computePanchang(today, location) }
    catch { return null }
  }, [today, location])

  if (!location) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3 px-8 text-center">
        <MapPin size={32} className="text-saffron-400" />
        <p className={clsx('font-medium', darkMode ? 'text-white' : 'text-gray-900')}>
          Enable location to get accurate Panchang for your city
        </p>
      </div>
    )
  }

  if (!panchang) {
    return <div className="text-center py-8 text-white/50">Loading…</div>
  }

  const greetingHour = today.getHours()
  const greeting = greetingHour < 12 ? '🌅 Good Morning' : greetingHour < 17 ? '☀️ Good Afternoon' : '🌙 Good Evening'

  return (
    <div className="flex flex-col gap-4">
      {/* Location permission banner */}
      <LocationBanner darkMode={darkMode} />

      {/* Greeting row — compact, no redundant app name */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <p className={clsx('text-sm font-medium', darkMode ? 'text-white/60' : 'text-gray-500')}>{greeting}</p>
        <div className={clsx(
          'flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-xl',
          darkMode ? 'bg-white/10 text-white/60' : 'bg-black/6 text-gray-500',
        )}>
          <MapPin size={11} />
          {location.city}
        </div>
      </motion.div>

      {/* Daily Vibe Card — hero, full width */}
      <VibeCard panchang={panchang} lang={lang} />

      {/* Rashi daily horoscope */}
      <RashiHoroscope
        rashi={prefs.rashi ?? 0}
        nakshatra={panchang.nakshatra.name}
        darkMode={darkMode}
      />

      {/* Palm Reading CTA */}
      <PalmReadingCard />

      {/* Streak Row */}
      <StreakRow darkMode={darkMode} />

      {/* Mood × Muhurat */}
      <MoodMuhurat choghadiya={panchang.choghadiya} lang={lang} darkMode={darkMode} />

      {/* Full Panchang */}
      <div>
        <h2 className={clsx(
          'text-sm font-semibold mb-3 flex items-center gap-2',
          darkMode ? 'text-white/60' : 'text-gray-500',
        )}>
          <span className="text-base">📿</span>
          Full Panchang
        </h2>
        <PanchangGrid panchang={panchang} lang={lang} darkMode={darkMode} />
      </div>
    </div>
  )
}

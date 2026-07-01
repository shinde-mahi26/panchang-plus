import { motion } from 'framer-motion'
import clsx from 'clsx'
import { useAppStore } from '../stores/appStore'

interface Props { onNext: () => void }

const FEATURES = [
  { emoji: '📿', title: 'Real Panchang',    sub: 'Tithi, Nakshatra, Yoga — calculated live for your location' },
  { emoji: '🎯', title: 'Mood × Muhurat',  sub: 'Best time today for study, travel, business & more' },
  { emoji: '🪔', title: 'Festival Stories', sub: 'Katha, rituals, mantras & recipes for every celebration' },
  { emoji: '🔥', title: 'Spiritual Streaks', sub: 'Track prayer, fasting & gratitude — Duolingo-style' },
]

export function WelcomeScreen({ onNext }: Props) {
  const { darkMode } = useAppStore()

  return (
    <div className={clsx('flex flex-col h-full overflow-hidden', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
      <div className="flex flex-col px-5 pt-4 pb-3 min-h-full">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-3"
        >
          <p className={clsx('text-xs font-semibold tracking-widest uppercase mb-1.5', darkMode ? 'text-saffron-400' : 'text-saffron-600')}>
            Welcome to
          </p>
          <h1 className={clsx('text-[2.35rem] max-[380px]:text-[2rem] font-bold leading-[1.05]', darkMode ? 'text-white' : 'text-gray-900')}>
            Your spiritual<br />
            <span className="text-transparent bg-clip-text bg-saffron-gradient">co-pilot</span>
          </h1>
          <p className={clsx('text-xs mt-2 leading-relaxed', darkMode ? 'text-white/50' : 'text-gray-500')}>
            Where ancient Vedic wisdom meets your home screen — designed for Gen Z and millennial India.
          </p>
        </motion.div>

        {/* Feature pills */}
        <div className="flex flex-col gap-2">
          {FEATURES.map(({ emoji, title, sub }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              className={clsx(
                'flex items-center gap-3 rounded-2xl px-3 py-2 border min-h-[64px]',
                darkMode ? 'bg-white/5 border-white/8' : 'bg-white border-black/8 shadow-sm',
              )}
            >
              <div className="w-9 h-9 rounded-xl bg-saffron-400/15 flex items-center justify-center text-lg shrink-0">
                {emoji}
              </div>
              <div>
                <p className={clsx('font-semibold text-sm', darkMode ? 'text-white' : 'text-gray-900')}>{title}</p>
                <p className={clsx('text-[11px] mt-0.5 leading-snug', darkMode ? 'text-white/40' : 'text-gray-500')}>{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Spacer pushes button down on tall screens */}
        <div className="flex-1 min-h-4" />

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="mt-3 w-full py-3.5 rounded-2xl bg-saffron-gradient text-white font-bold text-base shadow-saffron-glow"
        >
          Get Started 🙏
        </motion.button>

        <p className={clsx('text-center text-[11px] mt-2', darkMode ? 'text-white/20' : 'text-gray-400')}>
          Free forever • No ads • Privacy-first
        </p>
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface Props { onEnter: () => void }

// Floating particle
function Particle({ delay, x, y, size, emoji }: { delay: number; x: number; y: number; size: number; emoji: string }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, top: `${y}%`, fontSize: size }}
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1, 0.8], y: [20, -20, -40, -60] }}
      transition={{ duration: 3.5, delay, repeat: Infinity, repeatDelay: Math.random() * 3 + 2 }}
    >
      {emoji}
    </motion.div>
  )
}

const PARTICLES = [
  { emoji: '🪔', x: 10, y: 60, size: 20, delay: 0 },
  { emoji: '🌸', x: 85, y: 55, size: 16, delay: 0.4 },
  { emoji: '✨', x: 20, y: 40, size: 14, delay: 0.8 },
  { emoji: '🕉️', x: 75, y: 70, size: 18, delay: 1.2 },
  { emoji: '🌺', x: 50, y: 75, size: 15, delay: 0.6 },
  { emoji: '⭐', x: 5,  y: 30, size: 13, delay: 1.5 },
  { emoji: '💫', x: 90, y: 35, size: 15, delay: 0.2 },
  { emoji: '🪷', x: 35, y: 65, size: 16, delay: 1.0 },
]

const PERKS = [
  { emoji: '📿', text: 'Real-time Panchang for your city' },
  { emoji: '🎯', text: 'Personalised Muhurat windows' },
  { emoji: '🪔', text: 'Festival stories & samagri lists' },
  { emoji: '🔥', text: 'Streak tracking — prayer, fast, gratitude' },
]

export function CompleteScreen({ onEnter }: Props) {
  const autoRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Auto-advance after 5 seconds if user doesn't tap
  useEffect(() => {
    autoRef.current = setTimeout(onEnter, 8000)
    return () => { if (autoRef.current) clearTimeout(autoRef.current) }
  }, [onEnter])

  return (
    <div className="relative flex flex-col h-full bg-cream overflow-hidden">
      {/* Radial glow backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(251,146,60,0.20)_0%,transparent_65%)]" />
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-56 rounded-full bg-saffron-200/50 blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-cream to-transparent" />
      </div>

      {/* Floating particles */}
      {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 pt-8 pb-4 text-center">

        {/* Animated OM */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="mb-6"
        >
          <div className="relative w-28 h-28 flex items-center justify-center">
            {/* Pulsing rings */}
            {[1, 2, 3].map(n => (
              <motion.div
                key={n}
                className="absolute inset-0 rounded-full border border-saffron-400/30"
                animate={{ scale: [1, 1.4 + n * 0.15], opacity: [0.6, 0] }}
                transition={{ duration: 2, delay: n * 0.4, repeat: Infinity, ease: 'easeOut' }}
              />
            ))}
            {/* Core circle */}
            <div className="w-24 h-24 rounded-full bg-saffron-400/15 border border-saffron-400/40 flex items-center justify-center">
              <span className="text-5xl">🕉️</span>
            </div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-gray-900 text-4xl font-bold leading-tight mb-2">
            Welcome to
            <br />
            <span className="text-transparent bg-clip-text bg-saffron-gradient">Panchang+</span>
          </h2>
          <p className="text-gray-500 text-base">
            Your spiritual co-pilot is ready 🙏
          </p>
        </motion.div>

        {/* Perk chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="w-full mt-8 space-y-2"
        >
          {PERKS.map(({ emoji, text }, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="flex items-center gap-3 bg-white border border-black/8 rounded-xl px-3 py-2.5 shadow-sm"
            >
              <span className="text-lg">{emoji}</span>
              <p className="text-gray-700 text-sm font-medium">{text}</p>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1, type: 'spring' }}
                className="ml-auto w-4 h-4 rounded-full bg-green-500/80 flex items-center justify-center"
              >
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA */}
      <div className="relative z-10 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] shrink-0">
        <motion.button
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            if (autoRef.current) clearTimeout(autoRef.current)
            onEnter()
          }}
          className="w-full py-4 rounded-2xl bg-saffron-gradient text-white font-bold text-lg shadow-saffron-glow"
        >
          Enter the temple 🙏
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="text-center text-gray-400 text-xs mt-3"
        >
          Jai Shri Ram • Har Har Mahadev • Jai Mata Di
        </motion.p>
      </div>
    </div>
  )
}

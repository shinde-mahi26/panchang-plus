import { useEffect } from 'react'
import { motion } from 'framer-motion'

interface Props { onDone: () => void }

export function SplashScreen({ onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="flex flex-col items-center justify-center h-full bg-indigo-950 relative overflow-hidden">
      {/* animated mandala rings */}
      {[120, 200, 290, 390].map((size, i) => (
        <motion.div key={i}
          className="absolute rounded-full border border-saffron-400/10"
          style={{ width: size, height: size }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      {/* OM symbol */}
      <motion.div
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 mb-6"
      >
        <div className="w-28 h-28 rounded-[32px] bg-gradient-to-br from-saffron-400 to-maroon-600 flex items-center justify-center shadow-saffron-glow">
          <span className="text-white text-6xl font-devanagari leading-none">ॐ</span>
        </div>
      </motion.div>

      {/* App name */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="relative z-10 text-center"
      >
        <h1 className="text-white text-4xl font-bold tracking-tight">
          Panchang<span className="text-saffron-400">+</span>
        </h1>
        <p className="text-white/40 text-sm mt-2 font-devanagari tracking-wider">
          पंचांग, पुनः कल्पित।
        </p>
      </motion.div>

      {/* Loading dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-16 flex gap-1.5"
      >
        {[0, 1, 2].map(i => (
          <motion.div key={i}
            className="w-1.5 h-1.5 rounded-full bg-saffron-400/60"
            animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </motion.div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'
import { useAppStore } from '../stores/appStore'
import clsx from 'clsx'

interface Props { darkMode: boolean }

const STREAKS = [
  { key: 'prayer'    as const, emoji: '🙏', label: 'Prayer',    labelHi: 'प्रार्थना' },
  { key: 'fasting'   as const, emoji: '🌿', label: 'Fasting',   labelHi: 'उपवास' },
  { key: 'gratitude' as const, emoji: '💛', label: 'Gratitude', labelHi: 'कृतज्ञता' },
]

export function StreakRow({ darkMode }: Props) {
  const { prefs, incrementStreak } = useAppStore()
  const { streaks } = prefs
  const today = new Date().toISOString().split('T')[0]
  const alreadyLogged = streaks.lastUpdated === today

  return (
    <div className={clsx(
      'rounded-3xl border p-4',
      darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8'
    )}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Flame size={18} className="text-orange-400" />
          <h3 className={clsx('font-bold text-sm', darkMode ? 'text-white' : 'text-gray-900')}>
            Daily Streaks
          </h3>
        </div>
        {!alreadyLogged && (
          <span className="text-xs text-saffron-400 animate-pulse">Log today</span>
        )}
      </div>

      <div className="flex gap-2">
        {STREAKS.map(({ key, emoji, label }) => {
          const count = streaks[key]
          const isHigh = count >= 7
          return (
            <motion.button
              key={key}
              whileTap={{ scale: 0.9 }}
              onClick={() => !alreadyLogged && incrementStreak(key)}
              disabled={alreadyLogged}
              className={clsx(
                'flex-1 rounded-2xl py-3 px-2 flex flex-col items-center gap-1 border transition-all',
                darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8',
                !alreadyLogged && 'cursor-pointer hover:bg-saffron-400/10 hover:border-saffron-400/30'
              )}
            >
              <span className="text-xl">{emoji}</span>
              <div className="flex items-center gap-0.5">
                <Flame size={12} className={isHigh ? 'text-orange-400' : 'text-gray-500'} />
                <span className={clsx(
                  'text-lg font-bold tabular-nums',
                  isHigh ? 'text-orange-400' : darkMode ? 'text-white/80' : 'text-gray-700'
                )}>
                  {count}
                </span>
              </div>
              <span className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-black/40')}>{label}</span>
              {count >= 7 && (
                <span className="text-xs bg-orange-500/20 text-orange-300 px-1.5 py-0.5 rounded-md">
                  {count >= 30 ? '🏆' : count >= 14 ? '🔥' : '⭐'}
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

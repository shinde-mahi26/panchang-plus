import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import type { Choghadiya } from '../types'
import type { Language } from '../types'
import clsx from 'clsx'

interface Props { choghadiya: Choghadiya[]; lang: Language; darkMode: boolean }

const ACTIVITIES = [
  { id: 'study',       emoji: '📚', label: 'Study',          labelHi: 'पढ़ाई',       target: 'good' as const },
  { id: 'business',    emoji: '💼', label: 'Business',       labelHi: 'व्यवसाय',     target: 'good' as const },
  { id: 'travel',      emoji: '✈️', label: 'Travel',         labelHi: 'यात्रा',      target: 'neutral' as const },
  { id: 'meditation',  emoji: '🧘', label: 'Meditation',     labelHi: 'ध्यान',       target: 'good' as const },
  { id: 'social',      emoji: '📱', label: 'Post on Social', labelHi: 'सोशल पोस्ट', target: 'good' as const },
  { id: 'talk',        emoji: '💬', label: 'Tough Talk',     labelHi: 'कठिन बातचीत', target: 'neutral' as const },
  { id: 'workout',     emoji: '💪', label: 'Workout',        labelHi: 'व्यायाम',    target: 'neutral' as const },
  { id: 'venture',     emoji: '🚀', label: 'New Venture',    labelHi: 'नया काम',    target: 'good' as const },
]

export function MoodMuhurat({ choghadiya, lang, darkMode }: Props) {
  const [selected, setSelected] = useState<string | null>(null)

  const getBestWindow = (actId: string) => {
    const act = ACTIVITIES.find(a => a.id === actId)
    if (!act) return null
    const now = new Date()
    // Find next good choghadiya period (prefer upcoming > current)
    const upcoming = choghadiya.filter(c => c.end > now && c.quality === act.target)
    if (upcoming.length === 0) {
      const any = choghadiya.filter(c => c.quality === act.target)
      return any[0] || choghadiya[0]
    }
    const current = upcoming.find(c => c.start <= now)
    return current ?? upcoming[0]
  }

  const selectedAct = ACTIVITIES.find(a => a.id === selected)
  const bestWindow  = selected ? getBestWindow(selected) : null

  const card = clsx(
    'rounded-2xl border',
    darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8'
  )

  return (
    <div className={clsx('rounded-3xl border overflow-hidden',
      darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8'
    )}>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">🎯</span>
          <h3 className={clsx('font-bold text-base', darkMode ? 'text-white' : 'text-gray-900')}>
            Mood × Muhurat
          </h3>
          <span className={clsx('text-xs px-2 py-0.5 rounded-full ml-auto',
            darkMode ? 'bg-white/10 text-white/60' : 'bg-black/10 text-black/60'
          )}>
            Choghadiya-based
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 mb-3">
          {ACTIVITIES.map(act => (
            <motion.button
              key={act.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelected(selected === act.id ? null : act.id)}
              className={clsx(
                'rounded-xl py-2 px-1 flex flex-col items-center gap-1 border transition-all',
                selected === act.id
                  ? 'bg-saffron-400/20 border-saffron-400/50'
                  : darkMode
                    ? 'bg-white/5 border-white/10 hover:bg-white/10'
                    : 'bg-black/3 border-black/8 hover:bg-black/6'
              )}
            >
              <span className="text-lg">{act.emoji}</span>
              <span className={clsx('text-[10px] font-medium text-center leading-tight',
                selected === act.id ? 'text-saffron-300' : darkMode ? 'text-white/60' : 'text-black/60'
              )}>
                {lang === 'hi' ? act.labelHi : act.label}
              </span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {bestWindow && selectedAct && (
            <motion.div
              key={selected}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={clsx(
                'rounded-2xl p-3 border',
                bestWindow.quality === 'good'
                  ? 'bg-green-500/15 border-green-500/25'
                  : 'bg-amber-500/15 border-amber-500/25'
              )}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{selectedAct.emoji}</span>
                <div>
                  <p className={clsx('text-sm font-semibold', darkMode ? 'text-white' : 'text-gray-900')}>
                    Best window for {selectedAct.label}
                  </p>
                  <p className={clsx('text-xs',
                    bestWindow.quality === 'good' ? 'text-green-400' : 'text-amber-400'
                  )}>
                    {bestWindow.name} choghadiya • {bestWindow.activity}
                  </p>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl px-3 py-2 mt-2 text-center">
                <p className={clsx('text-xl font-bold font-mono', darkMode ? 'text-white' : 'text-gray-900')}>
                  {format(bestWindow.start, 'h:mm a')} – {format(bestWindow.end, 'h:mm a')}
                </p>
                {bestWindow.start > new Date() ? (
                  <p className={clsx('text-xs mt-0.5', darkMode ? 'text-white/50' : 'text-black/50')}>
                    Starts in {Math.round((bestWindow.start.getTime() - Date.now()) / 60000)} minutes
                  </p>
                ) : (
                  <p className="text-xs mt-0.5 text-green-400">● Active now</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, BellOff } from 'lucide-react'
import clsx from 'clsx'
import { useAppStore } from '../stores/appStore'

interface NotifPrefs {
  festivals: boolean
  dailyPanchang: boolean
  rahuKaal: boolean
  auspiciousTimes: boolean
  streakReminder: boolean
  morningVibe: boolean
}

interface Props { onNext: (prefs: NotifPrefs) => void }

const NOTIF_OPTIONS: {
  key: keyof NotifPrefs
  emoji: string
  title: string
  desc: string
  recommended?: boolean
}[] = [
  {
    key: 'morningVibe',
    emoji: '🌅',
    title: 'Daily Vibe Card',
    desc: 'Your spiritual snapshot every morning at 7 AM',
    recommended: true,
  },
  {
    key: 'festivals',
    emoji: '🎉',
    title: 'Festival Alerts',
    desc: 'Day-before reminders for upcoming festivals & fasts',
    recommended: true,
  },
  {
    key: 'dailyPanchang',
    emoji: '📿',
    title: 'Panchang Summary',
    desc: 'Tithi, Nakshatra & auspicious times at sunrise',
  },
  {
    key: 'rahuKaal',
    emoji: '⚠️',
    title: 'Rahu Kaal Warning',
    desc: '10 minutes before Rahu Kaal starts for your city',
  },
  {
    key: 'auspiciousTimes',
    emoji: '✨',
    title: 'Best Muhurat',
    desc: 'Notify when an excellent Choghadiya window opens',
  },
  {
    key: 'streakReminder',
    emoji: '🔥',
    title: 'Streak Reminder',
    desc: 'Gentle evening nudge to log prayer, fast or gratitude',
  },
]

function Toggle({ on, onToggle, darkMode }: { on: boolean; onToggle: () => void; darkMode: boolean }) {
  return (
    <button
      onClick={onToggle}
      className={clsx(
        'relative w-11 h-6 rounded-full transition-colors shrink-0',
        on ? 'bg-saffron-400' : darkMode ? 'bg-white/15' : 'bg-gray-200',
      )}
    >
      <motion.div
        animate={{ x: on ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
      />
    </button>
  )
}

export function NotificationsScreen({ onNext }: Props) {
  const { darkMode } = useAppStore()
  const [prefs, setPrefs] = useState<NotifPrefs>({
    festivals: true,
    dailyPanchang: false,
    rahuKaal: true,
    auspiciousTimes: false,
    streakReminder: true,
    morningVibe: true,
  })

  const toggle = (key: keyof NotifPrefs) =>
    setPrefs(p => ({ ...p, [key]: !p[key] }))

  const enabledCount = Object.values(prefs).filter(Boolean).length

  const enableAll = () =>
    setPrefs({ festivals: true, dailyPanchang: true, rahuKaal: true, auspiciousTimes: true, streakReminder: true, morningVibe: true })

  return (
    <div className={clsx('flex flex-col h-full overflow-y-auto', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
    <div className="flex flex-col px-6 pt-5 pb-6 min-h-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="shrink-0">
        <div className="w-12 h-12 rounded-2xl bg-saffron-400/15 flex items-center justify-center text-2xl mb-4">🔔</div>
        <h2 className={clsx('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>Stay in tune</h2>
        <p className={clsx('text-sm mb-4', darkMode ? 'text-white/40' : 'text-gray-500')}>
          Choose what we gently nudge you about. No spam, promise. 🙏
        </p>
      </motion.div>

      {/* Enable all banner */}
      {enabledCount < 6 && (
        <motion.button
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
          onClick={enableAll}
          className="flex items-center gap-2 bg-saffron-400/10 border border-saffron-400/25 rounded-xl px-3 py-2.5 mb-4 w-full text-left"
        >
          <Bell size={15} className="text-saffron-400" />
          <div>
            <p className="text-saffron-500 text-xs font-semibold">Enable all notifications</p>
            <p className={clsx('text-[11px]', darkMode ? 'text-white/30' : 'text-gray-400')}>
              Stay fully connected to your spiritual practice
            </p>
          </div>
        </motion.button>
      )}

      <div className="flex flex-col gap-2 mb-3">
        {NOTIF_OPTIONS.map(({ key, emoji, title, desc, recommended }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 + i * 0.05 }}
            className={clsx(
              'flex items-center gap-3 rounded-2xl p-3.5 border transition-all',
              prefs[key]
                ? darkMode ? 'bg-white/8 border-white/12' : 'bg-white border-black/8 shadow-sm'
                : darkMode ? 'bg-white/3 border-white/5' : 'bg-black/3 border-black/5',
            )}
          >
            <span className="text-2xl shrink-0">{emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className={clsx(
                  'text-sm font-semibold',
                  prefs[key] ? (darkMode ? 'text-white' : 'text-gray-900') : darkMode ? 'text-white/50' : 'text-gray-400',
                )}>
                  {title}
                </p>
                {recommended && (
                  <span className="text-[9px] bg-saffron-400/20 text-saffron-500 px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wide">
                    Rec
                  </span>
                )}
              </div>
              <p className={clsx(
                'text-xs mt-0.5',
                prefs[key] ? (darkMode ? 'text-white/40' : 'text-gray-500') : darkMode ? 'text-white/20' : 'text-gray-400',
              )}>
                {desc}
              </p>
            </div>
            <Toggle on={prefs[key]} onToggle={() => toggle(key)} darkMode={darkMode} />
          </motion.div>
        ))}
      </div>

      {/* Status summary */}
      <motion.div
        key={enabledCount}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="flex items-center gap-2 mb-3"
      >
        {enabledCount > 0
          ? <Bell size={13} className="text-saffron-400" />
          : <BellOff size={13} className={darkMode ? 'text-white/30' : 'text-gray-400'} />
        }
        <p className={clsx(
          'text-xs',
          enabledCount > 0 ? 'text-saffron-500' : darkMode ? 'text-white/25' : 'text-gray-400',
        )}>
          {enabledCount === 0
            ? 'No notifications enabled'
            : `${enabledCount} of 6 notification${enabledCount > 1 ? 's' : ''} enabled`
          }
        </p>
      </motion.div>

      <div className="flex-1 min-h-4" />

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        onClick={() => onNext(prefs)}
        className="w-full py-4 rounded-2xl bg-saffron-gradient text-white font-bold text-base shadow-saffron-glow"
        whileTap={{ scale: 0.97 }}
      >
        {enabledCount > 0 ? 'Done — let\'s go! 🙏' : 'Skip for now'}
      </motion.button>
    </div>
    </div>
  )
}

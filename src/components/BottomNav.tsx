import { Home, Calendar, Star, Clock, MoreHorizontal } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppStore } from '../stores/appStore'
import { t } from '../lib/i18n'
import clsx from 'clsx'

const TABS = [
  { id: 'today',     icon: Home,          key: 'today' },
  { id: 'calendar',  icon: Calendar,       key: 'calendar' },
  { id: 'festivals', icon: Star,           key: 'festivals' },
  { id: 'muhurat',   icon: Clock,          key: 'muhurat' },
  { id: 'more',      icon: MoreHorizontal, key: 'more' },
]

export function BottomNav() {
  const { activeTab, setActiveTab, prefs, darkMode } = useAppStore()
  const lang = prefs.language

  return (
    <nav
      className={clsx(
        'shrink-0 z-40',
        /* glassmorphism tab bar */
        darkMode
          ? 'bg-[#0D0020]/80 border-t border-white/[0.08] shadow-[0_-8px_32px_rgba(0,0,0,0.5)]'
          : 'bg-white/85 border-t border-black/[0.06] shadow-[0_-4px_24px_rgba(0,0,0,0.08)]',
        'backdrop-blur-2xl',
      )}
    >
      <div
        className="flex items-center justify-around px-1"
        style={{ paddingTop: '10px', paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}
      >
        {TABS.map(({ id, icon: Icon, key }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex flex-col items-center gap-[3px] min-w-0 flex-1 py-0.5 rounded-xl"
            >
              <motion.div
                animate={{ scale: active ? 1.18 : 1, y: active ? -3 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                className="relative flex items-center justify-center"
              >
                {/* active pill glow */}
                {active && (
                  <motion.div
                    layoutId="tab-glow"
                    className="absolute inset-0 -m-2.5 rounded-2xl bg-saffron-400/15"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  size={23}
                  className={clsx(
                    'relative z-10 transition-colors duration-200',
                    active
                      ? 'text-saffron-400'
                      : darkMode ? 'text-white/35' : 'text-gray-400'
                  )}
                  strokeWidth={active ? 2.4 : 1.7}
                />
              </motion.div>

              <motion.span
                animate={{ opacity: active ? 1 : 0.45 }}
                className={clsx(
                  'text-[10px] font-semibold tracking-wide truncate',
                  active
                    ? 'text-saffron-400'
                    : darkMode ? 'text-white/40' : 'text-gray-400'
                )}
              >
                {t(key, lang)}
              </motion.span>

              {/* active dot indicator */}
              {active && (
                <motion.div
                  layoutId="tab-dot"
                  className="w-1 h-1 rounded-full bg-saffron-400 mt-0.5"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { Theme } from '../types'

interface Props { onNext: (theme: Theme) => void }

const THEMES: {
  id: Theme
  name: string
  nameHi: string
  tagline: string
  emoji: string
  light: boolean          // true = light-mode theme
  badge?: string
  preview: { top: string; mid: string; bot: string; border?: string }
}[] = [
  {
    id: 'vedic-sunrise',
    name: 'Vedic Sunrise',
    nameHi: 'वैदिक प्रभात',
    tagline: 'Warm cream & saffron — light, auspicious & readable',
    emoji: '🌅',
    light: true,
    badge: '✦ Recommended',
    preview: { top: '#FFF8E7', mid: '#FF9933', bot: '#FDF0CE', border: 'rgba(0,0,0,0.08)' },
  },
  {
    id: 'midnight',
    name: 'Midnight Mandir',
    nameHi: 'मध्यरात्रि मंदिर',
    tagline: 'Deep indigo & saffron — night mode',
    emoji: '🌙',
    light: false,
    preview: { top: '#312e81', mid: '#f59e0b', bot: '#1e1b4b' },
  },
  {
    id: 'saffron',
    name: 'Saffron Temple',
    nameHi: 'केसरी मंदिर',
    tagline: 'Deep saffron & gold — auspicious energy',
    emoji: '🪔',
    light: false,
    preview: { top: '#431407', mid: '#fb923c', bot: '#7c2d12' },
  },
  {
    id: 'bhakti',
    name: 'Bhakti Rose',
    nameHi: 'भक्ति गुलाबी',
    tagline: 'Deep maroon & rose — devotional warmth',
    emoji: '🌺',
    light: false,
    preview: { top: '#4c0519', mid: '#fb7185', bot: '#881337' },
  },
  {
    id: 'madhubani',
    name: 'Madhubani Art',
    nameHi: 'मधुबनी',
    tagline: 'Earthy neutrals & folk art hues',
    emoji: '🎨',
    light: false,
    preview: { top: '#1c1917', mid: '#eab308', bot: '#292524' },
  },
]

function ThemePreview({ colors }: { colors: { top: string; mid: string; bot: string; border?: string } }) {
  return (
    <div
      className="w-full h-16 rounded-xl overflow-hidden flex flex-col gap-0.5 p-1.5"
      style={{ background: colors.top, outline: colors.border ? `1px solid ${colors.border}` : 'none' }}
    >
      {/* Fake header bar */}
      <div className="flex items-center gap-1">
        <div className="w-2 h-2 rounded-full opacity-70" style={{ background: colors.mid }} />
        <div className="h-1.5 w-10 rounded-full opacity-30" style={{ background: colors.mid }} />
        <div className="ml-auto h-1.5 w-6 rounded-full opacity-20" style={{ background: colors.mid }} />
      </div>
      {/* Fake card */}
      <div className="flex-1 rounded-lg flex items-center gap-1.5 px-1.5"
        style={{ background: colors.bot }}>
        <div className="w-5 h-5 rounded-md flex-shrink-0" style={{ background: colors.mid + '55' }} />
        <div className="flex-1 space-y-0.5">
          <div className="h-1.5 w-14 rounded" style={{ background: colors.mid + '70' }} />
          <div className="h-1 w-9 rounded" style={{ background: colors.mid + '35' }} />
        </div>
        <div className="w-3 h-3 rounded-full" style={{ background: colors.mid + '45' }} />
      </div>
      {/* Fake bottom nav */}
      <div className="flex justify-around py-0.5">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="w-1.5 h-1.5 rounded-full"
            style={{ background: i === 0 ? colors.mid : colors.mid + '28' }} />
        ))}
      </div>
    </div>
  )
}

export function ThemeScreen({ onNext }: Props) {
  // Vedic Sunrise is the recommended default
  const [selected, setSelected] = useState<Theme>('vedic-sunrise')
  const activeTheme = THEMES.find(t => t.id === selected)!

  return (
    <div className="flex flex-col h-full bg-cream overflow-hidden">
    <div className="flex flex-col px-5 pt-4 min-h-full pb-[max(1rem,env(safe-area-inset-bottom))]">

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="shrink-0">
        <p className="text-saffron-600 text-xs font-semibold tracking-widest uppercase mb-1.5">Step 6 of 6</p>
        <h2 className="text-gray-900 text-2xl font-bold mb-1">Pick your vibe</h2>
        <p className="text-gray-500 text-xs mb-3">
          Choose an app theme. You can switch anytime in Settings.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-2.5 mb-3 flex-1 min-h-0 overflow-y-auto pr-0.5 scrollbar-none">
        {THEMES.map((t, i) => {
          const active = selected === t.id
          return (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(t.id)}
              className={`relative flex flex-col gap-2 rounded-2xl p-3 border text-left transition-all ${
                active
                  ? 'border-saffron-400/70 bg-saffron-400/15 ring-1 ring-saffron-400/30'
                  : 'border-black/8 bg-white hover:bg-amber-50 shadow-sm'
              }`}
            >
              {/* Active checkmark */}
              {active && (
                <motion.div
                  layoutId="theme-check"
                  className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-saffron-400 flex items-center justify-center z-10"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <Check size={12} className="text-white" strokeWidth={3} />
                </motion.div>
              )}

              {/* Recommended badge — top-left on the light theme card */}
              {t.badge && !active && (
                <div className="absolute top-2 left-2 bg-amber-100 text-amber-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full z-10 leading-tight">
                  {t.badge}
                </div>
              )}

              {/* Visual preview */}
              <ThemePreview colors={t.preview} />

              <div>
                <div className="flex items-center gap-1 flex-wrap">
                  <p className={`text-xs font-bold leading-tight ${active ? 'text-saffron-600' : 'text-gray-900'}`}>
                    {t.emoji} {t.name}
                  </p>
                  {t.light && (
                    <span className="text-[9px] bg-yellow-100 text-yellow-700 px-1 py-0.5 rounded-full font-semibold uppercase tracking-wide leading-none">
                      Light
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-[10px] mt-0.5 leading-tight">{t.tagline}</p>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Live preview strip */}
      <motion.div
        key={selected}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`shrink-0 border rounded-2xl px-3 py-2.5 flex items-center gap-3 mb-3 ${
          activeTheme.light
            ? 'bg-amber-50 border-amber-200'
            : 'bg-white border-black/8'
        }`}
      >
        <span className="text-2xl">{activeTheme.emoji}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-gray-900 text-sm font-bold">{activeTheme.name}</p>
            {activeTheme.light && (
              <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-semibold">
                Light mode
              </span>
            )}
          </div>
          <p className="text-gray-500 text-xs">{activeTheme.tagline}</p>
        </div>
        {activeTheme.badge && (
          <span className="shrink-0 text-xs bg-saffron-100 text-saffron-700 px-2 py-1 rounded-xl font-semibold">
            ✦ Best
          </span>
        )}
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onNext(selected)}
        className="shrink-0 w-full py-3.5 rounded-2xl font-bold text-base bg-saffron-gradient text-white shadow-saffron-glow mb-1"
      >
        Set this theme →
      </motion.button>
    </div>
    </div>
  )
}

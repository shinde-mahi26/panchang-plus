import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronRight, Volume2 } from 'lucide-react'
import { getUpcomingFestivals } from '../lib/festivals'
import { useAppStore } from '../stores/appStore'
import { FestivalCard } from '../components/FestivalCard'
import type { Festival } from '../types'
import clsx from 'clsx'

const REGION_FILTERS = [
  { id: 'all',         label: 'All',         labelHi: 'सभी',       emoji: '🌏' },
  { id: 'pan-india',   label: 'Pan India',   labelHi: 'सम्पूर्ण', emoji: '🇮🇳' },
  { id: 'maharashtra', label: 'Maharashtra', labelHi: 'महाराष्ट्र', emoji: '🧡' },
  { id: 'south',       label: 'South',       labelHi: 'दक्षिण',   emoji: '🌴' },
  { id: 'north',       label: 'North',       labelHi: 'उत्तर',    emoji: '❄️' },
]

export function FestivalsPage() {
  const { prefs, darkMode } = useAppStore()
  const { language: lang } = prefs
  const [region, setRegion] = useState('all')
  const [detail, setDetail] = useState<Festival | null>(null)
  const [activeSection, setActiveSection] = useState<'katha' | 'rituals' | 'mantra' | 'samagri' | 'food'>('katha')

  const upcoming = useMemo(() => getUpcomingFestivals(new Date(), 180), [])

  const filtered = region === 'all' ? upcoming
    : upcoming.filter(({ festival: f }) => f.regions.includes(region as any))

  const detailName = detail ? (lang === 'hi' ? detail.nameHi : lang === 'mr' ? detail.nameMr : detail.name) : ''

  const SECTIONS = ['katha', 'rituals', 'mantra', 'samagri', 'food'] as const

  return (
    <div className="flex flex-col gap-4">
      {/* Region filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none">
        {REGION_FILTERS.map(({ id, label, emoji }) => (
          <motion.button key={id} whileTap={{ scale: 0.92 }}
            onClick={() => setRegion(id)}
            className={clsx(
              'shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-medium transition-all',
              region === id
                ? 'bg-saffron-400/20 border-saffron-400/50 text-saffron-300'
                : darkMode
                  ? 'bg-white/5 border-white/10 text-white/60'
                  : 'bg-black/3 border-black/8 text-black/60'
            )}
          >
            <span>{emoji}</span> {label}
          </motion.button>
        ))}
      </div>

      {/* Festival list */}
      <div className="flex flex-col gap-2">
        {filtered.length === 0 ? (
          <p className={clsx('text-center py-8', darkMode ? 'text-white/40' : 'text-black/40')}>
            No festivals found for this filter
          </p>
        ) : (
          filtered.map(({ festival: f, date }) => (
            <FestivalCard
              key={f.id}
              festival={f}
              date={date}
              lang={lang}
              darkMode={darkMode}
              compact
              onClick={() => setDetail(f)}
            />
          ))
        )}
      </div>

      {/* Festival detail modal */}
      <AnimatePresence>
        {detail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center"
            onClick={() => setDetail(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              className={clsx(
                'relative w-full max-w-md rounded-t-3xl overflow-hidden max-h-[85vh] flex flex-col',
                darkMode ? 'bg-indigo-950' : 'bg-white'
              )}
            >
              {/* Header */}
              <div
                className="relative h-32 flex items-end p-5 shrink-0"
                style={{ background: `linear-gradient(135deg, ${detail.color}90, ${detail.color}40)` }}
              >
                <div className="absolute top-4 right-4 text-5xl">{detail.emoji}</div>
                <div>
                  <h2 className="text-white text-xl font-bold">{detailName}</h2>
                  <p className="text-white/70 text-sm">{detail.deity}</p>
                </div>
                <button onClick={() => setDetail(null)}
                  className="absolute top-4 left-4 bg-black/30 rounded-xl p-1.5"
                >
                  <X size={16} className="text-white" />
                </button>
              </div>

              {/* Section tabs */}
              <div className={clsx('flex overflow-x-auto gap-1 px-4 py-2 shrink-0 border-b',
                darkMode ? 'border-white/10' : 'border-black/8'
              )}>
                {SECTIONS.map(s => (
                  <button key={s}
                    onClick={() => setActiveSection(s)}
                    className={clsx(
                      'shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-all',
                      activeSection === s
                        ? 'bg-saffron-400/20 text-saffron-300'
                        : darkMode ? 'text-white/50' : 'text-black/50'
                    )}
                  >
                    {s === 'katha' ? '📖 Story' :
                     s === 'rituals' ? '🕯️ Rituals' :
                     s === 'mantra' ? '🔔 Mantra' :
                     s === 'samagri' ? '🧺 Samagri' : '🍛 Food'}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeSection === 'katha' && (
                      <div>
                        <p className={clsx('text-sm leading-relaxed', darkMode ? 'text-white/80' : 'text-gray-800')}>
                          {detail.katha[lang]}
                        </p>
                        <div className={clsx('mt-4 rounded-2xl p-3 border', darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8')}>
                          <p className={clsx('text-xs font-semibold mb-1', darkMode ? 'text-white/60' : 'text-black/60')}>
                            🌟 Did You Know?
                          </p>
                          <p className={clsx('text-sm', darkMode ? 'text-white/70' : 'text-gray-700')}>
                            {detail.culturalNote[lang]}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeSection === 'rituals' && (
                      <div className="flex flex-col gap-2">
                        {(lang === 'hi' ? detail.ritualsHi : detail.rituals).map((r, i) => (
                          <div key={i} className={clsx('flex items-center gap-2 p-3 rounded-xl border',
                            darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8'
                          )}>
                            <span className={clsx('text-saffron-400 font-bold text-sm shrink-0')}>
                              {i + 1}.
                            </span>
                            <p className={clsx('text-sm', darkMode ? 'text-white/80' : 'text-gray-800')}>{r}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeSection === 'mantra' && (
                      <div className="flex flex-col gap-3">
                        {detail.mantras.map((m, i) => (
                          <div key={i} className={clsx('rounded-2xl p-4 border', darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8')}>
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-lg font-devanagari font-semibold text-saffron-400">{m.text}</p>
                              <button className={clsx('p-1.5 rounded-lg shrink-0', darkMode ? 'bg-white/10 text-white/60' : 'bg-black/8 text-black/60')}>
                                <Volume2 size={14} />
                              </button>
                            </div>
                            <p className={clsx('text-xs italic mt-1', darkMode ? 'text-white/50' : 'text-black/50')}>{m.transliteration}</p>
                            <p className={clsx('text-sm mt-1', darkMode ? 'text-white/70' : 'text-gray-700')}>{m.meaning}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeSection === 'samagri' && (
                      <div className="grid grid-cols-2 gap-2">
                        {detail.samagri.map((s, i) => (
                          <div key={i} className={clsx('flex items-center gap-2 p-2.5 rounded-xl border',
                            darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8'
                          )}>
                            <span className="text-saffron-400">◈</span>
                            <p className={clsx('text-sm', darkMode ? 'text-white/80' : 'text-gray-800')}>{s}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeSection === 'food' && (
                      <div className="grid grid-cols-2 gap-2">
                        {detail.foods.map((f, i) => (
                          <div key={i} className={clsx('flex items-center gap-2 p-2.5 rounded-xl border',
                            darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8'
                          )}>
                            <span>🍛</span>
                            <p className={clsx('text-sm', darkMode ? 'text-white/80' : 'text-gray-800')}>{f}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

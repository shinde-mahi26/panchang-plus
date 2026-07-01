import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Clock } from 'lucide-react'
import { format, addDays } from 'date-fns'
import { computePanchang } from '../lib/panchang'
import { useAppStore } from '../stores/appStore'
import { ChoghadiyaTable } from '../components/ChoghadiyaTable'
import clsx from 'clsx'

const MUHURAT_TYPES = [
  { id: 'vehicle',  emoji: '🚗', label: 'Buy a Vehicle',      labelHi: 'वाहन खरीदें' },
  { id: 'business', emoji: '💼', label: 'Start a Business',   labelHi: 'व्यवसाय शुरू करें' },
  { id: 'house',    emoji: '🏠', label: 'Griha Pravesh',      labelHi: 'गृह प्रवेश' },
  { id: 'wedding',  emoji: '💍', label: 'Wedding',            labelHi: 'विवाह' },
  { id: 'naming',   emoji: '👶', label: 'Naming Ceremony',    labelHi: 'नामकरण' },
  { id: 'travel',   emoji: '✈️', label: 'Start a Journey',    labelHi: 'यात्रा प्रारंभ' },
  { id: 'surgery',  emoji: '🏥', label: 'Medical Procedure',  labelHi: 'चिकित्सा' },
  { id: 'contract', emoji: '📝', label: 'Sign a Contract',    labelHi: 'अनुबंध हस्ताक्षर' },
]

// Simplified shubh muhurat finder: look for Shukla paksha, good yoga, good choghadiya
function findAuspiciousWindows(location: NonNullable<ReturnType<typeof useAppStore.getState>['prefs']['location']>, days = 30) {
  const windows = []
  const today = new Date()

  for (let i = 0; i < days && windows.length < 5; i++) {
    const d = addDays(today, i)
    try {
      const pc = computePanchang(d, location)
      // Criteria: Shukla paksha, not inauspicious yoga, good choghadiya available
      if (pc.tithi.paksha === 'shukla'
        && !pc.yoga.inauspicious
        && pc.tithi.number !== 4      // avoid chaturthi for some activities
        && pc.tithi.number !== 14     // avoid chaturdashi
        && pc.vaar.number !== 0       // avoid Sunday for business
      ) {
        const goodChog = pc.choghadiya.find(c => c.quality === 'good' && c.start > new Date())
        windows.push({
          date: d,
          panchang: pc,
          window: goodChog ?? pc.choghadiya[0],
          score: (pc.tithi.number === 5 || pc.tithi.number === 10 || pc.tithi.number === 11) ? 5 : 3
        })
      }
    } catch { /* skip */ }
  }
  return windows
}

export function MuhuratPage() {
  const { prefs, darkMode } = useAppStore()
  const { language: lang, location } = prefs
  const [selected, setSelected] = useState<string | null>(null)
  const [activeView, setActiveView] = useState<'choghadiya' | 'finder'>('choghadiya')

  const todayPanchang = useMemo(() => {
    if (!location) return null
    try { return computePanchang(new Date(), location) }
    catch { return null }
  }, [location])

  const auspiciousWindows = useMemo(() => {
    if (!location || !selected) return []
    return findAuspiciousWindows(location)
  }, [location, selected])

  if (!location) {
    return <div className="py-12 text-center text-white/40">Location required for Muhurat calculations.</div>
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Toggle */}
      <div className={clsx('flex gap-1 p-1 rounded-2xl', darkMode ? 'bg-white/5' : 'bg-black/5')}>
        {(['choghadiya', 'finder'] as const).map(v => (
          <button key={v}
            onClick={() => setActiveView(v)}
            className={clsx(
              'flex-1 py-1.5 rounded-xl text-xs font-medium transition-all',
              activeView === v
                ? 'bg-saffron-400 text-white'
                : darkMode ? 'text-white/50' : 'text-black/50'
            )}
          >
            {v === 'choghadiya' ? '⏰ Choghadiya' : '🔍 Muhurat Finder'}
          </button>
        ))}
      </div>

      {activeView === 'choghadiya' && todayPanchang && (
        <div>
          <div className={clsx('rounded-2xl p-4 mb-4 border flex items-center gap-3',
            darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8'
          )}>
            <Clock size={18} className="text-saffron-400" />
            <div>
              <p className={clsx('text-sm font-semibold', darkMode ? 'text-white' : 'text-gray-900')}>
                Today's Choghadiya
              </p>
              <p className={clsx('text-xs', darkMode ? 'text-white/50' : 'text-black/50')}>
                {format(new Date(), 'EEEE, do MMMM yyyy')}
              </p>
            </div>
          </div>
          <ChoghadiyaTable choghadiya={todayPanchang.choghadiya} lang={lang} darkMode={darkMode} />

          {/* Brahma + Abhijit callout */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {[
              { label: 'Brahma Muhurat', emoji: '🌙', range: todayPanchang.brahmaMuhurat, color: 'indigo' },
              { label: 'Abhijit', emoji: '⭐', range: todayPanchang.abhijitMuhurat, color: 'amber' },
            ].map(({ label, emoji, range, color }) => (
              <motion.div key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={clsx('rounded-2xl p-3 border',
                  color === 'indigo'
                    ? 'bg-indigo-500/10 border-indigo-500/25'
                    : 'bg-amber-500/10 border-amber-500/25'
                )}
              >
                <p className="text-base mb-1">{emoji}</p>
                <p className={clsx('text-xs font-medium', color === 'indigo' ? 'text-indigo-300' : 'text-amber-300')}>{label}</p>
                <p className={clsx('text-xs font-semibold mt-0.5', darkMode ? 'text-white/80' : 'text-gray-800')}>
                  {format(range.start, 'h:mm')}–{format(range.end, 'h:mm a')}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {activeView === 'finder' && (
        <div>
          <p className={clsx('text-sm mb-3', darkMode ? 'text-white/60' : 'text-black/60')}>
            Select what you're planning — I'll find the next 5 auspicious windows.
          </p>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {MUHURAT_TYPES.map(({ id, emoji, label, labelHi }) => (
              <motion.button key={id} whileTap={{ scale: 0.95 }}
                onClick={() => setSelected(selected === id ? null : id)}
                className={clsx(
                  'flex items-center gap-2 p-3 rounded-2xl border text-left transition-all',
                  selected === id
                    ? 'bg-saffron-400/20 border-saffron-400/50'
                    : darkMode
                      ? 'bg-white/5 border-white/10 hover:bg-white/8'
                      : 'bg-black/3 border-black/8 hover:bg-black/6'
                )}
              >
                <span className="text-xl">{emoji}</span>
                <span className={clsx('text-sm font-medium', selected === id ? 'text-saffron-300' : darkMode ? 'text-white/80' : 'text-gray-800')}>
                  {lang === 'hi' ? labelHi : label}
                </span>
              </motion.button>
            ))}
          </div>

          {selected && auspiciousWindows.length > 0 && (
            <div>
              <h3 className={clsx('text-sm font-semibold mb-2', darkMode ? 'text-white/60' : 'text-black/60')}>
                Next 5 Auspicious Windows
              </h3>
              <div className="flex flex-col gap-2">
                {auspiciousWindows.map(({ date, panchang: pc, window: w, score }, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={clsx('rounded-2xl p-4 border', darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8')}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className={clsx('font-semibold text-sm', darkMode ? 'text-white' : 'text-gray-900')}>
                          {format(date, 'EEEE, do MMMM')}
                        </p>
                        <p className={clsx('text-xs mt-0.5', darkMode ? 'text-white/50' : 'text-black/50')}>
                          {pc.tithi.name} • {pc.yoga.name} yoga • {pc.vaar.name}
                        </p>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: score }).map((_, si) => (
                          <span key={si} className="text-yellow-400 text-xs">★</span>
                        ))}
                      </div>
                    </div>
                    {w && (
                      <div className="mt-2 flex items-center gap-2">
                        <span className={clsx('text-xs px-2 py-0.5 rounded-lg font-medium',
                          'bg-green-500/20 text-green-300'
                        )}>
                          {w.name} choghadiya
                        </span>
                        <span className={clsx('text-xs font-mono', darkMode ? 'text-white/60' : 'text-black/60')}>
                          {format(w.start, 'h:mm a')} – {format(w.end, 'h:mm a')}
                        </span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {selected && auspiciousWindows.length === 0 && (
            <div className="text-center py-8">
              <p className={clsx('text-sm', darkMode ? 'text-white/40' : 'text-black/40')}>
                Searching for auspicious windows...
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

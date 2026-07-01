import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import clsx from 'clsx'
import { useAppStore } from '../stores/appStore'

interface Props { onNext: (rashi: number) => void }

const RASHIS = [
  { id: 1,  name: 'Mesha',     nameHi: 'मेष',     symbol: '♈', emoji: '🐏', dates: 'Apr 14 – May 14',  element: 'Fire',  lord: 'Mangal' },
  { id: 2,  name: 'Vrishabha', nameHi: 'वृषभ',    symbol: '♉', emoji: '🐂', dates: 'May 15 – Jun 14',  element: 'Earth', lord: 'Shukra' },
  { id: 3,  name: 'Mithuna',   nameHi: 'मिथुन',   symbol: '♊', emoji: '👫', dates: 'Jun 15 – Jul 15',  element: 'Air',   lord: 'Budha' },
  { id: 4,  name: 'Karka',     nameHi: 'कर्क',    symbol: '♋', emoji: '🦀', dates: 'Jul 16 – Aug 16',  element: 'Water', lord: 'Chandra' },
  { id: 5,  name: 'Simha',     nameHi: 'सिंह',    symbol: '♌', emoji: '🦁', dates: 'Aug 17 – Sep 16',  element: 'Fire',  lord: 'Surya' },
  { id: 6,  name: 'Kanya',     nameHi: 'कन्या',   symbol: '♍', emoji: '👧', dates: 'Sep 17 – Oct 16',  element: 'Earth', lord: 'Budha' },
  { id: 7,  name: 'Tula',      nameHi: 'तुला',    symbol: '♎', emoji: '⚖️', dates: 'Oct 17 – Nov 15',  element: 'Air',   lord: 'Shukra' },
  { id: 8,  name: 'Vrishchik', nameHi: 'वृश्चिक', symbol: '♏', emoji: '🦂', dates: 'Nov 16 – Dec 15',  element: 'Water', lord: 'Mangal' },
  { id: 9,  name: 'Dhanu',     nameHi: 'धनु',     symbol: '♐', emoji: '🏹', dates: 'Dec 16 – Jan 13',  element: 'Fire',  lord: 'Guru' },
  { id: 10, name: 'Makara',    nameHi: 'मकर',     symbol: '♑', emoji: '🐊', dates: 'Jan 14 – Feb 12',  element: 'Earth', lord: 'Shani' },
  { id: 11, name: 'Kumbha',    nameHi: 'कुम्भ',   symbol: '♒', emoji: '🪣', dates: 'Feb 13 – Mar 13',  element: 'Air',   lord: 'Shani' },
  { id: 12, name: 'Meena',     nameHi: 'मीन',     symbol: '♓', emoji: '🐟', dates: 'Mar 14 – Apr 13',  element: 'Water', lord: 'Guru' },
]

const ELEMENT_COLORS: Record<string, string> = {
  Fire:  'text-orange-400',
  Earth: 'text-green-500',
  Air:   'text-sky-400',
  Water: 'text-blue-400',
}

export function RashiScreen({ onNext }: Props) {
  const { darkMode } = useAppStore()
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className={clsx('flex flex-col h-full overflow-y-auto', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
    <div className="flex flex-col px-6 pt-5 pb-6 min-h-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="shrink-0">
        <p className={clsx('text-xs font-semibold tracking-widest uppercase mb-2', darkMode ? 'text-saffron-400/70' : 'text-saffron-600')}>
          Step 4 of 6
        </p>
        <h2 className={clsx('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>Your Rashi</h2>
        <p className={clsx('text-sm mb-4', darkMode ? 'text-white/40' : 'text-gray-500')}>
          We personalise festival alerts & Muhurat tips for your zodiac sign.
        </p>
      </motion.div>

      {/* Rashi grid */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {RASHIS.map((r, i) => {
          const active = selected === r.id
          return (
            <motion.button
              key={r.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 + i * 0.03 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setSelected(r.id)}
              className={clsx(
                'relative flex flex-col items-center gap-1 rounded-2xl py-3 px-2 border transition-all',
                active
                  ? 'bg-saffron-400/20 border-saffron-400/60'
                  : darkMode ? 'bg-white/5 border-white/8 hover:bg-white/8' : 'bg-white border-black/8 hover:bg-amber-50 shadow-sm',
              )}
            >
              {active && (
                <motion.div
                  layoutId="rashi-check"
                  className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-saffron-400 flex items-center justify-center"
                >
                  <Check size={10} className="text-white" strokeWidth={3} />
                </motion.div>
              )}
              <span className="text-2xl">{r.emoji}</span>
              <p className={clsx('text-xs font-bold leading-tight', active ? 'text-saffron-500' : darkMode ? 'text-white' : 'text-gray-900')}>
                {r.name}
              </p>
              <p className={clsx('text-[10px] font-medium', active ? 'text-saffron-400/70' : darkMode ? 'text-white/30' : 'text-gray-400')}>
                {r.nameHi}
              </p>
              <p className={clsx('text-[9px] font-semibold', ELEMENT_COLORS[r.element])}>
                {r.lord}
              </p>
            </motion.button>
          )
        })}
      </div>

      {/* Selected info card */}
      {selected && (() => {
        const r = RASHIS.find(x => x.id === selected)!
        return (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-saffron-400/10 border border-saffron-400/25 rounded-2xl px-4 py-3 flex items-center gap-3 mb-3"
          >
            <span className="text-3xl">{r.emoji}</span>
            <div className="flex-1">
              <p className={clsx('font-bold text-sm', darkMode ? 'text-white' : 'text-gray-900')}>
                {r.name} ({r.nameHi})
              </p>
              <p className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-gray-500')}>
                {r.dates} • Lord: {r.lord}
              </p>
            </div>
            <span className="text-2xl opacity-60">{r.symbol}</span>
          </motion.div>
        )
      })()}

      <div className="flex-1 min-h-4" />

      {/* Not sure option */}
      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        onClick={() => onNext(0)}
        className={clsx('text-sm text-center mb-3', darkMode ? 'text-white/30' : 'text-gray-400')}
      >
        I don't know my Rashi — skip
      </motion.button>

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
        whileTap={{ scale: 0.97 }}
        disabled={!selected}
        onClick={() => selected && onNext(selected)}
        className={clsx(
          'w-full py-4 rounded-2xl font-bold text-base transition-all',
          selected
            ? 'bg-saffron-gradient text-white shadow-saffron-glow'
            : darkMode ? 'bg-white/8 text-white/30 cursor-not-allowed' : 'bg-gray-100 text-gray-400 cursor-not-allowed',
        )}
      >
        Continue →
      </motion.button>
    </div>
    </div>
  )
}

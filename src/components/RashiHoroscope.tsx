import { motion } from 'framer-motion'
import clsx from 'clsx'

interface Props {
  rashi: number
  nakshatra?: string
  darkMode: boolean
}

const RASHIS = [
  { name: 'Mesha',     symbol: '♈', emoji: '🐏', element: 'Fire'  },
  { name: 'Vrishabha', symbol: '♉', emoji: '🐂', element: 'Earth' },
  { name: 'Mithuna',   symbol: '♊', emoji: '👫', element: 'Air'   },
  { name: 'Karka',     symbol: '♋', emoji: '🦀', element: 'Water' },
  { name: 'Simha',     symbol: '♌', emoji: '🦁', element: 'Fire'  },
  { name: 'Kanya',     symbol: '♍', emoji: '👧', element: 'Earth' },
  { name: 'Tula',      symbol: '♎', emoji: '⚖️', element: 'Air'   },
  { name: 'Vrishchik', symbol: '♏', emoji: '🦂', element: 'Water' },
  { name: 'Dhanu',     symbol: '♐', emoji: '🏹', element: 'Fire'  },
  { name: 'Makara',    symbol: '♑', emoji: '🐊', element: 'Earth' },
  { name: 'Kumbha',    symbol: '♒', emoji: '🪣', element: 'Air'   },
  { name: 'Meena',     symbol: '♓', emoji: '🐟', element: 'Water' },
]

// 5 rotating insights per rashi, cycling daily
const INSIGHTS: Record<string, string[]> = {
  Fire:  [
    'Bold moves pay off — your natural fire is amplified today.',
    'Creative energy peaks. Initiate what you\'ve been putting off.',
    'Channel passion wisely; avoid impulsive decisions near evening.',
    'Leadership moments arise. Step forward with confidence.',
    'Today favors courage over caution — trust your inner fire.',
  ],
  Earth: [
    'Steady progress wins. Focus on one task at a time.',
    'Financial clarity emerges — a good day for budgeting or planning.',
    'Ground yourself in routine; small steps compound beautifully.',
    'Practical wisdom is your gift today. Others seek your advice.',
    'Patience yields results. Don\'t rush what\'s already in motion.',
  ],
  Air:   [
    'Communication is your superpower today — speak your truth.',
    'New ideas flow freely. Capture them before they drift away.',
    'Social connections bring unexpected opportunities.',
    'Mental clarity is high — tackle complex problems now.',
    'Listen as much as you speak; insight comes from both.',
  ],
  Water: [
    'Intuition runs deep today. Trust feelings over logic.',
    'Emotional healing is available — forgive and flow forward.',
    'Creativity and imagination are heightened after midday.',
    'Nurture your closest relationships; they nourish your soul.',
    'Quiet reflection reveals what busy days often hide.',
  ],
}

const ELEMENT_COLORS: Record<string, { bg: string; border: string; accent: string }> = {
  Fire:  { bg: 'bg-orange-50',  border: 'border-orange-200/70', accent: 'text-orange-600' },
  Earth: { bg: 'bg-green-50',   border: 'border-green-200/70',  accent: 'text-green-700'  },
  Air:   { bg: 'bg-sky-50',     border: 'border-sky-200/70',    accent: 'text-sky-600'    },
  Water: { bg: 'bg-indigo-50',  border: 'border-indigo-200/70', accent: 'text-indigo-600' },
}

export function RashiHoroscope({ rashi, nakshatra, darkMode }: Props) {
  if (!rashi || rashi < 1 || rashi > 12) return null

  const r = RASHIS[rashi - 1]
  const dayIndex = Math.floor(Date.now() / 86400000)
  const insights = INSIGHTS[r.element]
  const insight = insights[dayIndex % insights.length]
  const colors = ELEMENT_COLORS[r.element]

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className={clsx(
        'rounded-2xl border p-3.5 flex items-start gap-3',
        darkMode
          ? 'bg-white/5 border-white/8'
          : `${colors.bg} ${colors.border}`,
      )}
    >
      <div className="shrink-0 text-2xl leading-none mt-0.5">{r.emoji}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={clsx('text-xs font-bold uppercase tracking-widest', darkMode ? 'text-white/40' : colors.accent)}>
            {r.name} {r.symbol}
          </span>
          {nakshatra && (
            <span className={clsx('text-[10px] px-1.5 py-0.5 rounded-full font-medium', darkMode ? 'bg-white/8 text-white/30' : 'bg-white/70 text-gray-500')}>
              {nakshatra}
            </span>
          )}
        </div>
        <p className={clsx('text-sm leading-snug', darkMode ? 'text-white/75' : 'text-gray-700')}>
          {insight}
        </p>
      </div>
    </motion.div>
  )
}

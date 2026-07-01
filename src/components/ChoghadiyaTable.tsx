import { motion } from 'framer-motion'
import { format } from 'date-fns'
import type { Choghadiya } from '../types'
import type { Language } from '../types'
import { t } from '../lib/i18n'
import clsx from 'clsx'

interface Props {
  choghadiya: Choghadiya[]
  lang: Language
  darkMode: boolean
}

const QUALITY_COLORS = {
  good:    { bg: 'bg-green-500/15',  border: 'border-green-500/25',  text: 'text-green-400',  dot: 'bg-green-400' },
  bad:     { bg: 'bg-red-500/15',    border: 'border-red-500/25',    text: 'text-red-400',    dot: 'bg-red-400' },
  neutral: { bg: 'bg-amber-500/15',  border: 'border-amber-500/25',  text: 'text-amber-400',  dot: 'bg-amber-400' },
}

export function ChoghadiyaTable({ choghadiya, lang, darkMode }: Props) {
  const now = new Date()
  const day   = choghadiya.slice(0, 8)
  const night = choghadiya.slice(8, 16)

  const isCurrent = (c: Choghadiya) => now >= c.start && now <= c.end

  const Row = ({ c, i }: { c: Choghadiya; i: number }) => {
    const q = QUALITY_COLORS[c.quality]
    const current = isCurrent(c)
    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.04 }}
        className={clsx(
          'flex items-center justify-between rounded-xl px-3 py-2 border transition-all',
          q.bg, q.border,
          current && 'ring-1 ring-saffron-400/60 shadow-saffron-glow/30 scale-[1.01]'
        )}
      >
        <div className="flex items-center gap-2">
          <div className={clsx('w-2 h-2 rounded-full shrink-0', q.dot)} />
          <div>
            <span className={clsx('text-sm font-semibold', darkMode ? 'text-white' : 'text-gray-900')}>
              {c.name}
            </span>
            {current && (
              <span className="ml-2 text-xs bg-saffron-400/20 text-saffron-300 px-1.5 py-0.5 rounded-md font-medium">
                Now
              </span>
            )}
            <p className={clsx('text-xs mt-0.5', q.text)}>{c.activity}</p>
          </div>
        </div>
        <p className={clsx('text-xs font-mono shrink-0', darkMode ? 'text-white/60' : 'text-black/50')}>
          {format(c.start, 'h:mm')}–{format(c.end, 'h:mm a')}
        </p>
      </motion.div>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <p className={clsx('text-xs font-medium uppercase tracking-wider mb-2 flex items-center gap-1',
          darkMode ? 'text-white/40' : 'text-black/40'
        )}>
          ☀️ Day Choghadiya
        </p>
        <div className="flex flex-col gap-1.5">
          {day.map((c, i) => <Row key={i} c={c} i={i} />)}
        </div>
      </div>
      <div>
        <p className={clsx('text-xs font-medium uppercase tracking-wider mb-2 flex items-center gap-1',
          darkMode ? 'text-white/40' : 'text-black/40'
        )}>
          🌙 Night Choghadiya
        </p>
        <div className="flex flex-col gap-1.5">
          {night.map((c, i) => <Row key={i} c={c} i={i} />)}
        </div>
      </div>
    </div>
  )
}

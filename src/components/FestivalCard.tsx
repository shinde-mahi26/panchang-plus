import { motion } from 'framer-motion'
import { format } from 'date-fns'
import type { Festival } from '../types'
import type { Language } from '../types'
import clsx from 'clsx'

interface Props {
  festival: Festival
  date?: Date
  lang: Language
  darkMode: boolean
  onClick?: () => void
  compact?: boolean
}

export function FestivalCard({ festival, date, lang, darkMode, onClick, compact }: Props) {
  const name = lang === 'hi' ? festival.nameHi : lang === 'mr' ? festival.nameMr : festival.name
  const importance = festival.importance

  if (compact) {
    return (
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onClick}
        className={clsx(
          'w-full flex items-center gap-3 rounded-2xl p-3 border text-left transition-all',
          darkMode ? 'bg-white/5 border-white/10 hover:bg-white/8' : 'bg-black/3 border-black/8 hover:bg-black/6'
        )}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl shrink-0"
          style={{ backgroundColor: festival.color + '25', border: `1px solid ${festival.color}40` }}
        >
          {festival.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className={clsx('font-semibold text-sm truncate', darkMode ? 'text-white' : 'text-gray-900')}>{name}</p>
          {date && <p className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-black/40')}>{format(date, 'do MMMM')}</p>}
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          {importance === 'major' && (
            <span className="text-xs bg-saffron-400/20 text-saffron-300 px-1.5 py-0.5 rounded-md">Major</span>
          )}
          <span className="text-xs" style={{ color: festival.color }}>→</span>
        </div>
      </motion.button>
    )
  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={clsx(
        'w-full rounded-3xl overflow-hidden border text-left',
        darkMode ? 'border-white/10' : 'border-black/8'
      )}
    >
      {/* Hero gradient */}
      <div
        className="h-24 relative flex items-end p-4"
        style={{ background: `linear-gradient(135deg, ${festival.color}80 0%, ${festival.color}30 100%)` }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle at 70% 30%, ${festival.color} 0%, transparent 60%)` }}
        />
        <div className="absolute top-3 right-3 text-4xl">{festival.emoji}</div>
        {date && (
          <span className={clsx('text-xs font-medium px-2 py-1 rounded-lg', darkMode ? 'bg-black/40 text-white/80' : 'bg-white/60 text-black/80')}>
            {format(date, 'do MMM')}
          </span>
        )}
      </div>

      {/* Content */}
      <div className={clsx('p-4', darkMode ? 'bg-white/5' : 'bg-white')}>
        <h3 className={clsx('text-base font-bold', darkMode ? 'text-white' : 'text-gray-900')}>{name}</h3>
        <p className={clsx('text-sm mt-1 line-clamp-2', darkMode ? 'text-white/60' : 'text-black/60')}>
          {festival.katha[lang]}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs px-2 py-0.5 rounded-full border" style={{ color: festival.color, borderColor: festival.color + '50' }}>
            {festival.deity}
          </span>
          {festival.regions.map(r => (
            <span key={r} className={clsx('text-xs px-2 py-0.5 rounded-full', darkMode ? 'bg-white/10 text-white/50' : 'bg-black/8 text-black/50')}>
              {r}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  )
}

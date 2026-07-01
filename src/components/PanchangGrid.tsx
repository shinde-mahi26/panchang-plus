import { motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { format } from 'date-fns'
import type { PanchangData } from '../types'
import type { Language } from '../types'
import { t } from '../lib/i18n'
import clsx from 'clsx'

interface Props {
  panchang: PanchangData
  lang: Language
  darkMode: boolean
}

interface RowData {
  labelKey: string
  value: string
  sub?: string
  badge?: string
  badgeColor?: string
  icon?: string
  warning?: boolean
}

function fmt(d: Date) { return format(d, 'h:mm a') }
function fmtRange(start: Date, end: Date) { return `${fmt(start)} – ${fmt(end)}` }

export function PanchangGrid({ panchang, lang, darkMode }: Props) {
  const { tithi, nakshatra, yoga, karana, vaar, sunTimes, rahuKaal, yamaganda, gulika, abhijitMuhurat, brahmaMuhurat, masa, vikramSamvat, shakaSamvat, ayanamsa } = panchang

  const rows: RowData[] = [
    {
      labelKey: 'tithi',
      value: tithi.name,
      sub: `${tithi.paksha === 'shukla' ? '☀️ Shukla' : '🌑 Krishna'} Paksha • Deity: ${tithi.deity}`,
      badge: `#${tithi.number}`,
      badgeColor: tithi.paksha === 'shukla' ? 'bg-amber-500/20 text-amber-300' : 'bg-purple-500/20 text-purple-300',
      icon: tithi.paksha === 'shukla' ? '🌕' : '🌑',
    },
    {
      labelKey: 'nakshatra',
      value: nakshatra.name,
      sub: `Pada ${nakshatra.pada} • ${nakshatra.symbol} ${nakshatra.deity}`,
      badge: `#${nakshatra.number}`,
      badgeColor: 'bg-blue-500/20 text-blue-300',
      icon: nakshatra.symbol,
    },
    {
      labelKey: 'yoga',
      value: yoga.name,
      sub: yoga.inauspicious ? '⚠️ Inauspicious yoga' : '✅ Neutral/Good yoga',
      badge: yoga.inauspicious ? 'Avoid' : 'OK',
      badgeColor: yoga.inauspicious ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300',
      icon: yoga.inauspicious ? '⚠️' : '🌿',
      warning: yoga.inauspicious,
    },
    {
      labelKey: 'karana',
      value: karana.name,
      sub: karana.type === 'chara' ? 'Movable karana' : 'Fixed karana',
      icon: '◐',
    },
    {
      labelKey: 'vaar',
      value: vaar.name,
      sub: `Lord: ${vaar.lord}`,
      icon: '☀️',
    },
    {
      labelKey: 'sunrise',
      value: fmt(sunTimes.sunrise),
      icon: '🌅',
    },
    {
      labelKey: 'sunset',
      value: fmt(sunTimes.sunset),
      icon: '🌇',
    },
    {
      labelKey: 'moonrise',
      value: sunTimes.moonrise ? fmt(sunTimes.moonrise) : '—',
      icon: '🌙',
    },
    {
      labelKey: 'moonset',
      value: sunTimes.moonset ? fmt(sunTimes.moonset) : '—',
      icon: '🌑',
    },
    {
      labelKey: 'brahma',
      value: fmtRange(brahmaMuhurat.start, brahmaMuhurat.end),
      sub: 'Best time for spiritual practice',
      icon: '🕐',
      badge: 'Sacred',
      badgeColor: 'bg-indigo-500/20 text-indigo-300',
    },
    {
      labelKey: 'abhijit',
      value: fmtRange(abhijitMuhurat.start, abhijitMuhurat.end),
      sub: 'Auspicious mid-day window',
      icon: '⭐',
      badge: 'Shubh',
      badgeColor: 'bg-green-500/20 text-green-300',
    },
    {
      labelKey: 'rahuKaal',
      value: fmtRange(rahuKaal.start, rahuKaal.end),
      sub: 'Avoid important work during this time',
      icon: '🚫',
      badge: 'Avoid',
      badgeColor: 'bg-red-500/20 text-red-300',
      warning: true,
    },
    {
      labelKey: 'yamaganda',
      value: fmtRange(yamaganda.start, yamaganda.end),
      sub: 'Inauspicious period',
      icon: '⚠️',
      badge: 'Caution',
      badgeColor: 'bg-orange-500/20 text-orange-300',
    },
    {
      labelKey: 'gulika',
      value: fmtRange(gulika.start, gulika.end),
      sub: 'Malefic period of Saturn',
      icon: '🪐',
    },
  ]

  const cellBase = clsx(
    'rounded-2xl p-3 border transition-all',
    darkMode
      ? 'bg-white/5 border-white/8 hover:bg-white/8'
      : 'bg-black/3 border-black/8 hover:bg-black/5'
  )

  return (
    <div>
      {/* Triple date header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={clsx('rounded-2xl p-4 mb-4 border', darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8')}
      >
        <div className="flex justify-around text-center">
          <div>
            <p className={clsx('text-xs font-medium', darkMode ? 'text-white/40' : 'text-black/40')}>{t('samvat', lang)}</p>
            <p className={clsx('text-lg font-bold font-devanagari', darkMode ? 'text-saffron-400' : 'text-saffron-600')}>{vikramSamvat}</p>
          </div>
          <div className={clsx('w-px', darkMode ? 'bg-white/10' : 'bg-black/10')} />
          <div>
            <p className={clsx('text-xs font-medium', darkMode ? 'text-white/40' : 'text-black/40')}>{t('shaka', lang)}</p>
            <p className={clsx('text-lg font-bold', darkMode ? 'text-white/80' : 'text-gray-800')}>{shakaSamvat}</p>
          </div>
          <div className={clsx('w-px', darkMode ? 'bg-white/10' : 'bg-black/10')} />
          <div>
            <p className={clsx('text-xs font-medium', darkMode ? 'text-white/40' : 'text-black/40')}>Gregorian</p>
            <p className={clsx('text-lg font-bold', darkMode ? 'text-white/80' : 'text-gray-800')}>{format(panchang.date, 'yyyy')}</p>
          </div>
        </div>
        <div className="mt-2 text-center">
          <p className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-black/40')}>
            {masa} Masa • Ayanamsa {ayanamsa.toFixed(4)}°
          </p>
        </div>
      </motion.div>

      {/* Main grid */}
      <div className="grid grid-cols-2 gap-2">
        {rows.map((row, i) => (
          <motion.div
            key={row.labelKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            className={clsx(
              cellBase,
              row.warning && 'border-red-500/20',
              i === 0 && 'col-span-2',   // Tithi spans full width
              i === 1 && 'col-span-2',   // Nakshatra spans full width
            )}
          >
            <div className="flex items-start justify-between gap-1">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  {row.icon && <span className="text-base leading-none">{row.icon}</span>}
                  <p className={clsx('text-xs font-medium uppercase tracking-wider', darkMode ? 'text-white/40' : 'text-black/40')}>
                    {t(row.labelKey, lang)}
                  </p>
                  {row.warning && <AlertTriangle size={10} className="text-red-400" />}
                </div>
                <p className={clsx('font-semibold text-sm leading-tight truncate', darkMode ? 'text-white' : 'text-gray-900')}>
                  {row.value}
                </p>
                {row.sub && (
                  <p className={clsx('text-xs mt-0.5 leading-tight', darkMode ? 'text-white/40' : 'text-black/40')}>
                    {row.sub}
                  </p>
                )}
              </div>
              {row.badge && (
                <span className={clsx('text-xs px-1.5 py-0.5 rounded-lg font-medium shrink-0', row.badgeColor)}>
                  {row.badge}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

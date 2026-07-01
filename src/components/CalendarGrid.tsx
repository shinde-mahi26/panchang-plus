import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay } from 'date-fns'
import type { GeoLocation, Language } from '../types'
import { computePanchang } from '../lib/panchang'
import { getFestivalsForDate } from '../lib/festivals'
import { t } from '../lib/i18n'
import clsx from 'clsx'

interface Props {
  location: GeoLocation
  lang: Language
  darkMode: boolean
  onDaySelect: (date: Date) => void
}

// darkMode kept in Props for API compatibility — calendar always uses light styling
export function CalendarGrid({ location, lang, onDaySelect }: Props) {
  const [viewDate, setViewDate] = useState(() => new Date())
  const today = useMemo(() => new Date(), [])
  const [selectedDay, setSelectedDay] = useState<Date | null>(() => today)

  const days = useMemo(() => {
    const start = startOfMonth(viewDate)
    const end   = endOfMonth(viewDate)
    return eachDayOfInterval({ start, end })
  }, [viewDate])

  const firstDow = getDay(startOfMonth(viewDate))

  // Cache panchang for the month (expensive, so we do it once per month)
  const panchangMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof computePanchang>>()
    for (const d of days) {
      try {
        map.set(d.toDateString(), computePanchang(d, location))
      } catch { /* skip */ }
    }
    return map
  }, [days, location])

  // Group days into week rows for inline expansion
  const weeks = useMemo(() => {
    const cells: (Date | null)[] = [
      ...Array(firstDow).fill(null),
      ...days,
    ]
    const rows: (Date | null)[][] = []
    for (let i = 0; i < cells.length; i += 7) {
      const row = [...cells.slice(i, i + 7)]
      while (row.length < 7) row.push(null)
      rows.push(row)
    }
    return rows
  }, [days, firstDow])

  const weekdays  = t('weekdays', lang).split(',')
  const months    = t('months', lang).split(',')
  const monthName = months[viewDate.getMonth()]

  const prevMonth = () => {
    setSelectedDay(null)
    const d = new Date(viewDate); d.setMonth(d.getMonth() - 1); setViewDate(d)
  }
  const nextMonth = () => {
    setSelectedDay(null)
    const d = new Date(viewDate); d.setMonth(d.getMonth() + 1); setViewDate(d)
  }

  const handleDayClick = (day: Date) => {
    if (selectedDay && isSameDay(day, selectedDay)) {
      setSelectedDay(null)
    } else {
      setSelectedDay(day)
      onDaySelect(day)
    }
  }

  const selectedPc        = selectedDay ? panchangMap.get(selectedDay.toDateString()) ?? null : null
  const selectedFestivals = selectedDay ? getFestivalsForDate(selectedDay) : []

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-amber-100 overflow-hidden">

      {/* ── Month navigation ── */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3 bg-gradient-to-b from-amber-50 to-white border-b border-amber-100/70">
        <motion.button whileTap={{ scale: 0.9 }} onClick={prevMonth}
          className="p-2 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-700"
        >
          <ChevronLeft size={18} />
        </motion.button>

        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-900">
            {monthName} {viewDate.getFullYear()}
          </h2>
          <p className="text-xs text-amber-600/70">
            VS {panchangMap.values().next().value?.vikramSamvat ?? '—'}
          </p>
        </div>

        <motion.button whileTap={{ scale: 0.9 }} onClick={nextMonth}
          className="p-2 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-700"
        >
          <ChevronRight size={18} />
        </motion.button>
      </div>

      <div className="px-3 pb-4">

        {/* ── Weekday labels ── */}
        <div className="grid grid-cols-7 mt-3 mb-1">
          {weekdays.map((wd, i) => (
            <div key={i} className={clsx(
              'text-center py-1 text-xs font-semibold',
              i === 0 ? 'text-red-500' : i === 6 ? 'text-blue-500' : 'text-gray-400',
            )}>
              {wd}
            </div>
          ))}
        </div>

        {/* ── Week rows with inline expansion ── */}
        {weeks.map((week, wi) => {
          const hasSelected = !!(selectedDay && week.some(d => d && isSameDay(d, selectedDay)))

          return (
            <div key={wi}>
              {/* Week row */}
              <div className="grid grid-cols-7 gap-0.5 mb-0.5">
                {week.map((day, di) => {
                  if (!day) return <div key={di} />

                  const pc         = panchangMap.get(day.toDateString())
                  const festivals  = getFestivalsForDate(day)
                  const isToday    = isSameDay(day, today)
                  const isSelected = !!(selectedDay && isSameDay(day, selectedDay))
                  const isSun      = getDay(day) === 0
                  const isSat      = getDay(day) === 6
                  const tithiNum   = pc?.tithi.number ?? 0
                  const isEkadashi = tithiNum === 11 || tithiNum === 26
                  const isPurnima  = tithiNum === 15
                  const isAmavasya = tithiNum === 30

                  return (
                    <motion.button
                      key={di}
                      whileTap={{ scale: 0.88 }}
                      onClick={() => handleDayClick(day)}
                      className={clsx(
                        'relative flex flex-col items-center py-1.5 rounded-xl border transition-all',
                        isSelected
                          ? 'bg-amber-500 border-amber-600 shadow-sm'
                          : isToday
                            ? 'bg-amber-100 border-amber-400/70'
                            : 'bg-amber-50/60 border-amber-100/60 hover:bg-amber-100 hover:border-amber-200',
                      )}
                    >
                      <span className={clsx(
                        'text-sm font-semibold leading-none',
                        isSelected ? 'text-white' :
                        isToday    ? 'text-amber-700 font-bold' :
                        isSun      ? 'text-red-500' :
                        isSat      ? 'text-blue-500' :
                        'text-gray-800',
                      )}>
                        {day.getDate()}
                      </span>

                      {/* Tithi number */}
                      {pc && (
                        <span className={clsx('text-[9px] font-medium mt-0.5',
                          isSelected
                            ? 'text-amber-100'
                            : pc.tithi.paksha === 'shukla'
                              ? 'text-amber-500'
                              : 'text-purple-500',
                        )}>
                          {tithiNum === 15 ? 'P' : tithiNum === 30 ? 'A' : tithiNum}
                        </span>
                      )}

                      {/* Festival dots */}
                      {festivals.length > 0 && (
                        <div className="flex gap-0.5 mt-0.5">
                          {festivals.slice(0, 3).map((f, fi) => (
                            <div key={fi} className="w-1 h-1 rounded-full" style={{ backgroundColor: f.color }} />
                          ))}
                        </div>
                      )}

                      {/* Special day markers */}
                      {isEkadashi && <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-violet-500 rounded-full" />}
                      {isPurnima  && <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-yellow-400 rounded-full" />}
                      {isAmavasya && <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gray-400  rounded-full" />}
                    </motion.button>
                  )
                })}
              </div>

              {/* ── Inline expansion panel ── */}
              <AnimatePresence>
                {hasSelected && selectedDay && selectedPc && (
                  <motion.div
                    key={`expand-${wi}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 mb-1 mt-0.5">

                      {/* Header */}
                      <div className="flex items-start justify-between mb-2.5">
                        <div>
                          <h3 className="font-bold text-gray-900 text-sm leading-tight">
                            {format(selectedDay, 'EEEE, do MMMM')}
                          </h3>
                          <p className="text-amber-600 text-xs mt-0.5">
                            {selectedPc.tithi.name} •{' '}
                            {selectedPc.paksha === 'shukla' ? '☀️ Shukla' : '🌑 Krishna'} Paksha
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedDay(null)}
                          className="w-6 h-6 flex items-center justify-center rounded-lg bg-amber-100 border border-amber-200 shrink-0 mt-0.5"
                        >
                          <X size={11} className="text-amber-700" />
                        </button>
                      </div>

                      {/* Festival chips */}
                      {selectedFestivals.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          {selectedFestivals.map(f => (
                            <span key={f.id}
                              className="inline-flex items-center gap-1 text-xs bg-orange-100 border border-orange-200 text-orange-800 rounded-full px-2 py-0.5 font-medium"
                            >
                              {f.emoji} {lang === 'hi' ? f.nameHi : lang === 'mr' ? f.nameMr : f.name}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Tithi / Nakshatra / Yoga */}
                      <div className="grid grid-cols-3 gap-1.5 mb-1.5">
                        {([
                          { icon: '🌕', label: 'Tithi',     value: selectedPc.tithi.name },
                          { icon: '⭐', label: 'Nakshatra', value: selectedPc.nakshatra.name },
                          { icon: '🌿', label: 'Yoga',      value: selectedPc.yoga.name },
                        ] as const).map(({ icon, label, value }) => (
                          <div key={label} className="bg-white border border-amber-100 rounded-xl p-2 text-center">
                            <p className="text-base leading-none mb-1">{icon}</p>
                            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">{label}</p>
                            <p className="text-xs font-semibold text-gray-800 mt-0.5 leading-tight truncate">{value}</p>
                          </div>
                        ))}
                      </div>

                      {/* Sunrise / Sunset / Rahu Kaal */}
                      <div className="grid grid-cols-3 gap-1.5">
                        {([
                          { icon: '🌅', label: 'Sunrise',    value: format(selectedPc.sunTimes.sunrise, 'h:mm a'), warn: false },
                          { icon: '🌇', label: 'Sunset',     value: format(selectedPc.sunTimes.sunset,  'h:mm a'), warn: false },
                          { icon: '🚫', label: 'Rahu Kaal',  value: format(selectedPc.rahuKaal.start,   'h:mm a'), warn: true  },
                        ] as const).map(({ icon, label, value, warn }) => (
                          <div key={label} className={clsx(
                            'border rounded-xl p-2 text-center',
                            warn ? 'bg-red-50 border-red-100' : 'bg-white border-amber-100',
                          )}>
                            <p className="text-base leading-none mb-1">{icon}</p>
                            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">{label}</p>
                            <p className={clsx('text-xs font-semibold mt-0.5 leading-tight',
                              warn ? 'text-red-600' : 'text-gray-800',
                            )}>{value}</p>
                          </div>
                        ))}
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}

        {/* ── Legend ── */}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {[
            { dot: 'bg-violet-500', label: 'Ekadashi' },
            { dot: 'bg-yellow-400', label: 'Purnima' },
            { dot: 'bg-gray-400',   label: 'Amavasya' },
            { dot: 'bg-orange-400', label: 'Festival' },
          ].map(({ dot, label }) => (
            <div key={label} className="flex items-center gap-1">
              <div className={clsx('w-2 h-2 rounded-full', dot)} />
              <span className="text-xs text-gray-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

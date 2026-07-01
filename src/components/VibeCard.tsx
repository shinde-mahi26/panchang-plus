import { motion } from 'framer-motion'
import { Share2, Sparkles } from 'lucide-react'
import type { PanchangData } from '../types'
import type { Language } from '../types'
import { getDailyShlok, DAILY_ACTIONS } from '../lib/i18n'
import { format } from 'date-fns'

interface Props {
  panchang: PanchangData
  lang: Language
}

const PAKSHA_EMOJI: Record<string, string> = {
  shukla: '🌕', krishna: '🌑'
}

const VIBE_GRADIENTS = [
  'from-saffron-600 via-saffron-400 to-gold-400',
  'from-maroon-700 via-saffron-500 to-gold-400',
  'from-indigo-900 via-maroon-700 to-saffron-500',
  'from-purple-900 via-indigo-800 to-saffron-400',
]

export function VibeCard({ panchang, lang }: Props) {
  const shlok = getDailyShlok(panchang.date)
  const gradient = VIBE_GRADIENTS[panchang.date.getDay() % VIBE_GRADIENTS.length]
  const sunrise = format(panchang.sunTimes.sunrise, 'h:mm a')
  const sunset  = format(panchang.sunTimes.sunset,  'h:mm a')
  const actionIdx = panchang.date.getDate() % DAILY_ACTIONS.length
  const action = DAILY_ACTIONS[actionIdx](sunset)

  const tithiDisplay = `${panchang.tithi.paksha === 'shukla' ? '☀️' : '🌙'} ${panchang.tithi.name}`
  const pakEmo = PAKSHA_EMOJI[panchang.tithi.paksha]

  const share = async () => {
    const text = `🙏 Today's Panchang — ${format(panchang.date, 'do MMM yyyy')}\n${tithiDisplay} | ${panchang.nakshatra.name} Nakshatra\nSunrise: ${sunrise} | Sunset: ${sunset}\n\n"${shlok.transliteration}"\n— ${shlok.source}\n\nShared via Panchang+`
    if (navigator.share) {
      await navigator.share({ text })
    } else {
      await navigator.clipboard.writeText(text)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-5 shadow-saffron-glow`}
      style={{ aspectRatio: '9/14', maxHeight: 460 }}
    >
      {/* Decorative mandala pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='20' stroke='%23fff' stroke-width='0.5' fill='none'/%3E%3Ccircle cx='30' cy='30' r='12' stroke='%23fff' stroke-width='0.5' fill='none'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px',
      }} />

      {/* Glassmorphism shine */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent rounded-t-3xl pointer-events-none" />

      {/* OM symbol top center */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-white/30 text-4xl font-devanagari select-none"
        >
          ॐ
        </motion.div>
      </div>

      {/* Date header */}
      <div className="mt-8 text-center">
        <p className="text-white/70 text-xs font-medium tracking-widest uppercase">
          {format(panchang.date, 'EEEE • do MMMM yyyy')}
        </p>
        <p className="text-white/50 text-xs mt-0.5">
          {panchang.masa} Masa • VS {panchang.vikramSamvat}
        </p>
      </div>

      {/* Main Tithi */}
      <div className="mt-4 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <p className="text-5xl mb-1">{pakEmo}</p>
          <h2 className="text-white text-2xl font-serif font-bold tracking-tight">
            {panchang.tithi.name}
          </h2>
          <p className="text-white/60 text-sm mt-0.5">
            {panchang.tithi.paksha === 'shukla' ? 'Shukla Paksha' : 'Krishna Paksha'} • {panchang.nakshatra.name} Nakshatra
          </p>
        </motion.div>
      </div>

      {/* Sun / Moon times */}
      <div className="mt-4 flex justify-center gap-6">
        <div className="text-center">
          <div className="text-2xl">🌅</div>
          <p className="text-white text-sm font-semibold">{sunrise}</p>
          <p className="text-white/50 text-xs">Sunrise</p>
        </div>
        <div className="w-px bg-white/20 self-stretch" />
        <div className="text-center">
          <div className="text-2xl">🌇</div>
          <p className="text-white text-sm font-semibold">{sunset}</p>
          <p className="text-white/50 text-xs">Sunset</p>
        </div>
        {panchang.sunTimes.moonrise && (
          <>
            <div className="w-px bg-white/20 self-stretch" />
            <div className="text-center">
              <div className="text-2xl">🌙</div>
              <p className="text-white text-sm font-semibold">{format(panchang.sunTimes.moonrise, 'h:mm a')}</p>
              <p className="text-white/50 text-xs">Moonrise</p>
            </div>
          </>
        )}
      </div>

      {/* Shlok */}
      <div className="mt-4 mx-1 bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
        <div className="flex items-start gap-2">
          <Sparkles size={14} className="text-gold-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-white font-devanagari text-sm leading-relaxed">{shlok.text}</p>
            <p className="text-white/60 text-xs mt-1 italic">{shlok.transliteration}</p>
            <p className="text-white/80 text-xs mt-1">{shlok.translation[lang]}</p>
            <p className="text-white/40 text-xs mt-1">— {shlok.source}</p>
          </div>
        </div>
      </div>

      {/* Daily action */}
      <div className="mt-3 mx-1 bg-gold-400/20 rounded-xl px-3 py-2 border border-gold-400/30">
        <p className="text-gold-300 text-xs font-medium">✨ Today's Practice</p>
        <p className="text-white text-sm mt-0.5">{action[lang]}</p>
      </div>

      {/* Share button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={share}
        className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2.5 border border-white/20"
      >
        <Share2 size={16} className="text-white" />
      </motion.button>

      {/* Auspicious marker */}
      {!panchang.yoga.inauspicious && (
        <div className="absolute top-4 right-4 bg-green-500/30 rounded-full px-2 py-0.5 border border-green-400/40">
          <p className="text-green-300 text-xs font-medium">Shubh</p>
        </div>
      )}
    </motion.div>
  )
}

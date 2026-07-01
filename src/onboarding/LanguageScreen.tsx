import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import clsx from 'clsx'
import type { Language } from '../types'
import { useAppStore } from '../stores/appStore'

interface Props { onNext: (lang: Language) => void }

const LANGS = [
  { id: 'en' as Language, flag: '🇬🇧', name: 'English',  native: 'English',  sub: 'App, festivals & Panchang in English' },
  { id: 'hi' as Language, flag: '🇮🇳', name: 'Hindi',    native: 'हिंदी',    sub: 'पूरा ऐप हिंदी में' },
  { id: 'mr' as Language, flag: '🇮🇳', name: 'Marathi',  native: 'मराठी',    sub: 'संपूर्ण ॲप मराठीत' },
]

const COMING = ['தமிழ்','తెలుగు','ಕನ್ನಡ','বাংলা','ગુજરાતી','ਪੰਜਾਬੀ','മലയാളം','ଓଡ଼ିଆ']

export function LanguageScreen({ onNext }: Props) {
  const { darkMode } = useAppStore()
  const [selected, setSelected] = useState<Language>('en')

  return (
    <div className={clsx('flex flex-col h-full overflow-y-auto', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
    <div className="flex flex-col px-6 pt-5 pb-6 min-h-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className={clsx('text-xs font-semibold tracking-widest uppercase mb-2', darkMode ? 'text-saffron-400/70' : 'text-saffron-600')}>
          Step 1 of 6
        </p>
        <h2 className={clsx('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>
          Choose your<br />language
        </h2>
        <p className={clsx('text-sm mb-5', darkMode ? 'text-white/40' : 'text-gray-500')}>
          You can change this anytime in Settings.
        </p>
      </motion.div>

      {/* Main language options */}
      <div className="flex flex-col gap-3 mb-4">
        {LANGS.map(({ id, flag, name, native, sub }, i) => {
          const active = selected === id
          return (
            <motion.button key={id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(id)}
              className={clsx(
                'flex items-center gap-4 rounded-2xl p-4 border text-left transition-all',
                active
                  ? 'bg-saffron-400/15 border-saffron-400/50'
                  : darkMode ? 'bg-white/5 border-white/8' : 'bg-white border-black/8 shadow-sm',
              )}
            >
              <span className="text-3xl">{flag}</span>
              <div className="flex-1">
                <p className={clsx('font-bold text-base', active ? 'text-saffron-500' : darkMode ? 'text-white' : 'text-gray-900')}>
                  {native}
                </p>
                <p className={clsx('text-xs mt-0.5', darkMode ? 'text-white/40' : 'text-gray-500')}>{sub}</p>
              </div>
              <div className={clsx(
                'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                active ? 'bg-saffron-400 border-saffron-400' : darkMode ? 'border-white/20' : 'border-gray-300',
              )}>
                {active && <Check size={14} className="text-white" strokeWidth={3} />}
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Coming soon */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <p className={clsx('text-xs mb-2', darkMode ? 'text-white/30' : 'text-gray-400')}>More languages coming soon:</p>
        <div className="flex flex-wrap gap-2">
          {COMING.map(l => (
            <span key={l} className={clsx(
              'text-xs px-2.5 py-1 rounded-lg border',
              darkMode ? 'bg-white/5 text-white/30 border-white/5' : 'bg-black/5 text-gray-400 border-black/8',
            )}>
              {l}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="flex-1 min-h-4" />

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onNext(selected)}
        className="w-full py-4 rounded-2xl bg-saffron-gradient text-white font-bold text-base mt-4 shadow-saffron-glow"
      >
        Continue →
      </motion.button>
    </div>
    </div>
  )
}

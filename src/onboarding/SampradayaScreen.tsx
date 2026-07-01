import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import clsx from 'clsx'
import { useAppStore } from '../stores/appStore'

interface Props { onNext: (sampradaya: string) => void }

const TRADITIONS = [
  {
    id: 'Smarta',
    emoji: '🕉️',
    name: 'Smarta',
    nameHi: 'स्मार्त',
    desc: 'Follows all deities — Shiva, Vishnu, Devi, Ganesha & Surya equally',
    color: 'from-orange-500/20 to-saffron-500/10',
    border: 'border-orange-400/30',
  },
  {
    id: 'Vaishnava',
    emoji: '🪔',
    name: 'Vaishnava',
    nameHi: 'वैष्णव',
    desc: 'Devotion to Vishnu & his avatars — Ram, Krishna, Venkatesh',
    color: 'from-yellow-500/20 to-amber-500/10',
    border: 'border-yellow-400/30',
  },
  {
    id: 'Shaiva',
    emoji: '🔱',
    name: 'Shaiva',
    nameHi: 'शैव',
    desc: 'Supreme devotion to Lord Shiva & the Shaivagama tradition',
    color: 'from-blue-500/20 to-indigo-500/10',
    border: 'border-blue-400/30',
  },
  {
    id: 'Shakta',
    emoji: '🌺',
    name: 'Shakta',
    nameHi: 'शाक्त',
    desc: 'Worship of the Divine Mother — Durga, Kali, Lakshmi, Saraswati',
    color: 'from-pink-500/20 to-rose-500/10',
    border: 'border-pink-400/30',
  },
  {
    id: 'ISKCON',
    emoji: '🌼',
    name: 'ISKCON / Gaudiya',
    nameHi: 'गौड़ीय वैष्णव',
    desc: 'Bhakti tradition of Sri Chaitanya Mahaprabhu — Hare Krishna',
    color: 'from-yellow-500/20 to-orange-500/10',
    border: 'border-yellow-300/30',
  },
  {
    id: 'Arya Samaj',
    emoji: '🔆',
    name: 'Arya Samaj',
    nameHi: 'आर्य समाज',
    desc: 'Vedic reform movement founded by Swami Dayananda Saraswati',
    color: 'from-green-500/20 to-emerald-500/10',
    border: 'border-green-400/30',
  },
  {
    id: 'Jain',
    emoji: '☸️',
    name: 'Jain',
    nameHi: 'जैन',
    desc: 'Ahimsa, non-attachment & the Tirthankaras tradition',
    color: 'from-white/10 to-white/5',
    border: 'border-white/20',
  },
  {
    id: 'Buddha',
    emoji: '☯️',
    name: 'Buddhist',
    nameHi: 'बौद्ध',
    desc: 'Path of the Buddha — Dhamma, karma & mindfulness',
    color: 'from-amber-500/15 to-yellow-500/8',
    border: 'border-amber-400/25',
  },
  {
    id: 'other',
    emoji: '✨',
    name: 'Other / Secular',
    nameHi: 'अन्य',
    desc: 'Interested in culture & festivals without specific tradition',
    color: 'from-purple-500/15 to-violet-500/8',
    border: 'border-purple-400/25',
  },
]

export function SampradayaScreen({ onNext }: Props) {
  const { darkMode } = useAppStore()
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className={clsx('flex flex-col h-full overflow-y-auto', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
    <div className="flex flex-col px-6 pt-5 pb-6 min-h-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="shrink-0">
        <p className={clsx('text-xs font-semibold tracking-widest uppercase mb-2', darkMode ? 'text-saffron-400/70' : 'text-saffron-600')}>
          Step 5 of 6
        </p>
        <h2 className={clsx('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>Your tradition</h2>
        <p className={clsx('text-sm mb-4', darkMode ? 'text-white/40' : 'text-gray-500')}>
          Helps us surface the right festivals, mantras & fasting days for you.
        </p>
      </motion.div>

      <div className="flex flex-col gap-2 mb-4">
        {TRADITIONS.map((t, i) => {
          const active = selected === t.id
          return (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(t.id)}
              className={clsx(
                'flex items-center gap-3 rounded-2xl p-3.5 border text-left transition-all bg-gradient-to-r',
                active
                  ? `${t.color} ${t.border} ring-1 ring-saffron-400/30`
                  : darkMode ? 'bg-white/5 border-white/8 hover:bg-white/8' : 'bg-white border-black/8 hover:bg-amber-50/60 shadow-sm',
              )}
            >
              <div className={clsx(
                'w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0',
                active ? 'bg-white/15' : darkMode ? 'bg-white/8' : 'bg-saffron-50',
              )}>
                {t.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <p className={clsx(
                    'text-sm font-bold',
                    active ? (darkMode ? 'text-white' : 'text-gray-900') : darkMode ? 'text-white/90' : 'text-gray-900',
                  )}>
                    {t.name}
                  </p>
                  <p className={clsx(
                    'text-xs',
                    active ? (darkMode ? 'text-white/50' : 'text-gray-500') : darkMode ? 'text-white/25' : 'text-gray-400',
                  )}>
                    {t.nameHi}
                  </p>
                </div>
                <p className={clsx(
                  'text-xs mt-0.5 leading-tight',
                  active ? (darkMode ? 'text-white/60' : 'text-gray-600') : darkMode ? 'text-white/30' : 'text-gray-500',
                )}>
                  {t.desc}
                </p>
              </div>
              <div className={clsx(
                'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all',
                active ? 'bg-saffron-400 border-saffron-400' : darkMode ? 'border-white/20' : 'border-gray-300',
              )}>
                {active && <Check size={11} className="text-white" strokeWidth={3} />}
              </div>
            </motion.button>
          )
        })}
      </div>

      <div className="flex-1 min-h-4" />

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

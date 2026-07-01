import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, ChevronDown } from 'lucide-react'
import clsx from 'clsx'
import { useAppStore } from '../stores/appStore'

interface Props {
  onPhoneSubmit: (phone: string) => void
  onGuest: () => void
}

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', country: 'India' },
  { code: '+1',  flag: '🇺🇸', country: 'USA' },
  { code: '+44', flag: '🇬🇧', country: 'UK' },
  { code: '+971',flag: '🇦🇪', country: 'UAE' },
  { code: '+65', flag: '🇸🇬', country: 'Singapore' },
  { code: '+61', flag: '🇦🇺', country: 'Australia' },
]

export function AuthScreen({ onPhoneSubmit, onGuest }: Props) {
  const { darkMode } = useAppStore()
  const [phone, setPhone] = useState('')
  const [cc, setCc] = useState(COUNTRY_CODES[0])
  const [showCc, setShowCc] = useState(false)

  const isValid = phone.replace(/\D/g, '').length >= 10

  return (
    <div className={clsx('flex flex-col h-full overflow-y-auto', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
    <div className="flex flex-col px-6 pt-5 pb-6 min-h-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className={clsx('text-xs font-semibold tracking-widest uppercase mb-2', darkMode ? 'text-saffron-400/70' : 'text-saffron-600')}>
          Step 2 of 6
        </p>
        <h2 className={clsx('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>Sign in</h2>
        <p className={clsx('text-sm mb-5', darkMode ? 'text-white/40' : 'text-gray-500')}>
          Save your preferences & streaks across devices. No password needed.
        </p>
      </motion.div>

      {/* Phone input */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <p className={clsx('text-xs font-medium uppercase tracking-wider mb-2', darkMode ? 'text-white/50' : 'text-gray-500')}>
          Mobile Number
        </p>
        <div className="flex gap-2 mb-3 w-full">
          {/* Country code picker */}
          <div className="relative shrink-0">
            <button
              onClick={() => setShowCc(!showCc)}
              className={clsx(
                'flex items-center gap-1.5 rounded-xl px-3 py-3.5 font-medium text-sm border',
                darkMode
                  ? 'bg-white/8 border-white/12 text-white'
                  : 'bg-white border-gray-200 text-gray-900 shadow-sm',
              )}
            >
              <span>{cc.flag}</span>
              <span>{cc.code}</span>
              <ChevronDown size={14} className={darkMode ? 'text-white/40' : 'text-gray-400'} />
            </button>
            {showCc && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={clsx(
                  'absolute top-full mt-1 left-0 border rounded-2xl overflow-hidden z-50 w-44 shadow-glass',
                  darkMode ? 'bg-indigo-900 border-white/10' : 'bg-white border-gray-200 shadow-xl',
                )}
              >
                {COUNTRY_CODES.map(c => (
                  <button key={c.code}
                    onClick={() => { setCc(c); setShowCc(false) }}
                    className={clsx(
                      'flex items-center gap-2 w-full px-3 py-2.5 text-sm transition-colors',
                      cc.code === c.code
                        ? 'bg-saffron-400/15 text-saffron-500'
                        : darkMode ? 'text-white hover:bg-white/8' : 'text-gray-900 hover:bg-gray-50',
                    )}
                  >
                    <span>{c.flag}</span>
                    <span>{c.code}</span>
                    <span className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-gray-400')}>{c.country}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Number input */}
          <input
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
            placeholder="Mobile number"
            className={clsx(
              'flex-1 min-w-0 rounded-xl px-3 py-3.5 text-base font-medium outline-none border transition-all',
              darkMode
                ? 'bg-white/8 border-white/12 text-white placeholder-white/25 focus:border-saffron-400/60 focus:bg-white/10'
                : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-saffron-400 focus:ring-1 focus:ring-saffron-400/30 shadow-sm',
            )}
          />
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={!isValid}
          onClick={() => isValid && onPhoneSubmit(`${cc.code} ${phone}`)}
          className={clsx(
            'w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all',
            isValid
              ? 'bg-saffron-gradient text-white shadow-saffron-glow'
              : darkMode ? 'bg-white/8 text-white/30 cursor-not-allowed' : 'bg-gray-100 text-gray-400 cursor-not-allowed',
          )}
        >
          <Phone size={18} />
          Send OTP
        </motion.button>
      </motion.div>

      {/* Divider */}
      <div className="flex items-center gap-3 my-6">
        <div className={clsx('flex-1 h-px', darkMode ? 'bg-white/10' : 'bg-gray-200')} />
        <span className={clsx('text-xs', darkMode ? 'text-white/30' : 'text-gray-400')}>or</span>
        <div className={clsx('flex-1 h-px', darkMode ? 'bg-white/10' : 'bg-gray-200')} />
      </div>

      {/* Google */}
      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onGuest()}
        className={clsx(
          'w-full py-3.5 rounded-2xl border font-semibold text-sm flex items-center justify-center gap-3 mb-3',
          darkMode ? 'bg-white/8 border-white/12 text-white' : 'bg-white border-gray-200 text-gray-900 shadow-sm',
        )}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </motion.button>

      {/* Guest */}
      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        whileTap={{ scale: 0.97 }}
        onClick={onGuest}
        className={clsx(
          'w-full py-3.5 rounded-2xl border font-medium text-sm',
          darkMode ? 'border-white/10 text-white/50' : 'border-gray-200 text-gray-500',
        )}
      >
        Continue as Guest
      </motion.button>

      <p className={clsx('text-center text-xs mt-4 leading-relaxed', darkMode ? 'text-white/20' : 'text-gray-400')}>
        Demo auth only: any 6-digit OTP works for now.{'\n'}Do not enter sensitive information.
      </p>
    </div>
    </div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import clsx from 'clsx'
import { useAppStore } from '../stores/appStore'

interface Props {
  phone: string
  onVerified: () => void
  onBack: () => void
}

export function OTPScreen({ phone, onVerified, onBack }: Props) {
  const { darkMode } = useAppStore()
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle')
  const [resendSecs, setResendSecs] = useState(30)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (resendSecs <= 0) return
    const t = setInterval(() => setResendSecs(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [resendSecs])

  const handleDigit = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return
    const next = [...digits]
    next[i] = val
    setDigits(next)
    if (val && i < 5) inputs.current[i + 1]?.focus()
    if (val && next.every(d => d)) handleVerify(next.join(''))
  }

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputs.current[i - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (text.length === 6) {
      setDigits(text.split(''))
      handleVerify(text)
    }
  }

  const handleVerify = (code: string) => {
    setStatus('verifying')
    setTimeout(() => {
      if (code.length === 6) {
        setStatus('success')
        setTimeout(onVerified, 1000)
      } else {
        setStatus('error')
      }
    }, 1200)
  }

  const full = digits.every(d => d !== '')

  return (
    <div className={clsx('flex flex-col h-full overflow-y-auto', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
      <div className="flex flex-col px-6 pt-5 pb-6 min-h-full">

        {/* Back */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className={clsx('self-start flex items-center gap-1.5 text-sm mb-6', darkMode ? 'text-white/50' : 'text-gray-500')}
        >
          <ArrowLeft size={16} /> Back
        </motion.button>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-12 h-12 rounded-2xl bg-saffron-400/15 flex items-center justify-center text-2xl mb-4">📱</div>
          <h2 className={clsx('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>Enter OTP</h2>
          <p className={clsx('text-sm', darkMode ? 'text-white/40' : 'text-gray-500')}>We sent a 6-digit code to</p>
          <p className="text-saffron-500 font-semibold text-sm mt-0.5 mb-6">
            {phone || 'your mobile number'}
          </p>
        </motion.div>

        {/* ── OTP boxes ── size={1} removes browser's default 20-char intrinsic width */}
        <div className="flex gap-2 mb-5" onPaste={handlePaste}>
          {digits.map((d, i) => (
            <motion.input
              key={i}
              // @ts-ignore — size is a valid HTML attribute
              size={1}
              ref={el => { inputs.current[i] = el }}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              value={d}
              onChange={e => handleDigit(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={clsx(
                'flex-1 min-w-0 h-12 text-center text-lg font-bold rounded-xl border-2',
                'outline-none transition-all',
                darkMode ? 'text-white' : 'text-gray-900',
                d
                  ? 'border-saffron-400 bg-saffron-400/15'
                  : darkMode ? 'border-white/15 bg-white/5' : 'border-gray-200 bg-white',
                status === 'error' ? '!border-red-500 !bg-red-500/10' : '',
                status === 'success' ? '!border-green-500 !bg-green-500/10' : '',
                darkMode
                  ? 'focus:border-saffron-400/80 focus:bg-saffron-400/10'
                  : 'focus:border-saffron-400 focus:ring-1 focus:ring-saffron-400/30',
              )}
            />
          ))}
        </div>

        {/* Status feedback */}
        <AnimatePresence mode="wait">
          {status === 'verifying' && (
            <motion.p key="v" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className={clsx('text-center text-sm mb-3', darkMode ? 'text-white/50' : 'text-gray-500')}>
              Verifying…
            </motion.p>
          )}
          {status === 'success' && (
            <motion.div key="s" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-2 text-green-500 text-sm mb-3">
              <CheckCircle2 size={18} /> Verified! Welcome 🙏
            </motion.div>
          )}
          {status === 'error' && (
            <motion.p key="e" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-center text-red-500 text-sm mb-3">
              Wrong code — try again.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Push button toward bottom on tall screens */}
        <div className="flex-1 min-h-6" />

        {/* Verify */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={!full || status === 'verifying' || status === 'success'}
          onClick={() => full && handleVerify(digits.join(''))}
          className={clsx(
            'w-full py-4 rounded-2xl font-bold text-base transition-all',
            full && status === 'idle'
              ? 'bg-saffron-gradient text-white shadow-saffron-glow'
              : darkMode ? 'bg-white/8 text-white/30 cursor-not-allowed' : 'bg-gray-100 text-gray-400 cursor-not-allowed',
          )}
        >
          Verify OTP
        </motion.button>

        {/* Resend */}
        <div className="text-center mt-4">
          {resendSecs > 0 ? (
            <p className={clsx('text-sm', darkMode ? 'text-white/30' : 'text-gray-400')}>
              Resend in <span className="text-saffron-500 font-semibold tabular-nums">{resendSecs}s</span>
            </p>
          ) : (
            <button
              onClick={() => { setResendSecs(30); setStatus('idle'); setDigits(['','','','','','']) }}
              className="text-saffron-500 text-sm font-semibold"
            >
              Resend OTP
            </button>
          )}
        </div>

        <p className={clsx('text-center text-xs mt-3', darkMode ? 'text-white/15' : 'text-gray-400')}>
          Demo mode — any 6 digits work
        </p>
      </div>
    </div>
  )
}

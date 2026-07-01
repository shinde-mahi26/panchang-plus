import { motion } from 'framer-motion'
import { X, Shield } from 'lucide-react'
import clsx from 'clsx'

interface Props {
  darkMode: boolean
  onClose: () => void
}

const sections = [
  {
    title: 'What stays on this device',
    body: 'Panchang preferences, onboarding status, selected city, theme choices, and streak counters are intended to stay local to this browser unless a future sync feature is added.',
  },
  {
    title: 'Location',
    body: 'If you pick a city, only that city selection is used. If you choose GPS, your browser asks for permission and the app may send latitude and longitude to OpenStreetMap Nominatim to turn coordinates into a city name.',
  },
  {
    title: 'Camera',
    body: 'Palm reading uses the camera only after browser permission. The current implementation reads a frame locally for an entertainment result and does not upload or store the camera feed.',
  },
  {
    title: 'Authentication',
    body: 'Sign-in and OTP are demo-only right now. Any six digits verify locally, and no account is created on a server.',
  },
  {
    title: 'Local storage',
    body: 'The app currently uses localStorage for onboarding progress. Sensitive information, passwords, access tokens, and private calendar notes should not be stored there.',
  },
  {
    title: 'Future calendar data',
    body: 'When personal event creation and sync are added, event text should be sanitized on the client, validated on the server, rate limited, and protected with per-user authorization checks.',
  },
]

export function PrivacyPolicy({ darkMode, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center">
      <button
        aria-label="Close privacy policy"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className={clsx(
          'relative w-full max-w-md max-h-[86vh] overflow-hidden rounded-t-3xl border-t flex flex-col',
          darkMode ? 'bg-indigo-950 border-white/10' : 'bg-white border-black/10',
        )}
      >
        <div className={clsx('shrink-0 flex items-center gap-3 px-5 py-4 border-b', darkMode ? 'border-white/10' : 'border-black/8')}>
          <div className="w-10 h-10 rounded-xl bg-saffron-400/15 flex items-center justify-center">
            <Shield size={18} className="text-saffron-400" />
          </div>
          <div className="flex-1">
            <h2 className={clsx('text-base font-bold', darkMode ? 'text-white' : 'text-gray-900')}>Privacy Policy</h2>
            <p className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-black/40')}>Last updated: May 5, 2026</p>
          </div>
          <button onClick={onClose} className={clsx('p-2 rounded-xl', darkMode ? 'bg-white/8 text-white/60' : 'bg-black/5 text-black/60')}>
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className={clsx('text-sm leading-relaxed mb-4', darkMode ? 'text-white/65' : 'text-gray-700')}>
            Panchang+ is privacy-first, but not every feature is strictly offline. This policy describes what is local today and where browser permissions or external services are used.
          </p>

          <div className="space-y-3">
            {sections.map(section => (
              <section key={section.title} className={clsx('rounded-2xl border p-3', darkMode ? 'bg-white/5 border-white/10' : 'bg-black/3 border-black/8')}>
                <h3 className={clsx('text-sm font-semibold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>{section.title}</h3>
                <p className={clsx('text-xs leading-relaxed', darkMode ? 'text-white/50' : 'text-gray-600')}>{section.body}</p>
              </section>
            ))}
          </div>

          <p className={clsx('text-xs leading-relaxed mt-4', darkMode ? 'text-white/35' : 'text-gray-500')}>
            For production launch, publish this policy on a permanent web URL and keep it updated when backend sync, notifications, analytics, or payments are added.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

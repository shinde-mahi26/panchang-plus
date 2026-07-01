import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Loader2, X, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react'
import { useAppStore } from '../stores/appStore'
import type { GeoLocation } from '../types'
import clsx from 'clsx'

type Status = 'idle' | 'loading' | 'success' | 'denied' | 'error'

async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { 'Accept-Language': 'en' } },
    )
    const data = await res.json()
    return (
      data.address?.city ??
      data.address?.town ??
      data.address?.village ??
      data.address?.county ??
      'My Location'
    )
  } catch {
    return 'My Location'
  }
}

// Detect browser/platform for permission instructions
function getPermissionGuide(): { title: string; steps: string[] }[] {
  const ua = navigator.userAgent
  const isIOS     = /iPhone|iPad|iPod/i.test(ua)
  const isAndroid = /Android/i.test(ua)
  const isFirefox = /Firefox/i.test(ua)
  const isSafari  = /Safari/i.test(ua) && !/Chrome/i.test(ua)

  if (isIOS && isSafari) {
    return [{
      title: 'iPhone / iPad (Safari)',
      steps: [
        'Open the Settings app on your device',
        'Scroll down and tap Safari',
        'Tap Location → While Using the App',
        'Come back here and tap Allow again',
      ],
    }]
  }

  if (isAndroid && isFirefox) {
    return [{
      title: 'Android (Firefox)',
      steps: [
        'Tap the 🔒 lock icon in the address bar',
        'Tap Permissions → Location → Allowed',
        'Reload the page and tap Allow again',
      ],
    }]
  }

  if (isAndroid) {
    return [{
      title: 'Android (Chrome)',
      steps: [
        'Tap the 🔒 lock icon in the address bar',
        'Tap Site settings → Location → Allow',
        'Come back here and tap Allow again',
      ],
    }]
  }

  // Desktop — show both Chrome and Firefox
  return [
    {
      title: 'Chrome / Edge',
      steps: [
        'Click the 🔒 lock icon in the address bar',
        'Click Site settings → Location → Allow',
        'Reload and tap Allow here again',
      ],
    },
    {
      title: 'Firefox',
      steps: [
        'Click the 🔒 lock icon in the address bar',
        'Click the × next to "Blocked Temporarily"',
        'Reload and tap Allow here again',
      ],
    },
    {
      title: 'Safari (Mac)',
      steps: [
        'Open Safari → Settings → Websites → Location',
        'Find this site and set it to Allow',
        'Reload and tap Allow here again',
      ],
    },
  ]
}

interface Props { darkMode: boolean }

export function LocationBanner({ darkMode }: Props) {
  const { prefs, setLocation } = useAppStore()
  const [status, setStatus]     = useState<Status>('idle')
  const [dismissed, setDismissed] = useState(false)
  const [showGuide, setShowGuide] = useState(false)

  // Don't show if already using GPS location
  const isGPS = prefs.location?.city?.startsWith('📍')
  if (isGPS || dismissed) return null

  const request = () => {
    if (!('geolocation' in navigator)) { setStatus('error'); return }
    setStatus('loading')
    setShowGuide(false)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords
        const city = await reverseGeocode(lat, lng)
        const tzOffset = -new Date().getTimezoneOffset()
        const loc: GeoLocation = {
          lat, lng,
          city: `📍 ${city}`,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          timezoneOffset: tzOffset,
        }
        setLocation(loc)
        setStatus('success')
        setTimeout(() => setDismissed(true), 2000)
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) { setStatus('denied'); setShowGuide(false) }
        else setStatus('error')
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  const bg = {
    idle:    darkMode ? 'bg-indigo-900/60 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200',
    loading: darkMode ? 'bg-indigo-900/60 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200',
    success: darkMode ? 'bg-green-900/40 border-green-500/30'  : 'bg-green-50 border-green-200',
    denied:  darkMode ? 'bg-amber-900/40 border-amber-500/30'  : 'bg-amber-50 border-amber-200',
    error:   darkMode ? 'bg-red-900/40   border-red-500/30'    : 'bg-red-50   border-red-200',
  }[status]

  const guide = status === 'denied' ? getPermissionGuide() : []

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={clsx('relative rounded-2xl border mb-4', bg)}
      >
        {/* ── Main row ── */}
        <div className="flex items-center gap-3 p-3">
          {/* Icon */}
          <div className={clsx(
            'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
            status === 'success' ? 'bg-green-500/20' :
            status === 'denied'  ? 'bg-amber-500/20' :
            status === 'error'   ? 'bg-red-500/20'   :
            'bg-saffron-400/20',
          )}>
            {status === 'loading' && <Loader2     size={18} className="text-indigo-400 animate-spin" />}
            {status === 'success' && <CheckCircle2 size={18} className="text-green-400" />}
            {status === 'denied'  && <AlertCircle  size={18} className="text-amber-400" />}
            {status === 'error'   && <AlertCircle  size={18} className="text-red-400" />}
            {status === 'idle'    && <MapPin        size={18} className="text-saffron-400" />}
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            {status === 'idle' && (
              <>
                <p className={clsx('text-sm font-semibold', darkMode ? 'text-white' : 'text-gray-900')}>
                  Enable precise Panchang
                </p>
                <p className={clsx('text-xs mt-0.5', darkMode ? 'text-white/50' : 'text-black/50')}>
                  GPS improves timings; reverse geocoding may contact OpenStreetMap
                </p>
              </>
            )}
            {status === 'loading' && (
              <p className={clsx('text-sm font-medium', darkMode ? 'text-indigo-300' : 'text-indigo-700')}>
                Detecting your location…
              </p>
            )}
            {status === 'success' && (
              <p className={clsx('text-sm font-medium', darkMode ? 'text-green-300' : 'text-green-700')}>
                Location set — Panchang updated ✓
              </p>
            )}
            {status === 'denied' && (
              <>
                <p className={clsx('text-sm font-semibold', darkMode ? 'text-amber-300' : 'text-amber-700')}>
                  Location permission blocked
                </p>
                <p className={clsx('text-xs mt-0.5', darkMode ? 'text-amber-300/70' : 'text-amber-600')}>
                  Tap "How to fix" for step-by-step instructions
                </p>
              </>
            )}
            {status === 'error' && (
              <p className={clsx('text-sm font-medium', darkMode ? 'text-red-300' : 'text-red-700')}>
                Couldn't get location. Try again.
              </p>
            )}
          </div>

          {/* Actions */}
          {status === 'idle' && (
            <motion.button whileTap={{ scale: 0.93 }} onClick={request}
              className="shrink-0 bg-saffron-400 text-white text-xs font-semibold px-3 py-1.5 rounded-xl"
            >
              Allow
            </motion.button>
          )}
          {status === 'error' && (
            <motion.button whileTap={{ scale: 0.93 }} onClick={request}
              className="shrink-0 bg-red-500/20 text-red-300 text-xs font-medium px-3 py-1.5 rounded-xl border border-red-500/30"
            >
              Retry
            </motion.button>
          )}
          {status === 'denied' && (
            <div className="flex items-center gap-1.5 shrink-0">
              <motion.button whileTap={{ scale: 0.93 }}
                onClick={() => setShowGuide(g => !g)}
                className={clsx(
                  'flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all',
                  darkMode
                    ? 'bg-amber-500/20 border-amber-500/30 text-amber-300'
                    : 'bg-amber-100 border-amber-300 text-amber-700',
                )}
              >
                How to fix
                <motion.span animate={{ rotate: showGuide ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={12} />
                </motion.span>
              </motion.button>
              <button onClick={() => setDismissed(true)} className="p-1">
                <X size={14} className={darkMode ? 'text-white/40' : 'text-black/40'} />
              </button>
            </div>
          )}
          {status === 'success' && (
            <button onClick={() => setDismissed(true)} className="shrink-0 p-1">
              <X size={14} className={darkMode ? 'text-white/40' : 'text-black/40'} />
            </button>
          )}
        </div>

        {/* ── Expandable permission guide ── */}
        <AnimatePresence>
          {status === 'denied' && showGuide && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className={clsx(
                'px-3 pb-3 border-t pt-3 space-y-3',
                darkMode ? 'border-amber-500/20' : 'border-amber-200',
              )}>
                {guide.map(({ title, steps }) => (
                  <div key={title}>
                    <p className={clsx('text-xs font-bold mb-1.5', darkMode ? 'text-amber-300' : 'text-amber-700')}>
                      {title}
                    </p>
                    <ol className="space-y-1">
                      {steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={clsx(
                            'shrink-0 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center mt-0.5',
                            darkMode ? 'bg-amber-500/30 text-amber-300' : 'bg-amber-200 text-amber-700',
                          )}>
                            {i + 1}
                          </span>
                          <p className={clsx('text-xs leading-snug', darkMode ? 'text-amber-200/80' : 'text-amber-800')}>
                            {step}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}

                {/* Retry after enabling */}
                <motion.button whileTap={{ scale: 0.97 }} onClick={request}
                  className={clsx(
                    'w-full py-2 rounded-xl text-xs font-semibold border transition-all',
                    darkMode
                      ? 'bg-amber-500/20 border-amber-500/30 text-amber-300'
                      : 'bg-amber-100 border-amber-300 text-amber-700',
                  )}
                >
                  Try Again After Enabling →
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  )
}

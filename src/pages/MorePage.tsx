import { useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, MapPin, Info, Loader2, Navigation, Check, Shield } from 'lucide-react'
import { useAppStore } from '../stores/appStore'
import { PrivacyPolicy } from '../components/PrivacyPolicy'
import type { Language, GeoLocation, Theme } from '../types'
import clsx from 'clsx'

async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`, { headers: { 'Accept-Language': 'en' } })
    const d = await res.json()
    return d.address?.city ?? d.address?.town ?? d.address?.village ?? 'My Location'
  } catch { return 'My Location' }
}

const LANGUAGES: { id: Language; flag: string; label: string; native: string }[] = [
  { id: 'en', flag: '🇬🇧', label: 'English',  native: 'English' },
  { id: 'hi', flag: '🇮🇳', label: 'Hindi',    native: 'हिंदी' },
  { id: 'mr', flag: '🇮🇳', label: 'Marathi',  native: 'मराठी' },
]

const THEMES: { id: Theme; label: string; emoji: string; light: boolean }[] = [
  { id: 'vedic-sunrise', label: 'Vedic Sunrise',  emoji: '🌅', light: true  },
  { id: 'midnight',      label: 'Midnight Mandir', emoji: '🌙', light: false },
  { id: 'saffron',       label: 'Saffron Temple',  emoji: '🪔', light: false },
  { id: 'bhakti',        label: 'Bhakti Rose',     emoji: '🌺', light: false },
  { id: 'madhubani',     label: 'Madhubani Art',   emoji: '🎨', light: false },
]

const CITIES = [
  { city: 'Mumbai',      lat: 19.0760, lng: 72.8777 },
  { city: 'Delhi',       lat: 28.6139, lng: 77.2090 },
  { city: 'Bangalore',   lat: 12.9716, lng: 77.5946 },
  { city: 'Chennai',     lat: 13.0827, lng: 80.2707 },
  { city: 'Kolkata',     lat: 22.5726, lng: 88.3639 },
  { city: 'Pune',        lat: 18.5204, lng: 73.8567 },
  { city: 'Ahmedabad',   lat: 23.0225, lng: 72.5714 },
  { city: 'Hyderabad',   lat: 17.3850, lng: 78.4867 },
  { city: 'Varanasi',    lat: 25.3176, lng: 82.9739 },
  { city: 'Ujjain',      lat: 23.1765, lng: 75.7885 },
]

export function MorePage() {
  const { prefs, darkMode, setLanguage, setTheme, setDarkMode, setLocation } = useAppStore()
  const [gpsLoading, setGpsLoading] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

  const requestGPS = () => {
    if (!('geolocation' in navigator)) return
    setGpsLoading(true)
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude: lat, longitude: lng } }) => {
        const city = await reverseGeocode(lat, lng)
        const loc: GeoLocation = { lat, lng, city: `📍 ${city}`, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, timezoneOffset: -new Date().getTimezoneOffset() }
        setLocation(loc)
        setGpsLoading(false)
      },
      () => setGpsLoading(false),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const section = clsx(
    'rounded-3xl border overflow-hidden mb-3',
    darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-black/8'
  )
  const sectionHead = clsx(
    'px-4 py-3 border-b text-xs font-semibold uppercase tracking-wider',
    darkMode ? 'border-white/10 text-white/40' : 'border-black/8 text-black/40'
  )
  const row = clsx(
    'flex items-center justify-between px-4 py-3 border-b last:border-0',
    darkMode ? 'border-white/5' : 'border-black/5'
  )

  return (
    <div>
      {/* App header */}
      <div className="text-center mb-6">
        <p className="text-4xl mb-2">🕉️</p>
        <h1 className={clsx('text-2xl font-serif font-bold', darkMode ? 'text-white' : 'text-gray-900')}>
          Panchang<span className="text-saffron-400">+</span>
        </h1>
        <p className={clsx('text-xs mt-1', darkMode ? 'text-white/40' : 'text-black/40')}>
          Where ancient wisdom meets your home screen
        </p>
        <p className={clsx('text-xs mt-0.5', darkMode ? 'text-white/20' : 'text-black/20')}>
          v0.1.0 • Powered by Lahiri Ayanamsa
        </p>
      </div>

      {/* Appearance — theme + dark/light override */}
      <div className={section}>
        <p className={sectionHead}>Appearance</p>

        {/* Theme picker */}
        <div className="px-3 pt-3 pb-1">
          <p className={clsx('text-xs font-medium mb-2', darkMode ? 'text-white/40' : 'text-black/40')}>Theme</p>
          <div className="flex flex-col gap-1.5">
            {THEMES.map(t => {
              const active = prefs.theme === t.id
              return (
                <motion.button
                  key={t.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setTheme(t.id)}
                  className={clsx(
                    'flex items-center gap-3 w-full px-3 py-2.5 rounded-xl border text-left transition-all',
                    active
                      ? 'bg-saffron-400/15 border-saffron-400/40'
                      : darkMode
                        ? 'bg-white/5 border-white/8 hover:bg-white/8'
                        : 'bg-black/3 border-black/8 hover:bg-black/6',
                  )}
                >
                  <span className="text-lg shrink-0">{t.emoji}</span>
                  <span className={clsx('text-sm font-medium flex-1', darkMode ? 'text-white' : 'text-gray-900')}>
                    {t.label}
                  </span>
                  {t.light && (
                    <span className={clsx(
                      'text-[10px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide shrink-0',
                      darkMode ? 'bg-amber-400/20 text-amber-300' : 'bg-amber-100 text-amber-700',
                    )}>
                      Light
                    </span>
                  )}
                  {active && (
                    <div className="w-5 h-5 rounded-full bg-saffron-400 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Dark / Light override toggle */}
        <div className={clsx(row, 'mt-2')}>
          <div className="flex items-center gap-2">
            {darkMode
              ? <Moon size={16} className="text-indigo-400" />
              : <Sun size={16} className="text-amber-500" />}
            <div>
              <span className={clsx('text-sm font-medium', darkMode ? 'text-white' : 'text-gray-900')}>
                {darkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
              <p className={clsx('text-xs mt-0.5', darkMode ? 'text-white/30' : 'text-black/30')}>
                Override theme brightness
              </p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            className={clsx(
              'w-12 h-6 rounded-full transition-colors relative shrink-0',
              darkMode ? 'bg-saffron-400' : 'bg-gray-300',
            )}
          >
            <motion.div
              animate={{ x: darkMode ? 24 : 2 }}
              className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
            />
          </motion.button>
        </div>
      </div>

      {/* Language */}
      <div className={section}>
        <p className={sectionHead}>Language</p>
        {LANGUAGES.map(({ id, flag, label, native }) => (
          <div key={id} className={row}>
            <div className="flex items-center gap-2">
              <span className="text-lg">{flag}</span>
              <div>
                <p className={clsx('text-sm font-medium', darkMode ? 'text-white' : 'text-gray-900')}>{native || label}</p>
                <p className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-black/40')}>{label}</p>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setLanguage(id)}
              className={clsx(
                'w-6 h-6 rounded-full border-2 transition-all',
                prefs.language === id
                  ? 'border-saffron-400 bg-saffron-400'
                  : darkMode ? 'border-white/30' : 'border-black/20'
              )}
            >
              {prefs.language === id && <span className="text-white text-xs flex items-center justify-center h-full">✓</span>}
            </motion.button>
          </div>
        ))}
      </div>

      {/* Location */}
      <div className={section}>
        <p className={sectionHead}>Location (for Panchang)</p>

        {/* GPS button */}
        <div className="px-3 pt-2.5 pb-1">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={requestGPS}
            disabled={gpsLoading}
            className={clsx(
              'w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border font-medium text-sm transition-all',
              prefs.location?.city?.startsWith('📍')
                ? 'bg-green-500/15 border-green-500/30 text-green-400'
                : 'bg-saffron-400/15 border-saffron-400/40 text-saffron-400',
            )}
          >
            {gpsLoading
              ? <Loader2 size={15} className="animate-spin" />
              : <Navigation size={15} />}
            {gpsLoading
              ? 'Detecting location…'
              : prefs.location?.city?.startsWith('📍')
                ? `Using ${prefs.location.city}`
                : 'Use my GPS location'}
          </motion.button>
        </div>

        <p className={clsx('text-xs px-4 pb-1', darkMode ? 'text-white/30' : 'text-black/30')}>
          GPS uses browser permission and may contact OpenStreetMap Nominatim to find your city.
        </p>
        <p className={clsx('text-xs px-4 pb-2', darkMode ? 'text-white/30' : 'text-black/30')}>
          Or pick a city:
        </p>
        <div className="px-3 py-2 grid grid-cols-2 gap-1.5">
          {CITIES.map(city => (
            <motion.button key={city.city}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLocation({ ...city, timezone: 'Asia/Kolkata', timezoneOffset: 330 })}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-2 rounded-xl border text-left transition-all',
                prefs.location?.city === city.city
                  ? 'bg-saffron-400/20 border-saffron-400/50'
                  : darkMode
                    ? 'bg-white/5 border-white/8 hover:bg-white/10'
                    : 'bg-black/3 border-black/8 hover:bg-black/6'
              )}
            >
              <MapPin size={12} className={
                prefs.location?.city === city.city ? 'text-saffron-400' : darkMode ? 'text-white/40' : 'text-black/40'
              } />
              <span className={clsx('text-sm',
                prefs.location?.city === city.city
                  ? 'text-saffron-300 font-medium'
                  : darkMode ? 'text-white/80' : 'text-gray-800'
              )}>
                {city.city}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* About */}
      <div className={section}>
        <p className={sectionHead}>About</p>
        <div className={row}>
          <div className="flex items-center gap-2">
            <Info size={15} className="text-saffron-400" />
            <span className={clsx('text-sm', darkMode ? 'text-white/80' : 'text-gray-800')}>Calculations</span>
          </div>
          <span className={clsx('text-xs', darkMode ? 'text-white/40' : 'text-black/40')}>
            Meeus algorithms
          </span>
        </div>
        <div className={row}>
          <span className={clsx('text-sm', darkMode ? 'text-white/80' : 'text-gray-800')}>Ayanamsa</span>
          <span className={clsx('text-xs font-mono', darkMode ? 'text-white/40' : 'text-black/40')}>Lahiri (Chitrapaksha)</span>
        </div>
        <div className={row}>
          <span className={clsx('text-sm', darkMode ? 'text-white/80' : 'text-gray-800')}>Privacy</span>
          <button
            onClick={() => setShowPrivacy(true)}
            className="flex items-center gap-1.5 text-xs text-green-400 font-medium"
          >
            <Shield size={13} />
            Local-first policy
          </button>
        </div>
      </div>

      <div className="h-4" />
      {showPrivacy && <PrivacyPolicy darkMode={darkMode} onClose={() => setShowPrivacy(false)} />}
    </div>
  )
}

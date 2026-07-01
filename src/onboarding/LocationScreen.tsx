import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navigation, MapPin, Loader2 } from 'lucide-react'
import clsx from 'clsx'
import type { GeoLocation } from '../types'
import { useAppStore } from '../stores/appStore'

interface Props { onNext: (loc: GeoLocation) => void }

const CITIES: { city: string; lat: number; lng: number; emoji: string }[] = [
  { city: 'Mumbai',    lat: 19.0760, lng: 72.8777, emoji: '🌊' },
  { city: 'Delhi',     lat: 28.6139, lng: 77.2090, emoji: '🏛️' },
  { city: 'Bangalore', lat: 12.9716, lng: 77.5946, emoji: '🌿' },
  { city: 'Pune',      lat: 18.5204, lng: 73.8567, emoji: '🎓' },
  { city: 'Chennai',   lat: 13.0827, lng: 80.2707, emoji: '🌴' },
  { city: 'Kolkata',   lat: 22.5726, lng: 88.3639, emoji: '🎨' },
  { city: 'Hyderabad', lat: 17.3850, lng: 78.4867, emoji: '💎' },
  { city: 'Ahmedabad', lat: 23.0225, lng: 72.5714, emoji: '🪁' },
  { city: 'Varanasi',  lat: 25.3176, lng: 82.9739, emoji: '🕉️' },
  { city: 'Ujjain',    lat: 23.1765, lng: 75.7885, emoji: '⏳' },
]

async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`, { headers: { 'Accept-Language': 'en' } })
    const d = await r.json()
    return d.address?.city ?? d.address?.town ?? d.address?.village ?? 'My Location'
  } catch { return 'My Location' }
}

export function LocationScreen({ onNext }: Props) {
  const { darkMode } = useAppStore()
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'denied'>('idle')
  const [selected, setSelected] = useState<string | null>(null)

  const IST: Omit<GeoLocation, 'lat' | 'lng' | 'city'> = { timezone: 'Asia/Kolkata', timezoneOffset: 330 }

  const requestGPS = () => {
    if (!('geolocation' in navigator)) { setGpsStatus('denied'); return }
    setGpsStatus('loading')
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude: lat, longitude: lng } }) => {
        const city = await reverseGeocode(lat, lng)
        onNext({ lat, lng, city: `📍 ${city}`, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, timezoneOffset: -new Date().getTimezoneOffset() })
      },
      () => setGpsStatus('denied'),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const pickCity = (c: typeof CITIES[0]) => {
    setSelected(c.city)
    onNext({ ...c, ...IST })
  }

  return (
    <div className={clsx('flex flex-col h-full overflow-y-auto', darkMode ? 'bg-indigo-950' : 'bg-cream')}>
    <div className="flex flex-col px-6 pt-5 pb-6 min-h-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="shrink-0">
        <p className={clsx('text-xs font-semibold tracking-widest uppercase mb-2', darkMode ? 'text-saffron-400/70' : 'text-saffron-600')}>
          Step 3 of 6
        </p>
        <h2 className={clsx('text-3xl font-bold mb-1', darkMode ? 'text-white' : 'text-gray-900')}>Your location</h2>
        <p className={clsx('text-sm mb-4', darkMode ? 'text-white/40' : 'text-gray-500')}>
          Used for accurate sunrise, Rahu Kaal & Choghadiya. City picks stay local; GPS lookup may contact OpenStreetMap to find your city.
        </p>
      </motion.div>

      {/* GPS option */}
      <motion.button
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
        whileTap={{ scale: 0.97 }}
        onClick={requestGPS}
        disabled={gpsStatus === 'loading'}
        className={clsx(
          'w-full flex items-center gap-4 rounded-2xl p-4 border mb-4 text-left transition-all',
          gpsStatus === 'denied'
            ? 'border-red-500/30 bg-red-500/10'
            : 'border-saffron-400/40 bg-saffron-400/10 hover:bg-saffron-400/15',
        )}
      >
        <div className="w-12 h-12 rounded-xl bg-saffron-400/20 flex items-center justify-center">
          {gpsStatus === 'loading'
            ? <Loader2 size={22} className="text-saffron-400 animate-spin" />
            : <Navigation size={22} className={gpsStatus === 'denied' ? 'text-red-400' : 'text-saffron-400'} />
          }
        </div>
        <div>
          <p className={clsx(
            'font-bold text-base',
            gpsStatus === 'denied' ? 'text-red-400' : darkMode ? 'text-white' : 'text-gray-900',
          )}>
            {gpsStatus === 'loading' ? 'Detecting location…'
             : gpsStatus === 'denied' ? 'Permission denied — pick a city below'
             : 'Use my GPS location'}
          </p>
          {gpsStatus !== 'denied' && (
            <p className={clsx('text-xs mt-0.5', darkMode ? 'text-white/40' : 'text-gray-500')}>
              Most accurate; browser permission required
            </p>
          )}
        </div>
      </motion.button>

      {/* City grid */}
      <p className={clsx('text-xs font-medium uppercase tracking-wider mb-3', darkMode ? 'text-white/30' : 'text-gray-400')}>
        Or pick your city
      </p>
      <div className="grid grid-cols-2 gap-2">
        {CITIES.map((c, i) => (
          <motion.button key={c.city}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => pickCity(c)}
            className={clsx(
              'flex items-center gap-2 rounded-xl p-3 border text-left transition-all',
              selected === c.city
                ? 'bg-saffron-400/20 border-saffron-400/50'
                : darkMode ? 'bg-white/5 border-white/8 hover:bg-white/8' : 'bg-white border-black/8 hover:bg-amber-50 shadow-sm',
            )}
          >
            <span className="text-lg">{c.emoji}</span>
            <div>
              <p className={clsx(
                'text-sm font-semibold',
                selected === c.city ? 'text-saffron-500' : darkMode ? 'text-white' : 'text-gray-900',
              )}>
                {c.city}
              </p>
              <p className={clsx('text-xs flex items-center gap-0.5', darkMode ? 'text-white/30' : 'text-gray-400')}>
                <MapPin size={9} /> IST
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
    </div>
  )
}

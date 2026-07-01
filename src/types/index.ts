export type Language = 'en' | 'hi' | 'mr'

export interface User {
  uid: string
  phone?: string
  displayName?: string
  isGuest: boolean
  createdAt: string
}

export type OnboardingStep =
  | 'splash' | 'welcome' | 'language' | 'auth' | 'otp'
  | 'location' | 'rashi' | 'sampradaya' | 'theme' | 'notifications' | 'complete'
export type Theme = 'vedic-sunrise' | 'midnight' | 'saffron' | 'bhakti' | 'madhubani'
export type Paksha = 'shukla' | 'krishna'
export type CalendarSystem = 'amanta' | 'purnimanta'

export interface GeoLocation {
  lat: number
  lng: number
  city: string
  timezone: string
  timezoneOffset: number // minutes from UTC
}

export interface SunTimes {
  sunrise: Date
  sunset: Date
  moonrise: Date | null
  moonset: Date | null
}

export interface PanchangData {
  date: Date
  tithi: Tithi
  nakshatra: Nakshatra
  yoga: Yoga
  karana: Karana
  vaar: Vaar
  sunTimes: SunTimes
  rahuKaal: TimeRange
  yamaganda: TimeRange
  gulika: TimeRange
  abhijitMuhurat: TimeRange
  brahmaMuhurat: TimeRange
  choghadiya: Choghadiya[]
  vikramSamvat: number
  shakaSamvat: number
  masa: string
  paksha: Paksha
  ayanamsa: number
}

export interface Tithi {
  number: number       // 1–30
  name: string
  nameHi: string
  nameMr: string
  paksha: Paksha
  startTime: Date
  endTime: Date
  deity: string
}

export interface Nakshatra {
  number: number       // 1–27
  name: string
  nameHi: string
  nameMr: string
  pada: number         // 1–4
  startTime: Date
  endTime: Date
  deity: string
  symbol: string
}

export interface Yoga {
  number: number       // 1–27
  name: string
  nameHi: string
  inauspicious: boolean
}

export interface Karana {
  number: number       // 1–11
  name: string
  nameHi: string
  type: 'chara' | 'sthira'
}

export interface Vaar {
  number: number       // 0=Sun..6=Sat
  name: string
  nameHi: string
  nameMr: string
  lord: string
}

export interface TimeRange {
  start: Date
  end: Date
  label?: string
}

export interface Choghadiya {
  period: number
  name: string
  nameHi: string
  quality: 'good' | 'bad' | 'neutral'
  start: Date
  end: Date
  activity?: string
}

export interface Festival {
  id: string
  name: string
  nameHi: string
  nameMr: string
  date: string          // 'MM-DD' pattern or computed
  month?: number        // Gregorian month
  tithi?: number
  tithiMasa?: string
  paksha?: Paksha
  regions: Region[]
  importance: 'major' | 'regional' | 'minor'
  deity: string
  color: string
  emoji: string
  katha: LocalizedText
  rituals: string[]
  ritualsHi: string[]
  mantras: Mantra[]
  samagri: string[]
  foods: string[]
  culturalNote: LocalizedText
}

export type Region = 'pan-india' | 'maharashtra' | 'north' | 'south' | 'gujarat' | 'punjab' | 'bengal'

export interface LocalizedText {
  en: string
  hi: string
  mr: string
}

export interface Mantra {
  text: string
  transliteration: string
  meaning: string
  audio?: string
}

export interface MoodMuhuratSuggestion {
  activity: string
  activityHi: string
  emoji: string
  bestWindow: TimeRange
  choghadiya: string
  reason: string
}

export interface UserPrefs {
  language: Language
  theme: Theme
  location: GeoLocation | null
  calendarSystem: CalendarSystem
  rashi: number        // 1–12
  nakshatra: number    // 1–27
  sampradaya: string
  gotra: string
  notifications: boolean
  streaks: StreakData
}

export interface StreakData {
  prayer: number
  fasting: number
  gratitude: number
  lastUpdated: string  // ISO date
}

export interface CalendarDay {
  date: Date
  tithi: number
  tithiName: string
  paksha: Paksha
  festivals: Festival[]
  isToday: boolean
  isSaturday: boolean
  isSunday: boolean
  isEkadashi: boolean
  isPurnima: boolean
  isAmavasya: boolean
}

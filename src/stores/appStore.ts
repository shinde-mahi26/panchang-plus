import { create } from 'zustand'
import type { UserPrefs, Language, Theme, GeoLocation, CalendarSystem, User, OnboardingStep } from '../types'

interface AppState {
  prefs: UserPrefs
  darkMode: boolean
  activeTab: string

  // Auth & onboarding
  user: User | null
  hasOnboarded: boolean
  onboardingStep: OnboardingStep

  setLanguage: (lang: Language) => void
  /** Picking a theme also updates darkMode — light themes flip to light mode automatically */
  setTheme: (theme: Theme) => void
  setLocation: (loc: GeoLocation) => void
  setCalendarSystem: (system: CalendarSystem) => void
  setDarkMode: (dark: boolean) => void
  setActiveTab: (tab: string) => void
  incrementStreak: (type: 'prayer' | 'fasting' | 'gratitude') => void

  setUser: (user: User | null) => void
  setHasOnboarded: (v: boolean) => void
  setOnboardingStep: (step: OnboardingStep) => void
  completeOnboarding: (user: User) => void
}

/** Themes that run in light mode — all others default to dark */
const LIGHT_THEMES = new Set<Theme>(['vedic-sunrise'])

const DEFAULT_LOCATION: GeoLocation = {
  lat: 19.0760,
  lng: 72.8777,
  city: 'Mumbai',
  timezone: 'Asia/Kolkata',
  timezoneOffset: 330,  // IST = UTC+5:30
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  hasOnboarded: false,
  onboardingStep: 'splash',

  prefs: {
    language: 'en',
    theme: 'vedic-sunrise',   // ← warm cream light theme is now the default
    location: DEFAULT_LOCATION,
    calendarSystem: 'amanta',
    rashi: 1,
    nakshatra: 1,
    sampradaya: 'Smarta',
    gotra: '',
    notifications: true,
    streaks: {
      prayer: 7,
      fasting: 3,
      gratitude: 12,
      lastUpdated: new Date().toISOString().split('T')[0],
    },
  },
  darkMode: false,             // ← light mode on by default (matches vedic-sunrise)
  activeTab: 'today',

  setLanguage: (lang) => set((s) => ({ prefs: { ...s.prefs, language: lang } })),

  // Choosing a theme automatically switches dark/light mode to match
  setTheme: (theme) => set((s) => ({
    prefs: { ...s.prefs, theme },
    darkMode: !LIGHT_THEMES.has(theme),
  })),

  setLocation: (loc) => set((s) => ({ prefs: { ...s.prefs, location: loc } })),
  setCalendarSystem: (system) => set((s) => ({ prefs: { ...s.prefs, calendarSystem: system } })),

  // Users can still override dark/light independently from Settings
  setDarkMode: (dark) => set({ darkMode: dark }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  incrementStreak: (type) => set((s) => ({
    prefs: {
      ...s.prefs,
      streaks: {
        ...s.prefs.streaks,
        [type]: s.prefs.streaks[type] + 1,
        lastUpdated: new Date().toISOString().split('T')[0],
      }
    }
  })),

  setUser: (user) => set({ user }),
  setHasOnboarded: (v) => set({ hasOnboarded: v }),
  setOnboardingStep: (step) => set({ onboardingStep: step }),
  completeOnboarding: (user) => set({ user, hasOnboarded: true, onboardingStep: 'complete' }),
}))

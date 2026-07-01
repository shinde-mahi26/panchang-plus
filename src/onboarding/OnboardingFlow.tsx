import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAppStore } from '../stores/appStore'
import type { GeoLocation, Language, Theme, User } from '../types'

import { SplashScreen }        from './SplashScreen'
import { WelcomeScreen }       from './WelcomeScreen'
import { LanguageScreen }      from './LanguageScreen'
import { AuthScreen }          from './AuthScreen'
import { OTPScreen }           from './OTPScreen'
import { LocationScreen }      from './LocationScreen'
import { RashiScreen }         from './RashiScreen'
import { SampradayaScreen }    from './SampradayaScreen'
import { ThemeScreen }         from './ThemeScreen'
import { NotificationsScreen } from './NotificationsScreen'
import { CompleteScreen }      from './CompleteScreen'
import clsx from 'clsx'

type Step =
  | 'splash' | 'welcome' | 'language' | 'auth' | 'otp'
  | 'location' | 'rashi' | 'sampradaya' | 'theme' | 'notifications' | 'complete'

const STEP_ORDER: Step[] = [
  'splash', 'welcome', 'language', 'auth', 'otp',
  'location', 'rashi', 'sampradaya', 'theme', 'notifications', 'complete',
]

const HIDDEN_CHROME: Step[] = ['splash', 'complete']
const PROGRESS_STEPS: Step[] = ['welcome', 'language', 'auth', 'location', 'rashi', 'sampradaya', 'theme', 'notifications']

// Splash keeps its own dark styling; final setup screens use the app's warm light theme.
const ALWAYS_DARK: Step[] = ['splash']

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
}

export function OnboardingFlow() {
  const { setLanguage, setLocation, setTheme, completeOnboarding, setHasOnboarded, darkMode } = useAppStore()

  const [step, setStep] = useState<Step>('splash')
  const [direction, setDirection] = useState(1)
  const [phone, setPhone] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('panchang_onboarding_step') as Step | null
    if (saved && saved !== 'splash' && saved !== 'complete') setStep(saved)
  }, [])

  const goTo = useCallback((next: Step) => {
    const currIdx = STEP_ORDER.indexOf(step)
    const nextIdx = STEP_ORDER.indexOf(next)
    setDirection(nextIdx >= currIdx ? 1 : -1)
    setStep(next)
    localStorage.setItem('panchang_onboarding_step', next)
  }, [step])

  const goBack = useCallback(() => {
    const idx = STEP_ORDER.indexOf(step)
    if (step === 'otp') { goTo('auth'); return }
    if (idx > 1) goTo(STEP_ORDER[idx - 1])
  }, [step, goTo])

  const handleLanguage    = (lang: Language) => { setLanguage(lang); goTo('auth') }
  const handlePhoneSubmit = (ph: string)     => { setPhone(ph); goTo('otp') }
  const handleVerified    = ()                => goTo('location')
  const handleGuest       = ()                => goTo('location')
  const handleLocation    = (loc: GeoLocation) => { setLocation(loc); goTo('rashi') }
  const handleRashi       = (rashi: number)    => { useAppStore.setState(s => ({ prefs: { ...s.prefs, rashi } })); goTo('sampradaya') }
  const handleSampradaya  = (sampradaya: string) => { useAppStore.setState(s => ({ prefs: { ...s.prefs, sampradaya } })); goTo('theme') }
  const handleTheme       = (theme: Theme)     => { setTheme(theme); goTo('notifications') }
  const handleNotifications = ()               => goTo('complete')

  const handleEnter = () => {
    const user: User = { uid: `guest_${Date.now()}`, phone: phone || undefined, isGuest: !phone, createdAt: new Date().toISOString() }
    completeOnboarding(user)
    localStorage.setItem('panchang_onboarded', '1')
    localStorage.removeItem('panchang_onboarding_step')
    setHasOnboarded(true)
  }

  const showChrome  = !HIDDEN_CHROME.includes(step) && step !== 'otp'
  const progIdx     = PROGRESS_STEPS.indexOf(step)
  const progTotal   = PROGRESS_STEPS.length
  const canGoBack   = STEP_ORDER.indexOf(step) > 1 && step !== 'otp'

  // Screens that always stay dark keep their own bg; light-theme screens use cream
  const screenForcedDark = ALWAYS_DARK.includes(step)
  const useDark = screenForcedDark || darkMode

  return (
    <div className={clsx(
      'h-dvh w-full flex items-stretch justify-center',
      useDark ? 'bg-black' : 'bg-stone-100',
    )}>
      <div className={clsx(
        'flex flex-col w-full max-w-md h-full overflow-hidden',
        useDark ? 'bg-indigo-950' : 'bg-cream',
        useDark
          ? 'sm:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_32px_80px_rgba(0,0,0,0.8)]'
          : 'sm:shadow-[0_0_0_1px_rgba(200,150,60,0.18),0_24px_60px_rgba(180,100,20,0.12)]',
      )}>

        {/* Light mode warm decorative glow */}
        {!useDark && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-56 rounded-full bg-saffron-200/50 blur-3xl" />
            <div className="absolute top-1/3 -right-10 w-40 h-40 rounded-full bg-amber-100/70 blur-2xl" />
          </div>
        )}

        {/* iOS safe-area top */}
        <div className="shrink-0" style={{ height: 'env(safe-area-inset-top, 0px)' }} />

        {/* Chrome: back button + progress dots */}
        {showChrome && (
          <div className="relative z-10 shrink-0 flex items-center justify-between px-5 py-3">
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: canGoBack ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              onClick={goBack}
              disabled={!canGoBack}
              className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center',
                useDark ? 'bg-white/10' : 'bg-black/8',
              )}
            >
              <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none">
                <path d="M10 12L6 8l4-4" stroke={useDark ? 'white' : '#374151'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>

            <div className="flex items-center gap-1.5">
              {PROGRESS_STEPS.map((s, i) => (
                <motion.div
                  key={s}
                  animate={{ width: i === progIdx ? 20 : 6, opacity: i <= progIdx ? 1 : 0.3 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className={clsx(
                    'h-1.5 rounded-full',
                    i <= progIdx
                      ? 'bg-saffron-400'
                      : useDark ? 'bg-white/20' : 'bg-black/15',
                  )}
                />
              ))}
            </div>

            <span className={clsx('text-xs font-medium tabular-nums', useDark ? 'text-white/30' : 'text-gray-400')}>
              {progIdx >= 0 ? `${progIdx + 1}/${progTotal}` : ''}
            </span>
          </div>
        )}

        {/* Screen area */}
        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'tween', duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0"
            >
              {step === 'splash'        && <SplashScreen onDone={() => goTo('welcome')} />}
              {step === 'welcome'       && <WelcomeScreen onNext={() => goTo('language')} />}
              {step === 'language'      && <LanguageScreen onNext={handleLanguage} />}
              {step === 'auth'          && <AuthScreen onPhoneSubmit={handlePhoneSubmit} onGuest={handleGuest} />}
              {step === 'otp'           && <OTPScreen phone={phone} onVerified={handleVerified} onBack={() => goTo('auth')} />}
              {step === 'location'      && <LocationScreen onNext={handleLocation} />}
              {step === 'rashi'         && <RashiScreen onNext={handleRashi} />}
              {step === 'sampradaya'    && <SampradayaScreen onNext={handleSampradaya} />}
              {step === 'theme'         && <ThemeScreen onNext={handleTheme} />}
              {step === 'notifications' && <NotificationsScreen onNext={handleNotifications} />}
              {step === 'complete'      && <CompleteScreen onEnter={handleEnter} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

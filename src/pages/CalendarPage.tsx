import { useAppStore } from '../stores/appStore'
import { CalendarGrid } from '../components/CalendarGrid'
import clsx from 'clsx'

export function CalendarPage() {
  const { prefs, darkMode } = useAppStore()
  const { language: lang, location, calendarSystem } = prefs

  if (!location) {
    return (
      <div className="py-12 text-center text-white/40">
        Location required for Panchang calculations.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Calendar system toggle */}
      <div className={clsx('flex gap-1 p-1 rounded-2xl self-start', darkMode ? 'bg-white/5' : 'bg-black/5')}>
        {(['amanta', 'purnimanta'] as const).map(sys => (
          <button key={sys}
            onClick={() => useAppStore.getState().setCalendarSystem(sys)}
            className={clsx(
              'px-3 py-1.5 rounded-xl text-xs font-medium transition-all',
              calendarSystem === sys
                ? 'bg-saffron-400 text-white shadow-sm'
                : darkMode ? 'text-white/50' : 'text-black/50',
            )}
          >
            {sys === 'amanta' ? 'Amanta' : 'Purnimanta'}
          </button>
        ))}
      </div>

      {/* CalendarGrid handles its own selected-day inline expansion */}
      <CalendarGrid
        location={location}
        lang={lang}
        darkMode={darkMode}
        onDaySelect={() => {/* handled internally */}}
      />
    </div>
  )
}

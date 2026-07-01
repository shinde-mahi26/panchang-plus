/**
 * Core astronomical engine for Panchang calculations.
 * Implements simplified but accurate algorithms from Jean Meeus
 * "Astronomical Algorithms" (2nd ed.) with Lahiri ayanamsa.
 */

const DEG = Math.PI / 180
const RAD = 180 / Math.PI

// Julian Day from calendar date (Gregorian)
export function julianDay(year: number, month: number, day: number, hourUT = 12): number {
  if (month <= 2) { year -= 1; month += 12 }
  const A = Math.floor(year / 100)
  const B = 2 - A + Math.floor(A / 4)
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5 + hourUT / 24
}

// Centuries from J2000.0
export function T(jd: number): number {
  return (jd - 2451545.0) / 36525.0
}

// Normalize angle to [0, 360)
export function norm360(a: number): number {
  return ((a % 360) + 360) % 360
}

// Tropical solar longitude (degrees) — Meeus Ch.25 low-precision
export function sunLongitudeTropical(jd: number): number {
  const t = T(jd)
  const L0 = norm360(280.46646 + 36000.76983 * t + 0.0003032 * t * t)
  const M = norm360(357.52911 + 35999.05029 * t - 0.0001537 * t * t)
  const Mr = M * DEG
  const C = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(Mr)
           + (0.019993 - 0.000101 * t) * Math.sin(2 * Mr)
           + 0.000289 * Math.sin(3 * Mr)
  return norm360(L0 + C)
}

// Tropical lunar longitude (degrees) — Meeus Ch.47 simplified
export function moonLongitudeTropical(jd: number): number {
  const t = T(jd)
  // Fundamental arguments
  const L  = norm360(218.3164477 + 481267.88123421 * t - 0.0015786 * t * t)  // Moon mean longitude
  const M  = norm360(357.5291092 + 35999.0502909  * t - 0.0001536 * t * t)   // Sun mean anomaly
  const Mp = norm360(134.9633964 + 477198.8675055  * t + 0.0087414 * t * t)   // Moon mean anomaly
  const D  = norm360(297.8501921 + 445267.1114034  * t - 0.0018819 * t * t)   // Moon mean elongation
  const F  = norm360(93.2720950  + 483202.0175233  * t - 0.0036539 * t * t)   // Moon arg of latitude
  const E  = 1 - 0.002516 * t - 0.0000074 * t * t

  const terms: [number, number, number, number, number][] = [
    [0, 0, 1, 0, 6288774],
    [2, 0,-1, 0, 1274027],
    [2, 0, 0, 0,  658314],
    [0, 0, 2, 0,  213618],
    [0, 1, 0, 0, -185116],
    [0, 0, 0, 2, -114332],
    [2, 0,-2, 0,   58793],
    [2,-1,-1, 0,   57066],
    [2, 0, 1, 0,   53322],
    [2,-1, 0, 0,   45758],
    [0, 1,-1, 0,  -40923],
    [1, 0, 0, 0,  -34720],
    [0, 1, 1, 0,  -30383],
    [2, 0, 0,-2,   15327],
    [0, 0, 1, 2,  -12528],
    [0, 0, 1,-2,   10980],
    [4, 0,-1, 0,   10675],
    [0, 0, 3, 0,   10034],
    [4, 0,-2, 0,    8548],
    [2, 1,-1, 0,   -7888],
    [2, 1, 0, 0,   -6766],
    [1, 0,-1, 0,   -5163],
    [1, 1, 0, 0,    4987],
    [2,-1, 1, 0,    4036],
    [2, 0, 2, 0,    3994],
    [4, 0, 0, 0,    3861],
    [2, 0,-3, 0,    3665],
    [0, 1,-2, 0,   -2689],
    [2, 0,-1, 2,   -2602],
    [2,-1,-2, 0,    2390],
    [1, 0, 1, 0,   -2348],
    [2,-2, 0, 0,    2236],
    [0, 1, 2, 0,   -2120],
    [0, 2, 0, 0,   -2069],
    [2,-2,-1, 0,    2048],
    [2, 0, 1,-2,   -1773],
    [2, 0, 0, 2,   -1595],
  ]

  let dL = 0
  for (const [d, m, mp, f, coeff] of terms) {
    const arg = (d * D + m * M + mp * Mp + f * F) * DEG
    const eFactor = Math.abs(m) === 1 ? E : Math.abs(m) === 2 ? E * E : 1
    dL += coeff * eFactor * Math.sin(arg)
  }
  dL /= 1000000 // degrees

  return norm360(L + dL)
}

// Lahiri ayanamsa (degrees) for a given Julian Day
export function lahiriAyanamsa(jd: number): number {
  const t = T(jd)
  // Lahiri ayanamsa at J2000.0 = 23.85274°, rate ~50.27"/yr
  return 23.85274 + 50.27 / 3600 * (jd - 2451545.0) / 365.25
}

// Sidereal longitude = tropical − ayanamsa
export function toSidereal(tropicalLng: number, ayanamsa: number): number {
  return norm360(tropicalLng - ayanamsa)
}

// Tithi: floor((moon_sid - sun_sid) / 12) gives 0-based index [0..29]
export function calcTithi(moonSid: number, sunSid: number): { index: number; elapsed: number } {
  const diff = norm360(moonSid - sunSid)
  const index = Math.floor(diff / 12)          // 0–29
  const elapsed = (diff % 12) / 12             // 0–1 fraction through tithi
  return { index, elapsed }
}

// Nakshatra: floor(moon_sid / (360/27)) gives 0-based index [0..26]
export function calcNakshatra(moonSid: number): { index: number; pada: number; elapsed: number } {
  const nakshatraSpan = 360 / 27
  const index = Math.floor(moonSid / nakshatraSpan)
  const posInNakshatra = moonSid - index * nakshatraSpan
  const elapsed = posInNakshatra / nakshatraSpan
  const pada = Math.floor(posInNakshatra / (nakshatraSpan / 4)) + 1
  return { index, pada: Math.min(pada, 4), elapsed }
}

// Yoga: floor((sun_sid + moon_sid) / (360/27))
export function calcYoga(sunSid: number, moonSid: number): number {
  return Math.floor(norm360(sunSid + moonSid) / (360 / 27))
}

// Karana: each tithi has 2 karanas; index within the repeating cycle
export function calcKarana(moonSid: number, sunSid: number): number {
  const diff = norm360(moonSid - sunSid)
  const halfTithi = Math.floor(diff / 6)   // 0–59 across full cycle
  // Karana 0=Bava,1=Balava,2=Kaulava,3=Taitula,4=Garaja,5=Vanija,6=Vishti,7=Sakuni,8=Chatuspada,9=Naga,10=Kimstughna
  if (halfTithi === 0) return 10           // Kimstughna (fixed)
  if (halfTithi >= 57) return 7 + (halfTithi - 57) // Sakuni, Chatuspada, Naga
  return ((halfTithi - 1) % 7)             // rotating 7
}

// ── Sunrise / Sunset (NOAA algorithm) ──────────────────────────────────────

function calcSunPosition(jd: number): { decl: number; eqTime: number } {
  const t = T(jd)
  const L0 = norm360(280.46646 + 36000.76983 * t)
  const M  = norm360(357.52911 + 35999.05029 * t)
  const Mr = M * DEG
  const C  = (1.914602 - 0.004817 * t) * Math.sin(Mr)
           + 0.019993 * Math.sin(2 * Mr)
  const sunLon = L0 + C
  const omega  = 125.04 - 1934.136 * t
  const lambda = sunLon - 0.00569 - 0.00478 * Math.sin(omega * DEG)
  const epsilon0 = 23.439291 - 0.013004 * t
  const epsilon  = epsilon0 + 0.00256 * Math.cos(omega * DEG)
  const decl = Math.asin(Math.sin(epsilon * DEG) * Math.sin(lambda * DEG)) * RAD
  // Equation of time (minutes)
  const y = Math.tan((epsilon / 2) * DEG) ** 2
  const eqTime = 4 * RAD * (y * Math.sin(2 * L0 * DEG)
    - 2 * 0.016708634 * Math.sin(M * DEG)
    + 4 * 0.016708634 * y * Math.sin(M * DEG) * Math.cos(2 * L0 * DEG)
    - 0.5 * y * y * Math.sin(4 * L0 * DEG)
    - 1.25 * 0.016708634 * 0.016708634 * Math.sin(2 * M * DEG))
  return { decl, eqTime }
}

// Returns sunrise/sunset as minutes from midnight (local solar)
export function calcSunriseSunset(jd: number, lat: number, lng: number): { sunrise: number; sunset: number } {
  const { decl, eqTime } = calcSunPosition(jd)
  const zenith = 90.833 * DEG
  const latR = lat * DEG
  const cosHA = (Math.cos(zenith) - Math.sin(latR) * Math.sin(decl * DEG))
               / (Math.cos(latR) * Math.cos(decl * DEG))
  if (cosHA < -1 || cosHA > 1) {
    // Sun never sets / never rises
    return cosHA < -1 ? { sunrise: 0, sunset: 1440 } : { sunrise: 720, sunset: 720 }
  }
  const HA = Math.acos(cosHA) * RAD
  const solarNoon = (720 - 4 * lng - eqTime)         // minutes from midnight UTC
  const sunrise = solarNoon - HA * 4
  const sunset  = solarNoon + HA * 4
  return { sunrise, sunset }
}

// Returns moonrise as minutes from midnight UTC (simplified)
export function calcMoonriseMoonset(jd: number, lat: number, lng: number): { moonrise: number | null; moonset: number | null } {
  // Iterate hourly to find when moon crosses horizon
  let prevAlt = getMoonAltitude(jd, lat, lng, 0)
  let moonrise: number | null = null
  let moonset: number | null = null

  for (let h = 1; h <= 24; h++) {
    const alt = getMoonAltitude(jd, lat, lng, h)
    if (moonrise === null && prevAlt < 0 && alt >= 0) {
      moonrise = (h - 1 + (0 - prevAlt) / (alt - prevAlt)) * 60
    }
    if (moonset === null && prevAlt >= 0 && alt < 0) {
      moonset = (h - 1 + (prevAlt - 0) / (prevAlt - alt)) * 60
    }
    prevAlt = alt
  }
  return { moonrise, moonset }
}

function getMoonAltitude(jd: number, lat: number, lng: number, hour: number): number {
  const jdH = jd - 0.5 + hour / 24
  const moonLon = moonLongitudeTropical(jdH) * DEG
  // Simplified altitude: approximate declination from ecliptic longitude
  const eps = 23.44 * DEG
  const decl = Math.asin(Math.sin(eps) * Math.sin(moonLon))
  // Hour angle from local sidereal time approximation
  const LST = (280.46061837 + 360.98564736629 * (jdH - 2451545) + lng) * DEG
  const HA = LST - Math.atan2(Math.sin(moonLon), Math.cos(moonLon) * Math.cos(eps) - Math.tan(decl) * 0)
  const latR = lat * DEG
  return Math.asin(Math.sin(latR) * Math.sin(decl) + Math.cos(latR) * Math.cos(decl) * Math.cos(HA)) * RAD
}

// ── Rahu Kaal / Yamaganda / Gulika ─────────────────────────────────────────
// Day divided into 8 equal parts from sunrise to sunset.
// Order for each weekday (0=Sun): Rahu, Yamaganda, Gulika

const RAHU_PERIOD   = [8, 2, 7, 5, 6, 4, 3]  // 1-indexed period for Sun..Sat
const YAMAG_PERIOD  = [4, 1, 6, 3, 5, 2, 7]
const GULIKA_PERIOD = [7, 6, 5, 4, 3, 2, 1]

export function calcKaalTimes(
  sunriseMins: number, sunsetMins: number, weekday: number
): { rahuKaal: [number, number]; yamaganda: [number, number]; gulika: [number, number] } {
  const duration = (sunsetMins - sunriseMins) / 8
  const r = RAHU_PERIOD[weekday] - 1
  const y = YAMAG_PERIOD[weekday] - 1
  const g = GULIKA_PERIOD[weekday] - 1
  return {
    rahuKaal:  [sunriseMins + r * duration, sunriseMins + (r + 1) * duration],
    yamaganda: [sunriseMins + y * duration, sunriseMins + (y + 1) * duration],
    gulika:    [sunriseMins + g * duration, sunriseMins + (g + 1) * duration],
  }
}

// Abhijit muhurat: middle 48-min window around solar noon
export function calcAbhijitMuhurat(sunriseMins: number, sunsetMins: number): [number, number] {
  const noon = (sunriseMins + sunsetMins) / 2
  return [noon - 24, noon + 24]
}

// Brahma muhurat: 1h36m before sunrise, lasts 48 min
export function calcBrahmaMuhurat(sunriseMins: number): [number, number] {
  return [sunriseMins - 96, sunriseMins - 48]
}

// ── Choghadiya ──────────────────────────────────────────────────────────────
// Day choghadiya: 8 periods, each 1/8 of day-length
// Night choghadiya: 8 periods, each 1/8 of night-length
// Starting choghadiya by weekday (0=Sun):
const DAY_START   = [5, 1, 6, 3, 4, 2, 7] // Udveg,Amrit,Rog,Labh,Shubh,Char,Kaal index (0-based)
const NIGHT_START = [4, 2, 7, 5, 6, 4, 3]

const CHOGHADIYA_NAMES = ['Udveg','Amrit','Rog','Labh','Shubh','Char','Kaal','Udveg']
const CHOGHADIYA_HI    = ['उद्वेग','अमृत','रोग','लाभ','शुभ','चर','काल','उद्वेग']
const CHOGHADIYA_QUALITY: Array<'good'|'bad'|'neutral'> = ['bad','good','bad','good','good','neutral','bad','bad']
const CHOGHADIYA_ACTIVITY = ['Avoid new work','Best for all tasks','Avoid travel','Business & money','Auspicious tasks','Travel & movement','Avoid all tasks','Avoid new work']

const CHOG_CYCLE = [0,1,2,3,4,5,6,0,1,2,3,4,5,6,0,1] // 16 slots from any start

export function calcChoghadiya(
  sunriseMins: number, sunsetMins: number, weekday: number
): Array<{ name: string; nameHi: string; quality: 'good'|'bad'|'neutral'; start: number; end: number; activity: string }> {
  const dayDur    = (sunsetMins  - sunriseMins) / 8
  const nightDur  = (sunriseMins + 1440 - sunsetMins) / 8
  const result = []

  let startIdx = DAY_START[weekday]
  for (let i = 0; i < 8; i++) {
    const idx = CHOG_CYCLE[(startIdx + i) % 8]
    result.push({
      name: CHOGHADIYA_NAMES[idx], nameHi: CHOGHADIYA_HI[idx],
      quality: CHOGHADIYA_QUALITY[idx],
      start: sunriseMins + i * dayDur,
      end:   sunriseMins + (i + 1) * dayDur,
      activity: CHOGHADIYA_ACTIVITY[idx],
    })
  }
  const nightStartIdx = NIGHT_START[weekday]
  for (let i = 0; i < 8; i++) {
    const idx = CHOG_CYCLE[(nightStartIdx + i) % 8]
    result.push({
      name: CHOGHADIYA_NAMES[idx], nameHi: CHOGHADIYA_HI[idx],
      quality: CHOGHADIYA_QUALITY[idx],
      start: sunsetMins + i * nightDur,
      end:   sunsetMins + (i + 1) * nightDur,
      activity: CHOGHADIYA_ACTIVITY[idx],
    })
  }
  return result
}

// ── Vikram Samvat ───────────────────────────────────────────────────────────
// Approximate: Vikram Samvat year = Gregorian year + 56/57
export function vikramSamvat(gregorianYear: number, gregorianMonth: number): number {
  // Vikram year starts in Chaitra (March/April). Before that, add 56, after add 57.
  return gregorianYear + (gregorianMonth < 4 ? 56 : 57)
}

export function shakaSamvat(gregorianYear: number, gregorianMonth: number): number {
  return gregorianYear + (gregorianMonth < 4 ? -79 : -78)
}

// ── Hindu Lunar Month ───────────────────────────────────────────────────────
export const MASA_NAMES = [
  'Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada',
  'Ashwin','Kartik','Margashirsha','Paush','Magha','Phalguna'
]

export function getMasaIndex(sunSid: number): number {
  return Math.floor(sunSid / 30) % 12
}

import type { PanchangData, GeoLocation, Tithi, Nakshatra, Yoga, Karana, Vaar, SunTimes, TimeRange, Choghadiya, Paksha } from '../types'
import {
  julianDay, lahiriAyanamsa, toSidereal,
  sunLongitudeTropical, moonLongitudeTropical,
  calcTithi, calcNakshatra, calcYoga, calcKarana,
  calcSunriseSunset, calcMoonriseMoonset,
  calcKaalTimes, calcAbhijitMuhurat, calcBrahmaMuhurat,
  calcChoghadiya, vikramSamvat, shakaSamvat, getMasaIndex, MASA_NAMES,
} from './astronomy'

const TITHI_NAMES = [
  'Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami',
  'Shashthi','Saptami','Ashtami','Navami','Dashami',
  'Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Purnima/Amavasya'
]
const TITHI_HI = [
  'प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी',
  'षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी',
  'एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','पूर्णिमा/अमावस्या'
]
const TITHI_MR = [
  'प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी',
  'षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी',
  'एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','पौर्णिमा/अमावस्या'
]
const TITHI_DEITIES = [
  'Agni','Brahma','Gauri','Ganesha','Naga','Karttikeya','Surya','Shiva',
  'Durga','Yama','Vishnu','Vishnu','Kama','Shiva','Chandra/Pitrs'
]

const NAKSHATRA_NAMES = [
  'Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra',
  'Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni',
  'Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha',
  'Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishtha',
  'Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'
]
const NAKSHATRA_HI = [
  'अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा',
  'पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्व फाल्गुनी','उत्तर फाल्गुनी',
  'हस्त','चित्रा','स्वाती','विशाखा','अनुराधा','ज्येष्ठा',
  'मूल','पूर्वाषाढा','उत्तराषाढा','श्रवण','धनिष्ठा',
  'शतभिषा','पूर्व भाद्रपद','उत्तर भाद्रपद','रेवती'
]
const NAKSHATRA_DEITIES = [
  'Ashwini Kumaras','Yama','Agni','Brahma','Chandra','Rudra',
  'Aditi','Brihaspati','Sarpa','Pitrs','Aryama','Bhaga',
  'Surya','Vishwakarma','Vayu','Indra-Agni','Mitra','Indra',
  'Nirrti','Apah','Vishvedeva','Vishnu','Ashta-Vasus',
  'Varuna','Aja Ekapada','Ahir Budhnya','Pushan'
]
const NAKSHATRA_SYMBOLS = [
  '🐴','🔺','🔪','🐄','🦌','💎','🏹','🌸','🐍','👑',
  '🛏️','🛏️','✋','✨','🌬️','⚖️','🪷','💎','🌿','🐘',
  '🐘','👂','🪘','⭕','⚔️','🐠','🐟'
]

const YOGA_NAMES = [
  'Vishkambha','Preeti','Ayushman','Saubhagya','Shobhana','Atiganda',
  'Sukarma','Dhriti','Shula','Ganda','Vriddhi','Dhruva',
  'Vyaghata','Harshana','Vajra','Siddhi','Vyatipata','Variyan',
  'Parigha','Shiva','Siddha','Sadhya','Shubha','Shukla',
  'Brahma','Mahendra','Vaidhriti'
]
const YOGA_HI = [
  'विष्कम्भ','प्रीति','आयुष्मान','सौभाग्य','शोभन','अतिगण्ड',
  'सुकर्मा','धृति','शूल','गण्ड','वृद्धि','ध्रुव',
  'व्याघात','हर्षण','वज्र','सिद्धि','व्यतिपात','वरीयान',
  'परिघ','शिव','सिद्ध','साध्य','शुभ','शुक्ल',
  'ब्रह्म','महेन्द्र','वैधृति'
]
const YOGA_INAUSPICIOUS = new Set([0, 5, 8, 9, 16, 18, 26])

const KARANA_NAMES = [
  'Bava','Balava','Kaulava','Taitula','Garaja','Vanija','Vishti',
  'Sakuni','Chatushpada','Naga','Kimstughna'
]
const KARANA_HI = [
  'बव','बालव','कौलव','तैतुल','गरज','वणिज','विष्टि',
  'शकुनि','चतुष्पाद','नाग','किंस्तुघ्न'
]

const VAAR_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const VAAR_HI    = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार']
const VAAR_MR    = ['रविवार','सोमवार','मंगळवार','बुधवार','गुरुवार','शुक्रवार','शनिवार']
const VAAR_LORDS = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn']

function minsToDate(base: Date, minutes: number): Date {
  const d = new Date(base)
  d.setHours(0, 0, 0, 0)
  d.setMinutes(d.getMinutes() + minutes)
  return d
}

function minsToDateUTC(base: Date, utcMinutes: number, tzOffsetMins: number): Date {
  const localMins = utcMinutes + tzOffsetMins
  const d = new Date(base)
  d.setHours(0, 0, 0, 0)
  d.setMinutes(localMins)
  return d
}

export function computePanchang(date: Date, location: GeoLocation): PanchangData {
  const { lat, lng, timezoneOffset } = location
  const y = date.getFullYear(), m = date.getMonth() + 1, day = date.getDate()

  // JD at local noon (convert to UTC)
  const utcHour = 12 - timezoneOffset / 60
  const jd = julianDay(y, m, day, utcHour)
  const ayanamsa = lahiriAyanamsa(jd)

  const sunTrop  = sunLongitudeTropical(jd)
  const moonTrop = moonLongitudeTropical(jd)
  const sunSid   = toSidereal(sunTrop, ayanamsa)
  const moonSid  = toSidereal(moonTrop, ayanamsa)

  // Tithi
  const { index: tithiIdx } = calcTithi(moonSid, sunSid)
  const paksha: Paksha = tithiIdx < 15 ? 'shukla' : 'krishna'
  const tithiInPaksha = tithiIdx % 15
  const tithiNum = tithiIdx + 1  // 1–30

  const tithi: Tithi = {
    number: tithiNum,
    name: tithiIdx === 14 ? (paksha === 'shukla' ? 'Purnima' : 'Purnima')
         : tithiIdx === 29 ? 'Amavasya'
         : TITHI_NAMES[tithiInPaksha] ?? TITHI_NAMES[14],
    nameHi: tithiIdx === 29 ? 'अमावस्या' : TITHI_HI[tithiInPaksha] ?? TITHI_HI[14],
    nameMr: tithiIdx === 29 ? 'अमावास्या' : TITHI_MR[tithiInPaksha] ?? TITHI_MR[14],
    paksha,
    startTime: date,
    endTime: date,
    deity: TITHI_DEITIES[tithiInPaksha] ?? 'Vishnu',
  }

  // Nakshatra
  const { index: nIdx, pada } = calcNakshatra(moonSid)
  const nakshatra: Nakshatra = {
    number: nIdx + 1,
    name: NAKSHATRA_NAMES[nIdx],
    nameHi: NAKSHATRA_HI[nIdx],
    nameMr: NAKSHATRA_HI[nIdx],
    pada,
    startTime: date,
    endTime: date,
    deity: NAKSHATRA_DEITIES[nIdx],
    symbol: NAKSHATRA_SYMBOLS[nIdx],
  }

  // Yoga
  const yIdx = calcYoga(sunSid, moonSid)
  const yoga: Yoga = {
    number: yIdx + 1,
    name: YOGA_NAMES[yIdx],
    nameHi: YOGA_HI[yIdx],
    inauspicious: YOGA_INAUSPICIOUS.has(yIdx),
  }

  // Karana
  const kIdx = calcKarana(moonSid, sunSid)
  const isFixed = kIdx >= 7
  const karana: Karana = {
    number: kIdx + 1,
    name: KARANA_NAMES[kIdx],
    nameHi: KARANA_HI[kIdx],
    type: isFixed ? 'sthira' : 'chara',
  }

  // Vaar
  const weekday = date.getDay()
  const vaar: Vaar = {
    number: weekday,
    name: VAAR_NAMES[weekday],
    nameHi: VAAR_HI[weekday],
    nameMr: VAAR_MR[weekday],
    lord: VAAR_LORDS[weekday],
  }

  // Sunrise / Sunset
  const { sunrise: srMins, sunset: ssMins } = calcSunriseSunset(jd, lat, lng)
  const { moonrise: mrMins, moonset: msMins } = calcMoonriseMoonset(jd, lat, lng)

  const sunTimes: SunTimes = {
    sunrise:  minsToDateUTC(date, srMins, timezoneOffset),
    sunset:   minsToDateUTC(date, ssMins, timezoneOffset),
    moonrise: mrMins !== null ? minsToDateUTC(date, mrMins, timezoneOffset) : null,
    moonset:  msMins !== null ? minsToDateUTC(date, msMins, timezoneOffset) : null,
  }

  // Rahu Kaal, Yamaganda, Gulika
  const { rahuKaal, yamaganda, gulika } = calcKaalTimes(srMins, ssMins, weekday)
  const toRange = ([s, e]: [number, number]): TimeRange => ({
    start: minsToDateUTC(date, s, timezoneOffset),
    end:   minsToDateUTC(date, e, timezoneOffset),
  })

  // Abhijit + Brahma
  const [abStart, abEnd] = calcAbhijitMuhurat(srMins, ssMins)
  const [brStart, brEnd] = calcBrahmaMuhurat(srMins)

  // Choghadiya
  const chogRaw = calcChoghadiya(srMins, ssMins, weekday)
  const choghadiya: Choghadiya[] = chogRaw.map((c, i) => ({
    period: i + 1,
    name: c.name, nameHi: c.nameHi,
    quality: c.quality,
    start: minsToDateUTC(date, c.start, timezoneOffset),
    end:   minsToDateUTC(date, c.end, timezoneOffset),
    activity: c.activity,
  }))

  // Samvat
  const masaIdx = getMasaIndex(sunSid)

  return {
    date,
    tithi, nakshatra, yoga, karana, vaar,
    sunTimes,
    rahuKaal:       toRange(rahuKaal),
    yamaganda:      toRange(yamaganda),
    gulika:         toRange(gulika),
    abhijitMuhurat: { start: minsToDateUTC(date, abStart, timezoneOffset), end: minsToDateUTC(date, abEnd, timezoneOffset) },
    brahmaMuhurat:  { start: minsToDateUTC(date, brStart, timezoneOffset), end: minsToDateUTC(date, brEnd, timezoneOffset) },
    choghadiya,
    vikramSamvat: vikramSamvat(y, m),
    shakaSamvat:  shakaSamvat(y, m),
    masa: MASA_NAMES[masaIdx],
    paksha,
    ayanamsa,
  }
}

export { TITHI_NAMES, NAKSHATRA_NAMES, YOGA_NAMES }

import type { Language } from '../types'

type Translations = Record<string, Record<Language, string>>

const T: Translations = {
  // Navigation
  today:        { en: 'Today', hi: 'आज', mr: 'आज' },
  calendar:     { en: 'Calendar', hi: 'कैलेंडर', mr: 'दिनदर्शिका' },
  festivals:    { en: 'Festivals', hi: 'त्योहार', mr: 'सण' },
  muhurat:      { en: 'Muhurat', hi: 'मुहूर्त', mr: 'मुहूर्त' },
  more:         { en: 'More', hi: 'अधिक', mr: 'आणखी' },

  // Panchang fields
  tithi:        { en: 'Tithi', hi: 'तिथि', mr: 'तिथी' },
  nakshatra:    { en: 'Nakshatra', hi: 'नक्षत्र', mr: 'नक्षत्र' },
  yoga:         { en: 'Yoga', hi: 'योग', mr: 'योग' },
  karana:       { en: 'Karana', hi: 'करण', mr: 'करण' },
  vaar:         { en: 'Vaar', hi: 'वार', mr: 'वार' },
  sunrise:      { en: 'Sunrise', hi: 'सूर्योदय', mr: 'सूर्योदय' },
  sunset:       { en: 'Sunset', hi: 'सूर्यास्त', mr: 'सूर्यास्त' },
  moonrise:     { en: 'Moonrise', hi: 'चन्द्रोदय', mr: 'चंद्रोदय' },
  moonset:      { en: 'Moonset', hi: 'चन्द्रास्त', mr: 'चंद्रास्त' },
  rahuKaal:     { en: 'Rahu Kaal', hi: 'राहु काल', mr: 'राहू काळ' },
  yamaganda:    { en: 'Yamaganda', hi: 'यमगण्ड', mr: 'यमगंड' },
  gulika:       { en: 'Gulika', hi: 'गुलिक', mr: 'गुलिक' },
  abhijit:      { en: 'Abhijit', hi: 'अभिजित', mr: 'अभिजित' },
  brahma:       { en: 'Brahma Muhurat', hi: 'ब्रह्म मुहूर्त', mr: 'ब्रह्म मुहूर्त' },
  choghadiya:   { en: 'Choghadiya', hi: 'चौघड़िया', mr: 'चौघडिया' },
  masa:         { en: 'Hindu Month', hi: 'मास', mr: 'मास' },
  paksha:       { en: 'Paksha', hi: 'पक्ष', mr: 'पक्ष' },
  shukla:       { en: 'Shukla (Waxing)', hi: 'शुक्ल पक्ष', mr: 'शुक्ल पक्ष' },
  krishna:      { en: 'Krishna (Waning)', hi: 'कृष्ण पक्ष', mr: 'कृष्ण पक्ष' },
  samvat:       { en: 'Vikram Samvat', hi: 'विक्रम संवत', mr: 'विक्रम संवत' },
  shaka:        { en: 'Shaka Samvat', hi: 'शक संवत', mr: 'शक संवत' },

  // Time
  auspicious:   { en: 'Auspicious', hi: 'शुभ', mr: 'शुभ' },
  inauspicious: { en: 'Inauspicious', hi: 'अशुभ', mr: 'अशुभ' },
  neutral:      { en: 'Neutral', hi: 'सामान्य', mr: 'सामान्य' },

  // Home screen
  goodMorning:  { en: 'Good Morning', hi: 'सुप्रभात', mr: 'शुभ प्रभात' },
  goodAfternoon:{ en: 'Good Afternoon', hi: 'शुभ दोपहर', mr: 'शुभ दुपार' },
  goodEvening:  { en: 'Good Evening', hi: 'शुभ संध्या', mr: 'शुभ संध्या' },
  todayIs:      { en: 'Today is', hi: 'आज है', mr: 'आज आहे' },
  dailyVibe:    { en: 'Daily Vibe', hi: 'दैनिक भाव', mr: 'दैनंदिन भाव' },
  shareCard:    { en: 'Share', hi: 'शेयर', mr: 'शेअर' },
  viewMore:     { en: 'View More', hi: 'और देखें', mr: 'अधिक पहा' },

  // Mood × Muhurat
  moodMuhurat:  { en: 'Mood × Muhurat', hi: 'मूड × मुहूर्त', mr: 'मूड × मुहूर्त' },
  bestTimeFor:  { en: 'Best time for', hi: 'के लिए सबसे अच्छा समय', mr: 'साठी सर्वोत्तम वेळ' },
  study:        { en: 'Study', hi: 'पढ़ाई', mr: 'अभ्यास' },
  business:     { en: 'Business', hi: 'व्यवसाय', mr: 'व्यवसाय' },
  travel:       { en: 'Travel', hi: 'यात्रा', mr: 'प्रवास' },
  meditation:   { en: 'Meditation', hi: 'ध्यान', mr: 'ध्यान' },
  socialMedia:  { en: 'Post on Social', hi: 'सोशल पोस्ट', mr: 'सोशल पोस्ट' },
  conversation: { en: 'Tough Talk', hi: 'कठिन बातचीत', mr: 'कठीण चर्चा' },
  workout:      { en: 'Workout', hi: 'व्यायाम', mr: 'व्यायाम' },
  newVenture:   { en: 'New Venture', hi: 'नया काम', mr: 'नवीन उद्योग' },

  // Streaks
  streak:       { en: 'Day streak', hi: 'दिन की स्ट्रीक', mr: 'दिवसांची स्ट्रीक' },
  prayer:       { en: 'Prayer', hi: 'प्रार्थना', mr: 'प्रार्थना' },
  fasting:      { en: 'Fasting', hi: 'उपवास', mr: 'उपवास' },
  gratitude:    { en: 'Gratitude', hi: 'कृतज्ञता', mr: 'कृतज्ञता' },
  logToday:     { en: 'Log Today', hi: 'आज लॉग करें', mr: 'आज नोंदवा' },

  // Calendar
  months: {
    en: 'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec',
    hi: 'जन,फ़र,मार्च,अप्रैल,मई,जून,जुल,अग,सित,अक्त,नव,दिस',
    mr: 'जान,फेब,मार्च,एप्रिल,मे,जून,जुलै,ऑग,सप्त,ऑक्ट,नोव्ह,डिस'
  },
  weekdays: {
    en: 'Su,Mo,Tu,We,Th,Fr,Sa',
    hi: 'र,सो,मं,बु,गु,शु,श',
    mr: 'र,सो,मं,बु,गु,शु,श'
  },

  // Festivals
  upcomingFestivals: { en: 'Upcoming', hi: 'आगामी', mr: 'आगामी' },
  katha:       { en: 'Story', hi: 'कथा', mr: 'कथा' },
  rituals:     { en: 'Rituals', hi: 'विधि', mr: 'विधी' },
  samagri:     { en: 'Samagri', hi: 'सामग्री', mr: 'साहित्य' },
  mantra:      { en: 'Mantra', hi: 'मंत्र', mr: 'मंत्र' },
  food:        { en: 'Food', hi: 'भोजन', mr: 'जेवण' },
  culturalNote:{ en: 'Did You Know?', hi: 'क्या आप जानते हैं?', mr: 'तुम्हाला माहीत आहे का?' },

  // Muhurat finder
  muhuratFinder: { en: 'Muhurat Finder', hi: 'मुहूर्त खोजें', mr: 'मुहूर्त शोधा' },
  buyingCar:   { en: 'Buying a vehicle', hi: 'वाहन खरीदना', mr: 'वाहन खरेदी' },
  newBusiness: { en: 'Starting a business', hi: 'व्यवसाय शुरू करना', mr: 'व्यवसाय सुरू करणे' },
  moving:      { en: 'Moving home', hi: 'गृह प्रवेश', mr: 'गृहप्रवेश' },
  marriage:    { en: 'Wedding', hi: 'विवाह', mr: 'विवाह' },
  namingCeremony: { en: 'Naming ceremony', hi: 'नामकरण', mr: 'नामकरण' },

  // Shlok of the day (static)
  shlokOfDay:  { en: 'Shlok of the Day', hi: 'दिन का श्लोक', mr: 'दिनाचा श्लोक' },

  // Settings
  settings:    { en: 'Settings', hi: 'सेटिंग्स', mr: 'सेटिंग्ज' },
  language:    { en: 'Language', hi: 'भाषा', mr: 'भाषा' },
  location:    { en: 'Location', hi: 'स्थान', mr: 'स्थान' },
  theme:       { en: 'Theme', hi: 'थीम', mr: 'थीम' },
  darkMode:    { en: 'Dark Mode', hi: 'डार्क मोड', mr: 'डार्क मोड' },
  amanta:      { en: 'Amanta (South)', hi: 'अमांत', mr: 'अमांत' },
  purnimanta:  { en: 'Purnimanta (North)', hi: 'पूर्णिमांत', mr: 'पौर्णिमांत' },

  // Misc
  copy:        { en: 'Copy', hi: 'कॉपी', mr: 'कॉपी' },
  close:       { en: 'Close', hi: 'बंद', mr: 'बंद' },
  loading:     { en: 'Loading...', hi: 'लोड हो रहा है...', mr: 'लोड होत आहे...' },
  na:          { en: '—', hi: '—', mr: '—' },
}

export function t(key: string, lang: Language): string {
  return T[key]?.[lang] ?? T[key]?.en ?? key
}

export const DAILY_SHLOKS = [
  {
    text: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।',
    transliteration: 'Karmanye vadhikaraste ma phaleshu kadachana.',
    translation: { en: 'You have a right to perform your duties but not to the fruits of your actions.', hi: 'तुम्हारा अधिकार केवल कर्म में है, फल में नहीं।', mr: 'तुम्हाला फक्त कर्म करण्याचा अधिकार आहे, फळाचा नाही.' },
    source: 'Bhagavad Gita 2.47'
  },
  {
    text: 'सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः।',
    transliteration: 'Sarve bhavantu sukhinah. Sarve santu niramayah.',
    translation: { en: 'May all be happy. May all be free from illness.', hi: 'सभी सुखी हों। सभी रोगमुक्त हों।', mr: 'सर्व सुखी होवोत. सर्व निरोगी होवोत.' },
    source: 'Brihadaranyaka Upanishad'
  },
  {
    text: 'यत्र नार्यस्तु पूज्यन्ते रमन्ते तत्र देवताः।',
    transliteration: 'Yatra naryastu pujyante ramante tatra devata.',
    translation: { en: 'Where women are revered, there the gods rejoice.', hi: 'जहाँ नारियों की पूजा होती है, वहाँ देवता प्रसन्न होते हैं।', mr: 'जिथे स्त्रियांचा आदर होतो, तिथे देव प्रसन्न असतात.' },
    source: 'Manusmriti 3.56'
  },
  {
    text: 'अहं ब्रह्मास्मि।',
    transliteration: 'Aham Brahmasmi.',
    translation: { en: 'I am Brahman — the infinite consciousness.', hi: 'मैं ब्रह्म हूँ।', mr: 'मी ब्रह्म आहे.' },
    source: 'Brihadaranyaka Upanishad 1.4.10'
  },
  {
    text: 'तत् त्वम् असि।',
    transliteration: 'Tat tvam asi.',
    translation: { en: 'That thou art — you are the ultimate reality.', hi: 'वह तुम हो।', mr: 'ते तूच आहेस.' },
    source: 'Chandogya Upanishad 6.8.7'
  },
  {
    text: 'वसुधैव कुटुम्बकम्।',
    transliteration: 'Vasudhaiva Kutumbakam.',
    translation: { en: 'The whole world is one family.', hi: 'सम्पूर्ण विश्व एक परिवार है।', mr: 'सारे जग एक कुटुंब आहे.' },
    source: 'Maha Upanishad 6.71'
  },
  {
    text: 'सत्यमेव जयते।',
    transliteration: 'Satyameva jayate.',
    translation: { en: 'Truth alone triumphs.', hi: 'सत्य की ही जीत होती है।', mr: 'सत्याचाच विजय होतो.' },
    source: 'Mundaka Upanishad 3.1.6'
  },
]

export function getDailyShlok(date: Date) {
  const idx = (date.getDate() + date.getMonth() * 7) % DAILY_SHLOKS.length
  return DAILY_SHLOKS[idx]
}

export const DAILY_ACTIONS = [
  (time: string) => ({ en: `Light a diya at ${time} today`, hi: `आज ${time} पर दीप जलाएं`, mr: `आज ${time} ला दीप लावा` }),
  () => ({ en: 'Offer water to the Sun at sunrise', hi: 'सूर्योदय पर सूर्य को अर्घ्य दें', mr: 'सूर्योदयाला सूर्याला अर्घ्य द्या' }),
  () => ({ en: 'Chant your ishta mantra 108 times', hi: 'अपना इष्ट मंत्र १०८ बार जपें', mr: 'आपला इष्ट मंत्र १०८ वेळा जपा' }),
  () => ({ en: 'Read one chapter of the Gita', hi: 'गीता का एक अध्याय पढ़ें', mr: 'गीतेचा एक अध्याय वाचा' }),
  () => ({ en: 'Fast until sunset — water is fine', hi: 'सूर्यास्त तक उपवास — पानी ठीक है', mr: 'सूर्यास्तापर्यंत उपवास — पाणी चालेल' }),
]

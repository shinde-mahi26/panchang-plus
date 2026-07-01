import type { Festival } from '../types'

export const FESTIVALS: Festival[] = [
  // ── January ────────────────────────────────────────────────────────────
  {
    id: 'makar-sankranti', name: 'Makar Sankranti', nameHi: 'मकर संक्रांति', nameMr: 'मकर संक्रांत',
    date: '01-14', month: 1, regions: ['pan-india'], importance: 'major',
    deity: 'Surya', color: '#FF9933', emoji: '🪁',
    katha: {
      en: 'The sun transitions into Capricorn (Makar Rashi), marking the end of the winter solstice. This sacred day symbolizes the journey of the soul towards light and consciousness. Devotees take holy dips in rivers, fly kites, and share til-gur (sesame-jaggery) sweets.',
      hi: 'सूर्य मकर राशि में प्रवेश करता है। यह उत्तरायण का आरंभ है। इस दिन पवित्र स्नान, पतंगबाजी और तिल-गुड़ का दान किया जाता है।',
      mr: 'सूर्य मकर राशीत प्रवेश करतो. या दिवशी तीळगूळ वाटणे आणि "तीळगूळ घ्या, गोड गोड बोला" असे म्हणण्याची परंपरा आहे.'
    },
    rituals: ['Take holy dip at sunrise', 'Offer sesame seeds to Sun', 'Donate til-gur to neighbours', 'Fly kites'],
    ritualsHi: ['सूर्योदय पर पवित्र स्नान', 'सूर्य को तिल अर्पित करें', 'पड़ोसियों को तिल-गुड़ दान करें', 'पतंग उड़ाएं'],
    mantras: [{ text: 'ॐ सूर्याय नमः', transliteration: 'Om Suryaya Namah', meaning: 'Salutations to the Sun god' }],
    samagri: ['Sesame seeds (til)', 'Jaggery (gur)', 'Rice', 'Lentils', 'Turmeric'],
    foods: ['Til-gur laddoo', 'Khichdi', 'Pongal', 'Puran poli'],
    culturalNote: {
      en: 'In Maharashtra, married women exchange haldi-kumkum and til-gur. In Gujarat, the sky fills with colourful kites. In Tamil Nadu this is Pongal — four days of harvest celebration.',
      hi: 'महाराष्ट्र में सुहागन महिलाएं हल्दी-कुमकुम और तिल-गुड़ का आदान-प्रदान करती हैं।',
      mr: 'महाराष्ट्रात सुहासिनी महिला हळदी-कुंकू आणि तीळगूळ देतात.'
    }
  },
  {
    id: 'pongal', name: 'Pongal', nameHi: 'पोंगल', nameMr: 'पोंगल',
    date: '01-14', month: 1, regions: ['south'], importance: 'major',
    deity: 'Surya', color: '#FF6B00', emoji: '🌾',
    katha: {
      en: 'Tamil harvest festival spanning four days — Bhogi, Thai Pongal, Mattu Pongal, and Kaanum Pongal. Rice is boiled in milk until it overflows the pot — a symbol of prosperity and abundance.',
      hi: 'तमिल फसल उत्सव जो चार दिन मनाया जाता है।',
      mr: 'तामिळ कापणी उत्सव.'
    },
    rituals: ['Boil sweet pongal rice', 'Decorate with kolam', 'Worship Sun god', 'Decorate cattle'],
    ritualsHi: ['मीठा पोंगल बनाएं', 'कोलम बनाएं', 'सूर्य पूजा', 'गाय-बैल का श्रृंगार'],
    mantras: [{ text: 'ॐ सूर्याय नमः', transliteration: 'Om Suryaya Namah', meaning: 'Salutations to the Sun god' }],
    samagri: ['Raw rice', 'Milk', 'Jaggery', 'Sugarcane'],
    foods: ['Sweet Pongal', 'Venpongal', 'Sakkarai Pongal'],
    culturalNote: {
      en: 'Pongal is the new year for Tamils. The word "Pongal" means "to boil over" — symbolic of joy overflowing.',
      hi: 'पोंगल तमिलों का नया साल है।',
      mr: 'पोंगल हे तमिळ नवीन वर्ष आहे.'
    }
  },
  // ── February ───────────────────────────────────────────────────────────
  {
    id: 'vasant-panchami', name: 'Vasant Panchami', nameHi: 'वसंत पंचमी', nameMr: 'वसंत पंचमी',
    date: '02-02', month: 2, tithi: 5, paksha: 'shukla', tithiMasa: 'Magha',
    regions: ['pan-india'], importance: 'major',
    deity: 'Saraswati', color: '#FFD700', emoji: '🌸',
    katha: {
      en: 'Saraswati Puja — the goddess of knowledge, music, arts, and wisdom. Students place their books and instruments before her. The colour yellow symbolises the mustard fields in bloom, welcoming spring.',
      hi: 'देवी सरस्वती की पूजा। ज्ञान, संगीत और कला की देवी। पीले वस्त्र पहनने और पीले भोजन की परंपरा।',
      mr: 'सरस्वती देवीची पूजा. विद्यार्थी आपली पुस्तके देवीसमोर ठेवतात.'
    },
    rituals: ['Worship Goddess Saraswati', 'Place books before the goddess', 'Wear yellow clothes', 'Begin new studies'],
    ritualsHi: ['देवी सरस्वती की पूजा', 'पुस्तकें देवी के सामने रखें', 'पीले वस्त्र पहनें', 'नई विद्या आरंभ करें'],
    mantras: [{ text: 'ॐ सरस्वत्यै नमः', transliteration: 'Om Saraswatyai Namah', meaning: 'Salutations to Goddess Saraswati' }],
    samagri: ['Yellow flowers', 'Yellow cloth', 'Books', 'Veena'],
    foods: ['Boondi laddoo', 'Kesari bhat', 'Yellow rice'],
    culturalNote: {
      en: 'In Bengal, Saraswati Puja is a grand festival. Students leave their books before the idol overnight.',
      hi: 'बंगाल में सरस्वती पूजा बड़े धूमधाम से मनाई जाती है।',
      mr: 'बंगालमध्ये सरस्वती पूजा मोठ्या उत्साहाने साजरी होते.'
    }
  },
  {
    id: 'mahashivratri', name: 'Maha Shivratri', nameHi: 'महाशिवरात्रि', nameMr: 'महाशिवरात्री',
    date: '02-26', month: 2, tithi: 14, paksha: 'krishna', tithiMasa: 'Phalguna',
    regions: ['pan-india'], importance: 'major',
    deity: 'Shiva', color: '#3D0B6B', emoji: '🔱',
    katha: {
      en: 'The Great Night of Shiva — the night when Shiva performed the Tandava dance, and when Shiva and Parvati were married according to some traditions. Devotees fast all day, stay awake through the night, and offer bilva leaves, milk, and water to the Shiva linga.',
      hi: 'शिव की महारात्रि। इस रात शिव ने तांडव किया और शिव-पार्वती का विवाह हुआ। भक्त उपवास रखते हैं और रात भर जागते हैं।',
      mr: 'शिवाची महारात्र. या रात्री शिव-पार्वतीचा विवाह झाला. भाविक उपवास करतात आणि जागरण करतात.'
    },
    rituals: ['Fast through the day', 'Night-long vigil (jaagran)', 'Offer bilva to Shivlinga', 'Offer milk abhishek', 'Chant Om Namah Shivaya'],
    ritualsHi: ['दिन भर उपवास', 'रातभर जागरण', 'शिवलिंग पर बेल पत्र चढ़ाएं', 'दूध से अभिषेक', 'ॐ नमः शिवाय का जाप'],
    mantras: [
      { text: 'ॐ नमः शिवाय', transliteration: 'Om Namah Shivaya', meaning: 'Salutations to Shiva' },
      { text: 'महामृत्युञ्जय मन्त्र', transliteration: 'Om Tryambakam Yajamahe...', meaning: 'The great death-conquering mantra' }
    ],
    samagri: ['Bilva leaves (belpatra)', 'Raw milk', 'Honey', 'Bhasma (sacred ash)', 'White flowers'],
    foods: ['Sabudana khichdi', 'Kuttu atta dishes', 'Fruits', 'Milk and sweets'],
    culturalNote: {
      en: 'The Jyotirlingas — 12 sacred abodes of Shiva — are especially crowded. The four prahar pujas happen at midnight, symbolising Shiva\'s four aspects.',
      hi: 'बारह ज्योतिर्लिंगों पर विशेष पूजा होती है। चार पहर की पूजा रात भर होती है।',
      mr: 'बारा ज्योतिर्लिंगांवर विशेष पूजा होते. रात्री चार प्रहर पूजा केली जाते.'
    }
  },
  // ── March ──────────────────────────────────────────────────────────────
  {
    id: 'holi', name: 'Holi', nameHi: 'होली', nameMr: 'होळी',
    date: '03-14', month: 3, tithi: 15, paksha: 'shukla', tithiMasa: 'Phalguna',
    regions: ['pan-india'], importance: 'major',
    deity: 'Krishna / Vishnu', color: '#FF4B8B', emoji: '🎨',
    katha: {
      en: 'The festival of colours celebrates the victory of good over evil. The burning of Holika (Holika Dahan) the night before symbolises the destruction of demonic forces. The next day, Rangwali Holi, people drench each other in colours.',
      hi: 'रंगों का त्योहार। बुराई पर अच्छाई की जीत। होलिका दहन के अगले दिन रंगों से खेला जाता है।',
      mr: 'रंगांचा उत्सव. होळी दहनानंतर धुलिवंदन साजरे होते.'
    },
    rituals: ['Holika Dahan the evening before Purnima', 'Apply gulal and colours', 'Sing Holi songs (faag)', 'Share sweets'],
    ritualsHi: ['पूर्णिमा की शाम होलिका दहन', 'गुलाल और रंग लगाएं', 'फाग गाएं', 'मिठाई बाँटें'],
    mantras: [{ text: 'ॐ नमो भगवते वासुदेवाय', transliteration: 'Om Namo Bhagavate Vasudevaya', meaning: 'Salutations to Lord Vasudeva' }],
    samagri: ['Natural gulal (colours)', 'Wood for Holika', 'Coconut', 'Puffed rice'],
    foods: ['Gujiya', 'Thandai', 'Puran poli', 'Malpua', 'Bhang lassi (optional)'],
    culturalNote: {
      en: 'In Mathura and Vrindavan, Holi is celebrated for 40 days. Barsana\'s Lathmar Holi (women beat men with sticks) is iconic.',
      hi: 'मथुरा-वृंदावन में ४० दिन होली मनाई जाती है। बरसाना की लट्ठमार होली प्रसिद्ध है।',
      mr: 'मथुरा-वृंदावनमध्ये ४० दिवस होळी साजरी होते. बरसान्याची लाठमार होळी प्रसिद्ध आहे.'
    }
  },
  {
    id: 'gudi-padwa', name: 'Gudi Padwa', nameHi: 'गुड़ी पड़वा', nameMr: 'गुढीपाडवा',
    date: '03-30', month: 3, tithi: 1, paksha: 'shukla', tithiMasa: 'Chaitra',
    regions: ['maharashtra'], importance: 'major',
    deity: 'Brahma / Surya', color: '#FF6B00', emoji: '🪔',
    katha: {
      en: 'Maharashtrian New Year — Chaitra Shukla Pratipada. The Gudi (bamboo staff with silk cloth, neem, sugar garland, and inverted copper pot) is erected at the entrance of homes to welcome Lord Brahma\'s creation of the universe and Shivaji Maharaj\'s victories.',
      hi: 'महाराष्ट्रीय नव वर्ष। चैत्र शुक्ल प्रतिपदा को गुड़ी सजाई जाती है।',
      mr: 'महाराष्ट्राचे नवीन वर्ष. चैत्र शुद्ध प्रतिपदेला गुढी उभारली जाते. ब्रह्मदेवाने जगाची निर्मिती केली त्या दिवसाचे स्मरण.'
    },
    rituals: ['Erect Gudi at sunrise', 'Apply oil bath (abhyangasnan)', 'Eat bitter neem leaves with jaggery', 'Puja of Gudi', 'Wear new clothes'],
    ritualsHi: ['सूर्योदय पर गुड़ी सजाएं', 'अभ्यंगस्नान', 'नीम-गुड़ खाएं', 'गुड़ी की पूजा', 'नए वस्त्र पहनें'],
    mantras: [{ text: 'ॐ ब्रह्मणे नमः', transliteration: 'Om Brahmane Namah', meaning: 'Salutations to Lord Brahma' }],
    samagri: ['Bamboo', 'Silk cloth (yellow/red)', 'Neem leaves', 'Sugar garland', 'Copper pot', 'Marigold garland'],
    foods: ['Shrikhand puri', 'Puran poli', 'Batata bhaji', 'Shevayachi kheer', 'Neem-jaggery prasad'],
    culturalNote: {
      en: 'The Gudi symbolises victory — Shivaji Maharaj reportedly erected Gudis after his military victories. Families gather for a traditional feast after the puja.',
      hi: 'गुड़ी विजय का प्रतीक है। शिवाजी महाराज की जीत का उत्सव।',
      mr: 'गुढी विजयाचे प्रतीक आहे. शिवाजी महाराजांच्या विजयानंतर गुढ्या उभारल्या जात होत्या.'
    }
  },
  // ── April ──────────────────────────────────────────────────────────────
  {
    id: 'ram-navami', name: 'Ram Navami', nameHi: 'राम नवमी', nameMr: 'रामनवमी',
    date: '04-06', month: 4, tithi: 9, paksha: 'shukla', tithiMasa: 'Chaitra',
    regions: ['pan-india'], importance: 'major',
    deity: 'Rama', color: '#22C55E', emoji: '🏹',
    katha: {
      en: 'The birth anniversary of Lord Rama — the seventh avatar of Vishnu. Born in Ayodhya on Chaitra Shukla Navami at noon, Rama is the embodiment of dharma, ideal kingship, and devotion.',
      hi: 'भगवान राम का जन्मोत्सव। चैत्र शुक्ल नवमी को दोपहर को अयोध्या में जन्म।',
      mr: 'भगवान रामाचा जन्मोत्सव. चैत्र शुद्ध नवमीला दुपारी अयोध्येत जन्म.'
    },
    rituals: ['Fast on Ram Navami', 'Ram Katha recitation', 'Offer tulsi and flowers to Rama', 'Sing Ram bhajans', 'Procession (shobha yatra)'],
    ritualsHi: ['राम नवमी का उपवास', 'रामकथा', 'राम को तुलसी और फूल चढ़ाएं', 'राम भजन', 'शोभायात्रा'],
    mantras: [{ text: 'श्री राम जय राम जय जय राम', transliteration: 'Shri Ram Jai Ram Jai Jai Ram', meaning: 'Victory to Lord Rama' }],
    samagri: ['Tulsi leaves', 'Yellow flowers', 'Panch amrit', 'Sacred thread'],
    foods: ['Panchamrit', 'Charnamrit', 'Fruits', 'Panjeeri'],
    culturalNote: {
      en: 'Ayodhya holds the grandest celebrations. The Ramlila theatrical tradition began in the 16th century.',
      hi: 'अयोध्या में सबसे बड़ा उत्सव होता है। रामलीला परंपरा 16वीं सदी में शुरू हुई।',
      mr: 'अयोध्येत सर्वात मोठा उत्सव होतो.'
    }
  },
  {
    id: 'ugadi', name: 'Ugadi', nameHi: 'उगादि', nameMr: 'उगादी',
    date: '03-30', month: 3, tithi: 1, paksha: 'shukla', tithiMasa: 'Chaitra',
    regions: ['south'], importance: 'major',
    deity: 'Brahma', color: '#84CC16', emoji: '🌿',
    katha: {
      en: 'Telugu and Kannada New Year. The word Ugadi means "beginning of a new era" (Yuga + Adi). The Panchanga reading tradition on this day tells you the year\'s forecast.',
      hi: 'तेलुगू और कन्नड़ नव वर्ष। उगादि का अर्थ है नए युग का आरंभ।',
      mr: 'तेलुगू आणि कन्नड नवीन वर्ष.'
    },
    rituals: ['Oil bath at sunrise', 'Eat Ugadi pachadi (6 tastes)', 'Panchanga shravanam', 'Wear new clothes'],
    ritualsHi: ['सूर्योदय पर तेल स्नान', 'उगादि पचड़ी खाएं', 'पंचांग श्रवणम', 'नए वस्त्र'],
    mantras: [{ text: 'ॐ ब्रह्मणे नमः', transliteration: 'Om Brahmane Namah', meaning: 'Salutations to Brahma' }],
    samagri: ['Neem flowers', 'Raw mango', 'Tamarind', 'Jaggery', 'Salt', 'Chilli'],
    foods: ['Ugadi Pachadi', 'Bobbatlu', 'Pulihora', 'Obbattu'],
    culturalNote: {
      en: 'The Ugadi Pachadi contains six tastes — sweet, sour, bitter, salt, spicy, and astringent — representing life\'s varied experiences.',
      hi: 'उगादि पचड़ी में छह स्वाद होते हैं जो जीवन के अनुभवों को दर्शाते हैं।',
      mr: 'उगादी पचडीत सहा चव असतात, जे जीवनाच्या विविध अनुभवांचे प्रतीक आहेत.'
    }
  },
  // ── August ─────────────────────────────────────────────────────────────
  {
    id: 'raksha-bandhan', name: 'Raksha Bandhan', nameHi: 'रक्षाबंधन', nameMr: 'रक्षाबंधन',
    date: '08-09', month: 8, tithi: 15, paksha: 'shukla', tithiMasa: 'Shravana',
    regions: ['pan-india'], importance: 'major',
    deity: 'Vishnu', color: '#EC4899', emoji: '🪢',
    katha: {
      en: 'Sisters tie the sacred thread (rakhi) on their brothers\' wrists, and brothers vow to protect them. The tradition dates back to ancient times — Draupadi tied a cloth strip on Krishna\'s wrist.',
      hi: 'बहन भाई की कलाई पर राखी बांधती है और भाई उसकी रक्षा का वचन देता है।',
      mr: 'बहीण भावाच्या मनगटावर राखी बांधते आणि भाऊ तिच्या रक्षणाचे वचन देतो.'
    },
    rituals: ['Sister ties rakhi after puja', 'Brother offers gift', 'Sweets exchange', 'Family gathering'],
    ritualsHi: ['पूजा के बाद राखी बांधें', 'भाई उपहार दें', 'मिठाई खाएं', 'परिवार मिलन'],
    mantras: [{ text: 'येन बद्धो बली राजा...', transliteration: 'Yena baddho Bali Raja...', meaning: 'With the same thread that bound King Bali, I bind you' }],
    samagri: ['Rakhi thread', 'Kumkum', 'Akshata', 'Sweets', 'Aarti plate'],
    foods: ['Mohanthal', 'Besan laddoo', 'Kheer', 'Ghewar'],
    culturalNote: {
      en: 'In Maharashtra, it\'s also Narali Purnima — coconuts are offered to the sea. Fishermen start their new fishing season.',
      hi: 'महाराष्ट्र में नारळी पौर्णिमा। मछुआरे समुद्र को नारियल चढ़ाते हैं।',
      mr: 'महाराष्ट्रात नारळी पौर्णिमा. कोळी समाज समुद्राला नारळ अर्पण करतो.'
    }
  },
  {
    id: 'ganesh-chaturthi', name: 'Ganesh Chaturthi', nameHi: 'गणेश चतुर्थी', nameMr: 'गणेश चतुर्थी',
    date: '08-27', month: 8, tithi: 4, paksha: 'shukla', tithiMasa: 'Bhadrapada',
    regions: ['maharashtra', 'pan-india'], importance: 'major',
    deity: 'Ganesha', color: '#FF9933', emoji: '🐘',
    katha: {
      en: 'Ganesh Chaturthi celebrates the birthday of Lord Ganesha — the elephant-headed god of wisdom and new beginnings. Clay idols of Ganesha are brought home and worshipped for 1.5, 5, or 11 days before immersion in water.',
      hi: 'गणेश चतुर्थी गणेशजी के जन्मदिन का उत्सव है। घर में मूर्ति लाई जाती है और 1.5, 5 या 11 दिन पूजा होती है।',
      mr: 'गणेश चतुर्थी म्हणजे गणपती बाप्पाचे आगमन. घरात मूर्ती आणली जाते. दीड, पाच किंवा अकरा दिवस पूजा होते.'
    },
    rituals: ['Bring Ganesh idol home', 'Shodashopachara puja', 'Modak offering', 'Daily aarti', 'Visarjan (immersion)'],
    ritualsHi: ['गणेश मूर्ति स्थापना', 'षोडशोपचार पूजा', 'मोदक अर्पण', 'दैनिक आरती', 'विसर्जन'],
    mantras: [
      { text: 'ॐ गं गणपतये नमः', transliteration: 'Om Gam Ganapataye Namah', meaning: 'Salutations to Lord Ganesha' },
      { text: 'वक्रतुण्ड महाकाय...', transliteration: 'Vakratunda Mahakaya...', meaning: 'O curved-trunk, large-bodied one...' }
    ],
    samagri: ['Clay Ganesha idol', 'Red flowers', 'Durva grass', 'Modak', 'Red sandalwood'],
    foods: ['Steamed modak', 'Fried modak', 'Puranpoli', 'Ukadiche modak', 'Karanji'],
    culturalNote: {
      en: 'Lokmanya Tilak transformed Ganesh Chaturthi into a community festival in 1893 to bring people together during British rule.',
      hi: 'लोकमान्य तिलक ने 1893 में गणेश उत्सव को सामुदायिक त्योहार बनाया।',
      mr: 'लोकमान्य टिळकांनी 1893 मध्ये गणेश उत्सवाला सार्वजनिक स्वरूप दिले.'
    }
  },
  {
    id: 'krishna-janmashtami', name: 'Krishna Janmashtami', nameHi: 'कृष्ण जन्माष्टमी', nameMr: 'श्रीकृष्ण जन्माष्टमी',
    date: '08-16', month: 8, tithi: 8, paksha: 'krishna', tithiMasa: 'Shravana',
    regions: ['pan-india'], importance: 'major',
    deity: 'Krishna', color: '#1D4ED8', emoji: '🦚',
    katha: {
      en: 'Lord Krishna was born at midnight in the Rohini nakshatra. His birth in prison to Devaki and Vasudeva, who carried him across the flooding Yamuna river to Gokul, is one of the most beloved stories in Hindu tradition.',
      hi: 'भगवान कृष्ण का जन्म रोहिणी नक्षत्र में मध्यरात्रि को हुआ था। बंदीगृह में जन्म और कालिंदी पार।',
      mr: 'श्रीकृष्णाचा जन्म रोहिणी नक्षत्रावर मध्यरात्री झाला. देवकी-वसुदेवाच्या कारागृहात जन्म.'
    },
    rituals: ['Fast until midnight', 'Night kirtan and bhajan', 'Abhishek of Krishna idol at midnight', 'Dahi Handi (Govinda)'],
    ritualsHi: ['मध्यरात्रि तक उपवास', 'रात भर कीर्तन', 'मध्यरात्रि को अभिषेक', 'दही हांडी'],
    mantras: [
      { text: 'ॐ नमो भगवते वासुदेवाय', transliteration: 'Om Namo Bhagavate Vasudevaya', meaning: 'Salutations to Vasudeva' },
      { text: 'हरे कृष्ण हरे कृष्ण...', transliteration: 'Hare Krishna Hare Krishna...', meaning: 'Maha mantra of Krishna' }
    ],
    samagri: ['Butter', 'Milk', 'Curd', 'Tulsi', 'Yellow flowers', 'Peacock feather'],
    foods: ['Makhan mishri', 'Panchamrit', 'Panjiri', 'Makhana kheer'],
    culturalNote: {
      en: 'In Mumbai, Dahi Handi competitions — where teams form human pyramids to break a pot of curd — attract thousands of Govindas.',
      hi: 'मुंबई में दही हांडी में लाखों गोविंदा भाग लेते हैं।',
      mr: 'मुंबईत दही हंडी स्पर्धेत लाखो गोविंदा भाग घेतात.'
    }
  },
  // ── October ────────────────────────────────────────────────────────────
  {
    id: 'navratri', name: 'Navratri', nameHi: 'नवरात्रि', nameMr: 'नवरात्र',
    date: '10-02', month: 10, tithi: 1, paksha: 'shukla', tithiMasa: 'Ashwin',
    regions: ['pan-india'], importance: 'major',
    deity: 'Durga / Shakti', color: '#DC2626', emoji: '🪔',
    katha: {
      en: 'Nine nights of Goddess Durga worship in Ashwin month. Each of the nine nights is dedicated to a different form of Shakti — Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri, and Siddhidatri.',
      hi: 'आश्विन माह में नौ दिन देवी दुर्गा की पूजा। नवदुर्गा — शैलपुत्री से सिद्धिदात्री तक।',
      mr: 'आश्विन महिन्यात नऊ दिवस देवी दुर्गेची पूजा. नवदुर्गांची उपासना.'
    },
    rituals: ['Ghatasthapana (first day)', 'Fasting 9 days', 'Daily goddess puja', 'Garba and Dandiya (evening)', 'Kanya puja (9th day)'],
    ritualsHi: ['घटस्थापना', '9 दिन उपवास', 'दैनिक पूजा', 'गरबा-डांडिया', 'कन्या पूजन'],
    mantras: [{ text: 'या देवी सर्वभूतेषु...', transliteration: 'Ya Devi Sarvabhuteshu...', meaning: 'The goddess who resides in all beings...' }],
    samagri: ['Kalash with water and mango leaves', 'Red flowers', 'Kumkum', 'Nine grains'],
    foods: ['Sabudana khichdi', 'Singhare ki puri', 'Kuttu ka atta dishes', 'Paneer dishes', 'Fruits'],
    culturalNote: {
      en: 'In Gujarat, the Navratri Garba — nine nights of circular dance — is UNESCO listed. In Bengal it\'s Durga Puja, with grandly decorated pandals.',
      hi: 'गुजरात की नवरात्रि गरबा यूनेस्को में सूचीबद्ध है। बंगाल में दुर्गा पूजा।',
      mr: 'गुजरातचा नवरात्र गरबा युनेस्कोने नोंदवला आहे. बंगालमध्ये दुर्गापूजा.'
    }
  },
  {
    id: 'dussehra', name: 'Dussehra (Vijayadashami)', nameHi: 'दशहरा (विजयदशमी)', nameMr: 'दसरा (विजयादशमी)',
    date: '10-02', month: 10, tithi: 10, paksha: 'shukla', tithiMasa: 'Ashwin',
    regions: ['pan-india'], importance: 'major',
    deity: 'Rama / Durga', color: '#F97316', emoji: '⚔️',
    katha: {
      en: 'Vijayadashami marks Rama\'s victory over Ravana, and Durga\'s victory over Mahishasura. Ravana effigies are burnt across India. It\'s also the day to start new ventures — the Shastra Puja tradition began with warriors cleaning and worshipping their weapons.',
      hi: 'राम की रावण पर विजय और दुर्गा की महिषासुर पर विजय का उत्सव। रावण दहन होता है।',
      mr: 'रामाने रावणावर विजय मिळवला. आपट्याची पाने लुटण्याची परंपरा आहे.'
    },
    rituals: ['Shami/Apta puja', 'Ravana effigy burning', 'Shastra puja', 'Exchange apta leaves (as gold)', 'Start new projects'],
    ritualsHi: ['शमी पूजा', 'रावण दहन', 'शस्त्र पूजा', 'आप्त पत्ते देना', 'नए काम शुरू करें'],
    mantras: [{ text: 'ॐ दुर्गायै नमः', transliteration: 'Om Durgayai Namah', meaning: 'Salutations to Durga' }],
    samagri: ['Apta/Shami leaves', 'Gold marigold flowers', 'Weapons (for puja)'],
    foods: ['Jalebi', 'Fafda', 'Puran poli', 'Kheer'],
    culturalNote: {
      en: 'Mysore Dasara is a grand 10-day state festival. The Mysore Palace lights up with 100,000 bulbs.',
      hi: 'मैसूर दशहरा 10 दिन का भव्य उत्सव है।',
      mr: 'म्हैसूर दसरा हे दहा दिवसांचे भव्य राज्योत्सव आहे.'
    }
  },
  {
    id: 'diwali', name: 'Diwali', nameHi: 'दीपावली', nameMr: 'दिवाळी',
    date: '10-20', month: 10, tithi: 15, paksha: 'krishna', tithiMasa: 'Ashwin',
    regions: ['pan-india'], importance: 'major',
    deity: 'Lakshmi / Rama', color: '#F59E0B', emoji: '🪔',
    katha: {
      en: 'The festival of lights — five days of celebration. Dhanteras (Lakshmi puja for wealth), Narak Chaturdashi (defeat of demon Narakasura by Krishna), Lakshmi Puja on Amavasya, Bali Pratipada (Govardhan Puja), and Bhai Dooj.',
      hi: 'रोशनी का त्योहार। धनतेरस, नरक चतुर्दशी, लक्ष्मी पूजा, गोवर्धन पूजा, भाई दूज।',
      mr: 'दिव्यांचा सण. धनत्रयोदशी, नरक चतुर्दशी, लक्ष्मीपूजन, बलिप्रतिपदा, भाऊबीज.'
    },
    rituals: ['Clean and decorate home', 'Light diyas at dusk', 'Lakshmi puja at auspicious muhurat', 'Burst crackers (eco-friendly)', 'Family sweets exchange'],
    ritualsHi: ['घर साफ करें', 'सूर्यास्त पर दीप जलाएं', 'शुभ मुहूर्त पर लक्ष्मी पूजा', 'पटाखे', 'मिठाई बाँटें'],
    mantras: [
      { text: 'ॐ श्री महालक्ष्म्यै नमः', transliteration: 'Om Shri Mahalakshmyai Namah', meaning: 'Salutations to Goddess Mahalakshmi' }
    ],
    samagri: ['Diyas (clay lamps)', 'Oil', 'Cotton wicks', 'Rangoli powder', 'Marigold garlands', 'Coins for Lakshmi'],
    foods: ['Chakli', 'Ladoo', 'Karanji (neureos)', 'Chivda', 'Shankarpali', 'Faral (festive snack mix)'],
    culturalNote: {
      en: 'Diwali coincides with the Jain festival of Mahavir Nirvana, and Sikhs celebrate Bandi Chhor Divas — Guru Hargobind\'s release from Gwalior Fort.',
      hi: 'दीपावली पर जैन महावीर निर्वाण मनाते हैं और सिख बंदी छोड़ दिवस मनाते हैं।',
      mr: 'दिवाळीला जैन महावीर निर्वाण साजरे करतात. शीख बंदी छोड दिवस साजरे करतात.'
    }
  },
  // ── Special Recurring ──────────────────────────────────────────────────
  {
    id: 'ekadashi', name: 'Ekadashi', nameHi: 'एकादशी', nameMr: 'एकादशी',
    date: '00-00', month: 0, tithi: 11, regions: ['pan-india'], importance: 'minor',
    deity: 'Vishnu', color: '#8B5CF6', emoji: '🌙',
    katha: {
      en: 'The 11th tithi of each lunar fortnight is sacred to Lord Vishnu. Fasting on Ekadashi cleanses the body and mind. There are 24 Ekadashis in a year, each with its own name and significance.',
      hi: 'हर पक्ष की एकादशी भगवान विष्णु को समर्पित है। उपवास और विष्णु नाम का जाप।',
      mr: 'प्रत्येक पक्षाची एकादशी भगवान विष्णूला समर्पित. उपवास आणि विष्णुनामाचे स्मरण.'
    },
    rituals: ['Fast (no grains)', 'Vishnu puja', 'Tulsi archana', 'Vishnu Sahasranama recitation', 'Parana next morning'],
    ritualsHi: ['अन्न त्याग (उपवास)', 'विष्णु पूजा', 'तुलसी अर्चन', 'विष्णु सहस्रनाम', 'अगले दिन पारण'],
    mantras: [{ text: 'ॐ नमो नारायणाय', transliteration: 'Om Namo Narayanaya', meaning: 'Salutations to Narayana' }],
    samagri: ['Tulsi leaves', 'Yellow flowers', 'Sandalwood paste'],
    foods: ['Fruits', 'Milk', 'Nuts', 'Sabudana', 'Singhara flour dishes'],
    culturalNote: {
      en: 'Vaikuntha Ekadashi in Margashirsha is the most auspicious. The Tirupati temple opens its Vaikuntha Dwaram (heavenly gate).',
      hi: 'मार्गशीर्ष में वैकुंठ एकादशी सबसे महत्वपूर्ण है।',
      mr: 'मार्गशीर्षातील वैकुंठ एकादशी सर्वात महत्त्वाची.'
    }
  },
]

// Get festivals for a given month (Gregorian)
export function getFestivalsForMonth(month: number): Festival[] {
  return FESTIVALS.filter(f => f.month === month || f.month === 0)
}

// Get festivals for a given date string "MM-DD"
export function getFestivalsForDate(date: Date): Festival[] {
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const dateStr = `${mm}-${dd}`
  return FESTIVALS.filter(f => f.date === dateStr)
}

// Get upcoming festivals (next N days from today)
export function getUpcomingFestivals(from: Date, days = 90): Array<{ festival: Festival; date: Date }> {
  const result: Array<{ festival: Festival; date: Date }> = []
  const to = new Date(from)
  to.setDate(to.getDate() + days)

  for (let d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) {
    const fests = getFestivalsForDate(new Date(d))
    for (const f of fests) {
      result.push({ festival: f, date: new Date(d) })
    }
  }
  return result.slice(0, 20)
}

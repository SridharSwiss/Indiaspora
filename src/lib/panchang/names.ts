// Sanskrit names used by the panchang. Each name is stored once: [common English spelling, Devanagari].
// Other Indian scripts are produced by transliteration from the Devanagari (see script.ts), so a name is
// never translated by hand — it is the same word in a different script.
import type { Place } from "./engine";

export type Name = readonly [en: string, sa: string];
const n = (en: string, sa: string): Name => [en, sa];

export const TITHI: Name[] = [
  n("Pratipada", "प्रतिपदा"), n("Dwitiya", "द्वितीया"), n("Tritiya", "तृतीया"), n("Chaturthi", "चतुर्थी"), n("Panchami", "पञ्चमी"),
  n("Shashthi", "षष्ठी"), n("Saptami", "सप्तमी"), n("Ashtami", "अष्टमी"), n("Navami", "नवमी"), n("Dashami", "दशमी"),
  n("Ekadashi", "एकादशी"), n("Dwadashi", "द्वादशी"), n("Trayodashi", "त्रयोदशी"), n("Chaturdashi", "चतुर्दशी"),
];
export const PURNIMA = n("Purnima", "पूर्णिमा");
export const AMAVASYA = n("Amavasya", "अमावास्या");
/** tithi index 0..29 → name */
export const tithiName = (i: number): Name => (i === 14 ? PURNIMA : i === 29 ? AMAVASYA : TITHI[i % 15]);
export const PAKSHA: Name[] = [n("Shukla Paksha", "शुक्ल पक्ष"), n("Krishna Paksha", "कृष्ण पक्ष")];

export const NAKSHATRA: Name[] = [
  n("Ashwini", "अश्विनी"), n("Bharani", "भरणी"), n("Krittika", "कृत्तिका"), n("Rohini", "रोहिणी"), n("Mrigashira", "मृगशिरा"),
  n("Ardra", "आर्द्रा"), n("Punarvasu", "पुनर्वसु"), n("Pushya", "पुष्य"), n("Ashlesha", "आश्लेषा"), n("Magha", "मघा"),
  n("Purva Phalguni", "पूर्वफल्गुनी"), n("Uttara Phalguni", "उत्तरफल्गुनी"), n("Hasta", "हस्त"), n("Chitra", "चित्रा"), n("Swati", "स्वाती"),
  n("Vishakha", "विशाखा"), n("Anuradha", "अनुराधा"), n("Jyeshtha", "ज्येष्ठा"), n("Mula", "मूल"), n("Purva Ashadha", "पूर्वाषाढा"),
  n("Uttara Ashadha", "उत्तराषाढा"), n("Shravana", "श्रवण"), n("Dhanishta", "धनिष्ठा"), n("Shatabhisha", "शतभिषा"),
  n("Purva Bhadrapada", "पूर्वभाद्रपदा"), n("Uttara Bhadrapada", "उत्तरभाद्रपदा"), n("Revati", "रेवती"),
];
export const YOGA: Name[] = [
  n("Vishkambha", "विष्कम्भ"), n("Priti", "प्रीति"), n("Ayushman", "आयुष्मान्"), n("Saubhagya", "सौभाग्य"), n("Shobhana", "शोभन"),
  n("Atiganda", "अतिगण्ड"), n("Sukarma", "सुकर्मा"), n("Dhriti", "धृति"), n("Shula", "शूल"), n("Ganda", "गण्ड"),
  n("Vriddhi", "वृद्धि"), n("Dhruva", "ध्रुव"), n("Vyaghata", "व्याघात"), n("Harshana", "हर्षण"), n("Vajra", "वज्र"),
  n("Siddhi", "सिद्धि"), n("Vyatipata", "व्यतीपात"), n("Variyana", "वरीयान्"), n("Parigha", "परिघ"), n("Shiva", "शिव"),
  n("Siddha", "सिद्ध"), n("Sadhya", "साध्य"), n("Shubha", "शुभ"), n("Shukla", "शुक्ल"), n("Brahma", "ब्रह्म"),
  n("Indra", "इन्द्र"), n("Vaidhriti", "वैधृति"),
];
export const KARANA: Name[] = [
  n("Bava", "बव"), n("Balava", "बालव"), n("Kaulava", "कौलव"), n("Taitila", "तैतिल"), n("Gara", "गर"), n("Vanija", "वणिज"), n("Vishti (Bhadra)", "विष्टि"),
  n("Shakuni", "शकुनि"), n("Chatushpada", "चतुष्पाद"), n("Naga", "नाग"), n("Kimstughna", "किंस्तुघ्न"),
];
export const VARA: Name[] = [
  n("Ravivara", "रविवार"), n("Somavara", "सोमवार"), n("Mangalavara", "मङ्गलवार"), n("Budhavara", "बुधवार"),
  n("Guruvara", "गुरुवार"), n("Shukravara", "शुक्रवार"), n("Shanivara", "शनिवार"),
];
export const MASA: Name[] = [
  n("Chaitra", "चैत्र"), n("Vaishakha", "वैशाख"), n("Jyeshtha", "ज्येष्ठ"), n("Ashadha", "आषाढ"), n("Shravana", "श्रावण"), n("Bhadrapada", "भाद्रपद"),
  n("Ashwin", "आश्विन"), n("Kartika", "कार्तिक"), n("Margashirsha", "मार्गशीर्ष"), n("Pausha", "पौष"), n("Magha", "माघ"), n("Phalguna", "फाल्गुन"),
];
export const ADHIKA = n("Adhika", "अधिक");
export const RASHI: Name[] = [
  n("Mesha", "मेष"), n("Vrishabha", "वृषभ"), n("Mithuna", "मिथुन"), n("Karka", "कर्क"), n("Simha", "सिंह"), n("Kanya", "कन्या"),
  n("Tula", "तुला"), n("Vrishchika", "वृश्चिक"), n("Dhanu", "धनु"), n("Makara", "मकर"), n("Kumbha", "कुम्भ"), n("Meena", "मीन"),
];
/** Western names of the same twelve signs (keys are translated in the UI). */
export const RASHI_WESTERN = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
export const RITU: Name[] = [
  n("Vasanta", "वसन्त"), n("Grishma", "ग्रीष्म"), n("Varsha", "वर्षा"), n("Sharad", "शरद्"), n("Hemanta", "हेमन्त"), n("Shishira", "शिशिर"),
];
export const RITU_EN = ["spring", "summer", "monsoon", "autumn", "early winter", "late winter"];
export const AYANA: Name[] = [n("Uttarayana", "उत्तरायण"), n("Dakshinayana", "दक्षिणायन")];
export const GRAHA: Name[] = [
  n("Surya", "सूर्य"), n("Chandra", "चन्द्र"), n("Mangala", "मङ्गल"), n("Budha", "बुध"), n("Guru", "गुरु"), n("Shukra", "शुक्र"), n("Shani", "शनि"),
  n("Rahu", "राहु"), n("Ketu", "केतु"),
];
export const GRAHA_WESTERN = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "North lunar node", "South lunar node"];
/** Hora lords are indexed by weekday (0 Sun … 6 Sat) → graha index */
export const WEEKDAY_GRAHA = [0, 1, 2, 3, 4, 5, 6];
export const CHOGHADIYA: Name[] = [
  n("Udveg", "उद्वेग"), n("Chal", "चल"), n("Labh", "लाभ"), n("Amrit", "अमृत"), n("Kaal", "काल"), n("Shubh", "शुभ"), n("Rog", "रोग"),
];
/** 1 good, 0 neutral, -1 avoid */
export const CHOGHADIYA_QUALITY = [-1, 0, 1, 1, -1, 1, -1];

export const SAMVATSARA: Name[] = [
  n("Prabhava", "प्रभव"), n("Vibhava", "विभव"), n("Shukla", "शुक्ल"), n("Pramoda", "प्रमोद"), n("Prajapati", "प्रजापति"), n("Angirasa", "आङ्गिरस"),
  n("Shrimukha", "श्रीमुख"), n("Bhava", "भाव"), n("Yuva", "युव"), n("Dhatri", "धातृ"), n("Ishvara", "ईश्वर"), n("Bahudhanya", "बहुधान्य"),
  n("Pramathi", "प्रमाथी"), n("Vikrama", "विक्रम"), n("Vrisha", "वृष"), n("Chitrabhanu", "चित्रभानु"), n("Subhanu", "सुभानु"), n("Tarana", "तारण"),
  n("Parthiva", "पार्थिव"), n("Vyaya", "व्यय"), n("Sarvajit", "सर्वजित्"), n("Sarvadhari", "सर्वधारी"), n("Virodhi", "विरोधी"), n("Vikriti", "विकृति"),
  n("Khara", "खर"), n("Nandana", "नन्दन"), n("Vijaya", "विजय"), n("Jaya", "जय"), n("Manmatha", "मन्मथ"), n("Durmukhi", "दुर्मुखी"),
  n("Hevilambi", "हेविलम्बी"), n("Vilambi", "विलम्बी"), n("Vikari", "विकारी"), n("Sharvari", "शार्वरी"), n("Plava", "प्लव"), n("Shubhakrit", "शुभकृत्"),
  n("Shobhakrit", "शोभकृत्"), n("Krodhi", "क्रोधी"), n("Vishvavasu", "विश्वावसु"), n("Parabhava", "पराभव"), n("Plavanga", "प्लवङ्ग"), n("Kilaka", "कीलक"),
  n("Saumya", "सौम्य"), n("Sadharana", "साधारण"), n("Virodhikrit", "विरोधिकृत्"), n("Paridhavi", "परिधावी"), n("Pramadi", "प्रमादी"), n("Ananda", "आनन्द"),
  n("Rakshasa", "राक्षस"), n("Nala", "नल"), n("Pingala", "पिङ्गल"), n("Kalayukti", "कालयुक्ति"), n("Siddharthi", "सिद्धार्थी"), n("Raudra", "रौद्र"),
  n("Durmati", "दुर्मति"), n("Dundubhi", "दुन्दुभि"), n("Rudhirodgari", "रुधिरोद्गारी"), n("Raktakshi", "रक्ताक्षी"), n("Krodhana", "क्रोधन"), n("Akshaya", "अक्षय"),
];

// ── festivals and vrats ──────────────────────────────────────────────────────
export const FESTIVAL: Record<string, Name> = {
  ugadi: n("Ugadi / Gudi Padwa", "युगादि"),
  "ram-navami": n("Ram Navami", "रामनवमी"),
  "hanuman-jayanti": n("Hanuman Jayanti", "हनुमज्जयन्ती"),
  "akshaya-tritiya": n("Akshaya Tritiya", "अक्षयतृतीया"),
  "buddha-purnima": n("Buddha Purnima", "बुद्धपूर्णिमा"),
  "rath-yatra": n("Rath Yatra", "रथयात्रा"),
  "guru-purnima": n("Guru Purnima", "गुरुपूर्णिमा"),
  "nag-panchami": n("Nag Panchami", "नागपञ्चमी"),
  "raksha-bandhan": n("Raksha Bandhan", "रक्षाबन्धन"),
  janmashtami: n("Janmashtami", "जन्माष्टमी"),
  "ganesh-chaturthi": n("Ganesh Chaturthi", "गणेशचतुर्थी"),
  onam: n("Onam (Thiruvonam)", "ओणम्"),
  navratri: n("Navratri begins", "नवरात्रारम्भ"),
  "durga-ashtami": n("Durga Ashtami", "दुर्गाष्टमी"),
  "maha-navami": n("Maha Navami", "महानवमी"),
  dussehra: n("Dussehra (Vijaya Dashami)", "विजयादशमी"),
  "sharad-purnima": n("Sharad Purnima", "शरत्पूर्णिमा"),
  "karva-chauth": n("Karva Chauth", "करकचतुर्थी"),
  dhanteras: n("Dhanteras", "धनत्रयोदशी"),
  "naraka-chaturdashi": n("Naraka Chaturdashi", "नरकचतुर्दशी"),
  diwali: n("Diwali (Deepavali)", "दीपावली"),
  "govardhan-puja": n("Govardhan Puja", "गोवर्धनपूजा"),
  "bhai-dooj": n("Bhai Dooj", "यमद्वितीया"),
  "chhath-puja": n("Chhath Puja", "सूर्यषष्ठी"),
  "kartik-purnima": n("Kartik Purnima", "कार्तिकपूर्णिमा"),
  "vasant-panchami": n("Vasant Panchami", "वसन्तपञ्चमी"),
  "maha-shivaratri": n("Maha Shivaratri", "महाशिवरात्रि"),
  "holika-dahan": n("Holika Dahan", "होलिकादहन"),
  holi: n("Holi", "होली"),
  ekadashi: n("Ekadashi", "एकादशी"),
  pradosh: n("Pradosh Vrat", "प्रदोषव्रत"),
  sankashti: n("Sankashti Chaturthi", "सङ्कष्टीचतुर्थी"),
  "vinayaka-chaturthi": n("Vinayaka Chaturthi", "विनायकचतुर्थी"),
  "skanda-shashti": n("Skanda Shashti", "स्कन्दषष्ठी"),
  "masik-shivaratri": n("Masik Shivaratri", "मासिकशिवरात्रि"),
  durgashtami: n("Masik Durgashtami", "मासिकदुर्गाष्टमी"),
  kalashtami: n("Kalashtami", "कालाष्टमी"),
  purnima: PURNIMA,
  amavasya: AMAVASYA,
  sankranti: n("Sankranti", "सङ्क्रान्ति"),
};

/** Ekadashi names by amanta month: [Shukla, Krishna]. */
export const EKADASHI: [Name, Name][] = [
  [n("Kamada", "कामदा"), n("Varuthini", "वरूथिनी")],
  [n("Mohini", "मोहिनी"), n("Apara", "अपरा")],
  [n("Nirjala", "निर्जला"), n("Yogini", "योगिनी")],
  [n("Devshayani", "देवशयनी"), n("Kamika", "कामिका")],
  [n("Shravana Putrada", "श्रावणपुत्रदा"), n("Aja", "अजा")],
  [n("Parivartini", "परिवर्तिनी"), n("Indira", "इन्दिरा")],
  [n("Papankusha", "पापाङ्कुशा"), n("Rama", "रमा")],
  [n("Devutthana", "देवोत्थान"), n("Utpanna", "उत्पन्ना")],
  [n("Mokshada", "मोक्षदा"), n("Saphala", "सफला")],
  [n("Pausha Putrada", "पौषपुत्रदा"), n("Shattila", "षट्तिला")],
  [n("Jaya", "जया"), n("Vijaya", "विजया")],
  [n("Amalaki", "आमलकी"), n("Papmochani", "पापमोचनी")],
];

// ── places ────────────────────────────────────────────────────────────────────
export const PLACES: (Place & { group: "ch" | "in" | "world" })[] = [
  { id: "zurich", name: "Zurich", lat: 47.3769, lon: 8.5417, tz: "Europe/Zurich", elevation: 408, group: "ch" },
  { id: "geneva", name: "Geneva", lat: 46.2044, lon: 6.1432, tz: "Europe/Zurich", elevation: 375, group: "ch" },
  { id: "basel", name: "Basel", lat: 47.5596, lon: 7.5886, tz: "Europe/Zurich", elevation: 260, group: "ch" },
  { id: "bern", name: "Bern", lat: 46.948, lon: 7.4474, tz: "Europe/Zurich", elevation: 540, group: "ch" },
  { id: "lausanne", name: "Lausanne", lat: 46.5197, lon: 6.6323, tz: "Europe/Zurich", elevation: 495, group: "ch" },
  { id: "lucerne", name: "Lucerne", lat: 47.0502, lon: 8.3093, tz: "Europe/Zurich", elevation: 435, group: "ch" },
  { id: "st-gallen", name: "St. Gallen", lat: 47.4245, lon: 9.3767, tz: "Europe/Zurich", elevation: 675, group: "ch" },
  { id: "winterthur", name: "Winterthur", lat: 47.4988, lon: 8.7237, tz: "Europe/Zurich", elevation: 439, group: "ch" },
  { id: "lugano", name: "Lugano", lat: 46.0037, lon: 8.9511, tz: "Europe/Zurich", elevation: 273, group: "ch" },
  { id: "new-delhi", name: "New Delhi", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata", elevation: 216, group: "in" },
  { id: "mumbai", name: "Mumbai", lat: 19.076, lon: 72.8777, tz: "Asia/Kolkata", elevation: 14, group: "in" },
  { id: "bengaluru", name: "Bengaluru", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata", elevation: 920, group: "in" },
  { id: "chennai", name: "Chennai", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata", elevation: 7, group: "in" },
  { id: "hyderabad", name: "Hyderabad", lat: 17.385, lon: 78.4867, tz: "Asia/Kolkata", elevation: 542, group: "in" },
  { id: "kolkata", name: "Kolkata", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata", elevation: 9, group: "in" },
  { id: "ahmedabad", name: "Ahmedabad", lat: 23.0225, lon: 72.5714, tz: "Asia/Kolkata", elevation: 53, group: "in" },
  { id: "pune", name: "Pune", lat: 18.5204, lon: 73.8567, tz: "Asia/Kolkata", elevation: 560, group: "in" },
  { id: "kochi", name: "Kochi", lat: 9.9312, lon: 76.2673, tz: "Asia/Kolkata", elevation: 3, group: "in" },
  { id: "varanasi", name: "Varanasi", lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata", elevation: 81, group: "in" },
  { id: "ujjain", name: "Ujjain", lat: 23.1765, lon: 75.7885, tz: "Asia/Kolkata", elevation: 494, group: "in" },
];
export const DEFAULT_PLACE = PLACES[0];
export const INDIA_REFERENCE = PLACES.find((p) => p.id === "new-delhi")!;

/** Solar month that begins when the Sun enters each rashi (index 0 Mesha … 11 Meena), in three regional calendars. */
export const SOLAR_MONTH = {
  tamil: ["Chithirai", "Vaikasi", "Aani", "Aadi", "Aavani", "Purattasi", "Aippasi", "Karthigai", "Margazhi", "Thai", "Maasi", "Panguni"],
  malayalam: ["Medam", "Edavam", "Mithunam", "Karkidakam", "Chingam", "Kanni", "Thulam", "Vrischikam", "Dhanu", "Makaram", "Kumbham", "Meenam"],
  bengali: ["Boishakh", "Joishtho", "Asharh", "Shrabon", "Bhadro", "Ashwin", "Kartik", "Ogrohayon", "Poush", "Magh", "Falgun", "Choitro"],
};
/** Tarabalam names, 1..9 */
export const TARA: Name[] = [
  n("Janma", "जन्म"), n("Sampat", "सम्पत्"), n("Vipat", "विपत्"), n("Kshema", "क्षेम"), n("Pratyak", "प्रत्यक्"),
  n("Sadhana", "साधन"), n("Naidhana", "नैधन"), n("Mitra", "मित्र"), n("Parama Mitra", "परममित्र"),
];
export const LAGNA = n("Lagna", "लग्न");

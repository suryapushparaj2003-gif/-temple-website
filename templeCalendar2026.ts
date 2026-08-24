/**
 * Temple Calendar 2026 — Arulmigu Adhiparasakthi Siddhar Peedam, Melmaruvathur.
 *
 * Only events with a confirmed date from the temple's own official
 * communications are listed here. No dates, timings, or programme details
 * have been invented. As more official dates are confirmed by the temple
 * administration (Thai Poosam, individual Pournami/Ammavasai dates,
 * additional Sakthi Peedam observances, etc.), add them to this array using
 * the same TempleEvent shape — no other file needs to change.
 */

export type TempleEventCategory =
  | "festival"
  | "pooja"
  | "pournami"
  | "ammavasai"
  | "holiday";

export type TempleEvent = {
  id: string;
  date: string; // ISO format: YYYY-MM-DD
  category: TempleEventCategory;
  titleEnglish: string;
  titleTamil: string;
  descriptionEnglish: string;
  descriptionTamil: string;
  whyCelebratedEnglish?: string;
  whyCelebratedTamil?: string;
  programmeEnglish?: string;
  programmeTamil?: string;
  dressCodeEnglish?: string;
  dressCodeTamil?: string;
  whatToBringEnglish?: string;
  whatToBringTamil?: string;
};

export const TEMPLE_CALENDAR_2026: TempleEvent[] = [
  {
    id: "avatar-day-2026",
    date: "2026-03-03",
    category: "festival",
    titleEnglish: "Amma's 86th Avatar Day",
    titleTamil: "அம்மாவின் 86வது அவதார தினம்",
    descriptionEnglish:
      "A grand celebration marking the divine birthday of Arulthiru Bangaru Adigalar (Amma), observed with special poojas and annadhanam at the Siddhar Peedam.",
    descriptionTamil:
      "அருள்திரு பங்காரு அடிகளாரின் (அம்மா) திருஅவதார நாளைக் குறிக்கும் சிறப்பு நிகழ்வு. சிறப்பு பூஜைகளும் அன்னதானமும் சித்தர் பீடத்தில் நடைபெறும்.",
    whyCelebratedEnglish:
      "Devotees mark this day to honour the birth of Amma, regarded as the living oracle of the Divine Mother Adhiparasakthi.",
    whyCelebratedTamil:
      "ஆதிபராசக்தியின் அருள்வாக்கு அளிக்கும் அம்மாவின் திருஅவதாரத்தைப் போற்றும் நாளாக இது கொண்டாடப்படுகிறது.",
    programmeEnglish: "Special poojas and annadhanam for devotees.",
    programmeTamil: "சிறப்பு பூஜைகள் மற்றும் அன்னதானம்.",
  },
  {
    id: "tamil-new-year-2026",
    date: "2026-04-14",
    category: "festival",
    titleEnglish: "Tamil New Year (Hevilambi)",
    titleTamil: "தமிழ் புத்தாண்டு (ஹேவிளம்பி)",
    descriptionEnglish:
      "A morning special pooja is held at the Siddhar Peedam to mark the start of the Hevilambi Tamil New Year.",
    descriptionTamil:
      "ஹேவிளம்பி தமிழ் புத்தாண்டைக் குறிக்கும் காலை சிறப்பு பூஜை சித்தர் பீடத்தில் நடைபெறும்.",
  },
  {
    id: "chitra-pournami-velvi-2026",
    date: "2026-04-30",
    category: "pournami",
    titleEnglish: "Chitra Pournami Velvi",
    titleTamil: "சித்திரா பௌர்ணமி வேள்வி",
    descriptionEnglish:
      "An evening fire ritual (Velvi) performed to cleanse karma and invoke peace, held on the full moon day of the Tamil month Chithirai.",
    descriptionTamil:
      "சித்திரை மாத பௌர்ணமி நாளில் மாலை நேரத்தில் நடைபெறும் வேள்வி, கர்மத் தூய்மைக்கும் அமைதிக்கும் உரியது.",
  },
  {
    id: "aadi-pooram-kalasa-vilakku-2026",
    date: "2026-08-13",
    category: "pooja",
    titleEnglish: "Kalasa Vilakku Pooja — Aadi Pooram",
    titleTamil: "கலச விளக்கு பூஜை — ஆடிப்பூரம்",
    descriptionEnglish:
      "The opening pooja of the 55th Aadi Pooram Perivizha (grand festival), held on Aadi Thursday.",
    descriptionTamil:
      "55வது ஆடிப்பூரம் பெருவிழாவின் தொடக்க பூஜை, ஆடி வியாழக்கிழமையன்று நடைபெறும்.",
  },
  {
    id: "aadi-pooram-day1-2026",
    date: "2026-08-14",
    category: "festival",
    titleEnglish: "55th Aadi Pooram Festival (Day 1)",
    titleTamil: "55வது ஆடிப்பூரம் பெருவிழா (1வது நாள்)",
    descriptionEnglish:
      "One of the most significant festivals of the Om Sakthi movement, dedicated to the Mother Goddess, including Kanji Varpu and Balabishekam.",
    descriptionTamil:
      "ஓம் சக்தி இயக்கத்தின் மிக முக்கியமான விழாக்களில் ஒன்று, தாய் தெய்வத்திற்கு அர்ப்பணிக்கப்பட்டது. கஞ்சி வார்ப்பு மற்றும் பாலாபிஷேகம் இடம்பெறும்.",
    whyCelebratedEnglish:
      "Aadi Pooram honours the Mother Goddess and is one of the most devotionally significant occasions at Melmaruvathur.",
    whyCelebratedTamil:
      "ஆடிப்பூரம் தாய் தெய்வத்தைப் போற்றும் விழாவாகும், மேல்மருவத்தூரில் மிக முக்கியமான பக்தி நிகழ்வுகளில் ஒன்று.",
    programmeEnglish: "Kanji Varpu (rice porridge offering) and Balabishekam.",
    programmeTamil: "கஞ்சி வார்ப்பு மற்றும் பாலாபிஷேகம்.",
  },
  {
    id: "aadi-pooram-day2-2026",
    date: "2026-08-15",
    category: "festival",
    titleEnglish: "55th Aadi Pooram Festival (Day 2)",
    titleTamil: "55வது ஆடிப்பூரம் பெருவிழா (2வது நாள்)",
    descriptionEnglish:
      "The second day of the Aadi Pooram grand festival, continuing Kanji Varpu and Balabishekam observances with great devotion.",
    descriptionTamil:
      "ஆடிப்பூரம் பெருவிழாவின் இரண்டாம் நாள், கஞ்சி வார்ப்பு மற்றும் பாலாபிஷேகம் தொடர்கிறது.",
  },
  {
    id: "navarathri-begins-2026",
    date: "2026-10-11",
    category: "festival",
    titleEnglish: "Navarathri Begins",
    titleTamil: "நவராத்திரி தொடக்கம்",
    descriptionEnglish:
      "Nine nights of worship dedicated to the forms of Sakthi, observed at the Siddhar Peedam with daily special poojas.",
    descriptionTamil:
      "சக்தியின் பல்வேறு வடிவங்களைப் போற்றும் ஒன்பது இரவுகள், சித்தர் பீடத்தில் தினமும் சிறப்பு பூஜைகளுடன் கொண்டாடப்படும்.",
  },
];
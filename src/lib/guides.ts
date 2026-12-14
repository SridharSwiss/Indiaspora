// Central guide registry: drives RelatedGuides, the Guides hub and sitemap dates.
// category is one of the IA groups; title/blurb are English tr() keys.
export type Guide = { path: string; title: string; blurb: string; category: string; updated?: string };

export const GUIDE_CATEGORIES = ["Moving & Settling", "Money & Legal", "Family & Education", "Community & Faith", "Food", "Culture & Events", "Travel", "Work & Business", "Cities"] as const;

export const GUIDES: Guide[] = [
  // Moving & Settling
  { path: "/living/first-30-days", title: "First 30 days in Switzerland", blurb: "Registration, insurance, bank, phone and transport in the right order.", category: "Moving & Settling" },
  { path: "/living/permits", title: "Swiss residence permits", blurb: "L, B, C and G permits, renewals and the C permit after 5 or 10 years.", category: "Moving & Settling" },
  { path: "/living/housing", title: "Finding a flat", blurb: "Where to search, the rental dossier, deposits and notice periods.", category: "Moving & Settling" },
  { path: "/living/transport", title: "Public transport", blurb: "Half Fare Travelcard, GA and city passes explained.", category: "Moving & Settling" },
  { path: "/living/driving-license", title: "Converting an Indian driving licence", blurb: "The 12-month rule, control drive and documents.", category: "Moving & Settling" },
  { path: "/living/language", title: "Learning German or French", blurb: "Language levels for permits and citizenship, and subsidised courses.", category: "Moving & Settling" },
  { path: "/living/recycling", title: "Waste and recycling", blurb: "Bag fees, collection days and what goes where.", category: "Moving & Settling" },
  { path: "/living/welcome", title: "Welcome to Switzerland", blurb: "A friendly overview for newcomers from India.", category: "Moving & Settling" },
  // Money & Legal
  { path: "/living/krankenkasse", title: "Health insurance (Krankenkasse)", blurb: "Compulsory cover, deductibles, premium subsidies and switching.", category: "Money & Legal" },
  { path: "/living/insurance", title: "Insurance overview", blurb: "What is compulsory and what is worth having.", category: "Money & Legal" },
  { path: "/living/taxes", title: "Swiss taxes", blurb: "Tax at source, ordinary assessment and the India–Switzerland treaty.", category: "Money & Legal" },
  { path: "/living/pension", title: "Pensions: AHV, BVG and pillar 3a", blurb: "The three pillars, contributions and refunds when leaving.", category: "Money & Legal" },
  { path: "/living/banking", title: "Banking and sending money", blurb: "Opening an account and transferring money to India.", category: "Money & Legal" },
  { path: "/living/legal", title: "Legal help and citizenship", blurb: "Naturalisation, conciliation and where to get legal advice.", category: "Money & Legal" },
  { path: "/living/indian-passport-renewal-switzerland", title: "Indian passport renewal", blurb: "Documents, fees and VFS appointments in Bern and Geneva.", category: "Money & Legal" },
  // Family & Education
  { path: "/living/family", title: "Family life", blurb: "Childcare, allowances, parental leave and birth registration.", category: "Family & Education" },
  { path: "/living/education", title: "Swiss school system", blurb: "From Kindergarten to Gymnasium or apprenticeship.", category: "Family & Education" },
  { path: "/living/education/zurich", title: "Schools in Zurich", blurb: "How the Zurich school system works for Indian families.", category: "Family & Education" },
  { path: "/living/parents-visiting", title: "Parents visiting", blurb: "Schengen visa, invitation letter and travel insurance.", category: "Family & Education" },
  { path: "/living/healthcare", title: "Healthcare", blurb: "Finding a GP, emergencies and Indian-speaking doctors.", category: "Family & Education" },
  // Community & Faith
  { path: "/community/associations", title: "Indian associations", blurb: "Regional, language, professional and student groups.", category: "Community & Faith" },
  { path: "/community/market", title: "Apna Market: local Indian services", blurb: "Home food, drivers, handymen, tutors, mehndi and more, listed for free.", category: "Community & Faith" },
  { path: "/community/spiritual", title: "Temples and spiritual centres", blurb: "Hindu temples, gurdwaras and meditation centres.", category: "Community & Faith" },
  { path: "/community/students", title: "Indian students", blurb: "Student associations at Swiss universities.", category: "Community & Faith" },
  { path: "/community/women", title: "Women's networks", blurb: "Professional, support and community groups.", category: "Community & Faith" },
  // Food
  { path: "/food/restaurants", title: "Indian restaurants", blurb: "Verified Indian restaurants by city.", category: "Food" },
  { path: "/food/grocery", title: "Indian grocery stores", blurb: "Shops by city with Maps links, plus online delivery.", category: "Food" },
  { path: "/food/supermarket", title: "Swiss supermarket guide", blurb: "Indian equivalents at Migros, Coop and others.", category: "Food" },
  { path: "/food/catering", title: "Indian catering", blurb: "Caterers for parties, weddings and Diwali.", category: "Food" },
  { path: "/food/cooking", title: "Indian cooking classes", blurb: "Classes and workshops across Switzerland.", category: "Food" },
  // Culture & Events
  { path: "/events", title: "Upcoming events", blurb: "Festivals, cultural evenings and networking across Switzerland.", category: "Culture & Events" },
  { path: "/culture/festivals", title: "Indian festivals in Switzerland", blurb: "Diwali, Navratri, Durga Puja, Holi and more.", category: "Culture & Events" },
  { path: "/culture/arts", title: "Dance and music", blurb: "Bharatanatyam, Bollywood dance and music schools.", category: "Culture & Events" },
  { path: "/culture/cinema", title: "Indian cinema", blurb: "Screenings, venues and streaming.", category: "Culture & Events" },
  { path: "/culture/fashion", title: "Indian fashion", blurb: "Sarees, jewellery and ethnic wear in Switzerland.", category: "Culture & Events" },
  // Work & Business
  { path: "/business/jobs", title: "Jobs and careers", blurb: "Job portals, sectors, salaries and work permits.", category: "Work & Business" },
  { path: "/business/networking", title: "Business networking", blurb: "SICC, TiE and professional networks.", category: "Work & Business" },
  { path: "/business/startups", title: "Indian-founded startups", blurb: "Startup hubs and founders in Switzerland.", category: "Work & Business" },
  { path: "/business/services", title: "Professional services", blurb: "Advisers who serve the Indian community.", category: "Work & Business" },
  // Cities
  { path: "/cities/zurich", title: "Indians in Zurich", blurb: "Community, temples, food and events in Zurich.", category: "Cities" },
  { path: "/cities/geneva", title: "Indians in Geneva", blurb: "International Geneva, community and careers.", category: "Cities" },
  { path: "/cities/basel", title: "Indians in Basel", blurb: "Pharma city life, community and food.", category: "Cities" },
  { path: "/cities/bern", title: "Indians in Bern", blurb: "The capital, the Embassy and community life.", category: "Cities" },
  { path: "/cities/lausanne", title: "Indians in Lausanne", blurb: "EPFL, Vaud and the community on Lake Geneva.", category: "Cities" },
  // New guides (Dec 2026)
  { path: "/living/swiss-citizenship", title: "Swiss citizenship", blurb: "10 years, C permit, language levels, then giving up Indian citizenship and applying for OCI.", category: "Money & Legal" },
  { path: "/living/nri-india-matters", title: "NRI and OCI: India matters", blurb: "NRE, NRO and FCNR accounts, Indian tax return, property, OCI and voting from Switzerland.", category: "Money & Legal" },
  { path: "/living/sending-money-to-india", title: "Sending money to India", blurb: "Compare fees and exchange-rate margins, choose NRE or NRO, and the tax points.", category: "Money & Legal" },
  { path: "/culture/festival-calendar", title: "Indian festival calendar 2027", blurb: "Official dates for Diwali, Holi, Navratri, Onam and more, and where the community celebrates.", category: "Culture & Events" },
  { path: "/community/indian-languages-for-kids", title: "Indian language classes for kids", blurb: "Tamil, Marathi, Telugu and Malayalam classes, and how cantonal mother-tongue courses work.", category: "Family & Education" },
  { path: "/community/sports-cricket", title: "Cricket and sports clubs", blurb: "Cricket Switzerland clubs by region, leagues, youth cricket and badminton.", category: "Community & Faith" },
  { path: "/living/having-a-baby", title: "Having a baby in Switzerland", blurb: "Pregnancy costs, maternity leave, registering the birth in Switzerland and India, and the baby's passport.", category: "Family & Education" },
  { path: "/living/death-repatriation", title: "Death and repatriation to India", blurb: "Reporting a death, cremation, Embassy registration and sending the body or ashes to India.", category: "Family & Education" },
  { path: "/living/moving-from-india", title: "Moving from India: checklist", blurb: "Permit and D visa, apostilled documents, duty-free shipping, pets, medicines and first steps.", category: "Moving & Settling" },
  { path: "/living/seniors-wellbeing", title: "Seniors and wellbeing", blurb: "Visiting parents, AHV basics, mental health care, helplines and community.", category: "Family & Education" },
  { path: "/living/embassy-consulate-services", title: "Embassy of India Bern and Consulate Geneva", blurb: "Which office covers you, VFS Bern, and fees for passport, OCI, visa, PCC and attestations.", category: "Money & Legal" },
  { path: "/living/emergencies-helplines", title: "Emergency numbers and helplines", blurb: "112, 117, 118, 144, 145, 1414, helplines 143, 147 and 142, and the Embassy emergency line.", category: "Moving & Settling" },
  { path: "/living/marriage-spouse-visa", title: "Marriage and spouse visas", blurb: "Marrying in Switzerland with Indian documents, bringing your spouse, and visas or OCI for a Swiss spouse.", category: "Family & Education" },
  { path: "/business/working-in-switzerland", title: "Working in Switzerland", blurb: "Work permits and quotas, contract rights, salaries from official statistics, and unemployment insurance.", category: "Work & Business" },
  // Travel
  { path: "/travel/day-trips", title: "Day trips in Switzerland", blurb: "Mountains, lakes and towns by train from Zurich, Geneva, Basel, Bern and Lausanne.", category: "Travel" },
  { path: "/travel/itineraries-for-visiting-family", title: "Itineraries for visiting family", blurb: "3, 5, 7 and 10-day Switzerland plans at a senior-friendly pace, with vegetarian food on the way.", category: "Travel" },
  { path: "/travel/swiss-travel-passes", title: "Swiss travel passes and tickets", blurb: "Half Fare, GA, Saver Day Pass and the Swiss Travel Pass for visitors, compared.", category: "Travel" },
  { path: "/travel/winter-snow-trips", title: "Winter and first snow trips", blurb: "Beginner-friendly snow, sledging and ski schools reachable by train.", category: "Travel" },
  { path: "/travel/europe-from-switzerland", title: "Travelling in Europe from Switzerland", blurb: "Schengen rules with a Swiss permit, UK and US visas, and weekend trips by train.", category: "Travel" },
  { path: "/travel/trips-to-india", title: "Trips to India from Switzerland", blurb: "Flights from Zurich and Geneva, OCI and e-Visa, and Swiss customs on return.", category: "Travel" },
];

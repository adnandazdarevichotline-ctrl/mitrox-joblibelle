import type { AccommodationListing, AusbildungProgram, RegionInfo } from '../types';
import { ALL_JOB_LISTINGS, AT_CITIES, DE_CITIES } from './jobsCatalog';

export const JOB_LISTINGS = ALL_JOB_LISTINGS;

export const REGIONS: RegionInfo[] = [
  {
    id: 'deutschland',
    indexLabel: '01 DEUTSCHLAND',
    title: {
      DE: '01 DEUTSCHLAND',
      EN: '01 GERMANY',
      BHS: '01 NJEMAČKA',
    },
    subtitle: {
      DE: 'Berlin, München, Hamburg, Köln, Frankfurt, Stuttgart, Wuppertal & mehr',
      EN: 'Berlin, Munich, Hamburg, Cologne, Frankfurt, Stuttgart, Wuppertal & more',
      BHS: 'Berlin, Minhen, Hamburg, Keln, Frankfurt, Štutgart, Vupertal i više',
    },
    cities: DE_CITIES,
    highlightMetric: '€2.950 – €7.200 / Mo',
    accentNote: {
      DE: 'Direkte Festanstellungen mit Anerkennungs- und Wohnungsservice',
      EN: 'Direct permanent contracts with relocation & housing support',
      BHS: 'Direktni ugovori na neodređeno uz podršku za smještaj i nostrifikaciju',
    },
  },
  {
    id: 'oesterreich',
    indexLabel: '02 ÖSTERREICH',
    title: {
      DE: '02 ÖSTERREICH',
      EN: '02 AUSTRIA',
      BHS: '02 AUSTRIJA',
    },
    subtitle: {
      DE: 'Wien, Graz, Linz, Salzburg, Innsbruck, Klagenfurt & mehr',
      EN: 'Vienna, Graz, Linz, Salzburg, Innsbruck, Klagenfurt & more',
      BHS: 'Beč, Grac, Linc, Salcburg, Inzbruk, Klagenfurt i više',
    },
    cities: AT_CITIES,
    highlightMetric: '€2.750 – €6.200 × 14',
    accentNote: {
      DE: '14 Monatsgehälter inkl. Urlaubs- und Weihnachtsgeld',
      EN: '14 annual salaries including vacation & Christmas bonus',
      BHS: '14 mjesečnih plata godišnje uključujući regres i božićnicu',
    },
  },
  {
    id: 'schweiz',
    indexLabel: '03 SCHWEIZ',
    title: {
      DE: '03 SCHWEIZ',
      EN: '03 SWITZERLAND',
      BHS: '03 ŠVICARSKA',
    },
    subtitle: {
      DE: 'Hochdotierte Positionen in Zürich, Basel, Bern & Zug',
      EN: 'High-paying positions across Zurich, Basel, Bern & Zug',
      BHS: 'Visoko plaćene pozicije u Cirihu, Bazelu, Bernu i Zugu',
    },
    cities: ['Zürich', 'Basel', 'Zug'],
    highlightMetric: 'CHF 7.600 – 11.400 / Mo',
    accentNote: {
      DE: 'Spitzengehälter, niedrige Steuern & erstklassige Arbeitgeber',
      EN: 'Premier compensation, low tax rates & top Swiss employers',
      BHS: 'Vrhunske plate, niski porezi i provjereni švicarski poslodavci',
    },
  },
  {
    id: 'dubai',
    indexLabel: '04 DUBAI',
    title: {
      DE: '04 DUBAI',
      EN: '04 DUBAI',
      BHS: '04 DUBAI',
    },
    subtitle: {
      DE: 'Internationale & VIP-Karrieren in Dubai Marina, DIFC & Abu Dhabi',
      EN: 'International & VIP opportunities in Dubai Marina, DIFC & Abu Dhabi',
      BHS: 'Međunarodne i VIP karijere u Dubai Marini, DIFC-u i Abu Dabiju',
    },
    cities: ['Dubai Marina', 'DIFC Dubai', 'Abu Dhabi'],
    highlightMetric: 'AED 22.000 – 32.000 Tax-Free',
    accentNote: {
      DE: 'Steuerfreie Einkommen, VIP-Relocation & Executive Housing',
      EN: 'Tax-free packages, VIP residency visa & executive housing',
      BHS: 'Plate bez poreza, VIP rezident viza i vrhunski smještaj',
    },
  },
];

export const ACCOMMODATION_LISTINGS: AccommodationListing[] = [
  {
    id: 'acc-1',
    region: 'deutschland',
    city: 'Wuppertal',
    title: {
      DE: 'Residenz am Luisenviertel — Möbliertes 2-Zimmer-Apartment',
      EN: 'Luisenviertel Residence — Furnished 2-Room Apartment',
      BHS: 'Residenz am Luisenviertel — Namješten dvosoban stan',
    },
    type: { DE: 'Einzel- oder Paarwohnung', EN: 'Private Apartment', BHS: 'Stan za jednu osobu ili par' },
    monthlyPrice: '€690 / Mo',
    distanceToWork: { DE: '6 Min zur Schwebebahn', EN: '6 min to Schwebebahn', BHS: '6 min do Schwebebahna' },
    features: {
      DE: ['Voll möbliert & Einbauküche', 'Highspeed-Glasfaser', 'Anmeldung sofort möglich'],
      EN: ['Fully furnished + kitchen', 'Fiber Wi-Fi included', 'Immediate city registration'],
      BHS: ['Potpuno namješten i kuhinja', 'Brzi optički internet', 'Prijava adrese odmah'],
    },
    availableFrom: { DE: 'Sofort', EN: 'Immediate', BHS: 'Odmah' },
  },
  {
    id: 'acc-2',
    region: 'deutschland',
    city: 'Köln & Frankfurt',
    title: {
      DE: 'MITROX Business Studios — Rhein-Main & Rheinland',
      EN: 'MITROX Business Studios — Cologne & Frankfurt',
      BHS: 'MITROX Business Studios — Keln i Frankfurt',
    },
    type: { DE: 'Premium Studio Apartment', EN: 'Premium Studio', BHS: 'Premium garsonjera' },
    monthlyPrice: '€790 / Mo',
    distanceToWork: { DE: '10 Min S-Bahn Zentrum', EN: '10 min S-Bahn to center', BHS: '10 min S-Bahnom do centra' },
    features: {
      DE: ['Keine Kaution bei Arbeitgeberbürgschaft', 'Waschmaschine & Smart-TV', 'Flexible Laufzeit ab 3 Monaten'],
      EN: ['Zero deposit with employer guarantee', 'Washer & Smart TV', 'Flexible 3+ month terms'],
      BHS: ['Bez depozita uz garanciju firme', 'Veš mašina i Smart TV', 'Fleksibilan najam od 3 mjeseca'],
    },
    availableFrom: { DE: '01.01.2027', EN: '01 Jan 2027', BHS: '01.01.2027.' },
  },
  {
    id: 'acc-3',
    region: 'oesterreich',
    city: 'Wien',
    title: {
      DE: 'Donauinsel Boutique Living — Moderne Serviced Flats',
      EN: 'Donauinsel Boutique Living — Serviced Flats',
      BHS: 'Donauinsel Boutique Living — Moderni apartmani',
    },
    type: { DE: 'Serviced Apartment', EN: 'Serviced Flat', BHS: 'Serviced apartman' },
    monthlyPrice: '€740 / Mo',
    distanceToWork: { DE: '4 Min zur U-Bahn U1', EN: '4 min to U1 Metro', BHS: '4 min do metroa U1' },
    features: {
      DE: ['Alle Betriebskosten inklusive', 'Balkon & Fitnessraum', 'Meldezettel am Ankunftstag'],
      EN: ['All utilities included', 'Balcony & gym access', 'Day-1 Meldezettel'],
      BHS: ['Sve režije uključene', 'Balkon i teretana', 'Prijava boravka na dan dolaska'],
    },
    availableFrom: { DE: 'Sofort', EN: 'Immediate', BHS: 'Odmah' },
  },
  {
    id: 'acc-4',
    region: 'oesterreich',
    city: 'Graz & Salzburg',
    title: {
      DE: 'Alpenblick Fachkräfte-Apartments — Zentral',
      EN: 'Alpenblick Specialist Apartments — Central',
      BHS: 'Alpenblick apartmani za stručnjake — Centar',
    },
    type: { DE: 'Komplett-Studio', EN: 'Furnished Studio', BHS: 'Kompletno namješten studio' },
    monthlyPrice: '€640 / Mo',
    distanceToWork: { DE: '7 Min Bus / Tram', EN: '7 min bus / tram', BHS: '7 min autobusom / tramvajem' },
    features: {
      DE: ['Eigene Küche & Bad', 'Parkplatz auf Wunsch', 'Ruhige Wohnlage'],
      EN: ['Private kitchen & bath', 'Parking on request', 'Quiet residential area'],
      BHS: ['Vlastita kuhinja i kupatilo', 'Parking po želji', 'Mirna lokacija'],
    },
    availableFrom: { DE: 'Sofort', EN: 'Immediate', BHS: 'Odmah' },
  },
  {
    id: 'acc-5',
    region: 'schweiz',
    city: 'Zürich & Basel',
    title: {
      DE: 'Helvetia Boarding Suites — Für die Startphase',
      EN: 'Helvetia Boarding Suites — Onboarding Residences',
      BHS: 'Helvetia Boarding Suites — Za početak rada',
    },
    type: { DE: 'Business Suite', EN: 'Business Suite', BHS: 'Poslovni apartman' },
    monthlyPrice: 'CHF 1.380 / Mo',
    distanceToWork: { DE: '8 Min Tram zu Klinik/Hub', EN: '8 min tram to hub', BHS: '8 min tramvajem do klinike' },
    features: {
      DE: ['Perfekt für Bewilligung B', 'Küche, Schreibtisch, WLAN', 'Wöchentliche Reinigung optional'],
      EN: ['B-Permit compliant lease', 'Full kitchen & workstation', 'Optional weekly cleaning'],
      BHS: ['Idealno za B dozvolu', 'Kuhinja, radni sto i Wi-Fi', 'Sedmično čišćenje po želji'],
    },
    availableFrom: { DE: '15.01.2027', EN: '15 Jan 2027', BHS: '15.01.2027.' },
  },
  {
    id: 'acc-6',
    region: 'dubai',
    city: 'Dubai Marina',
    title: {
      DE: 'Marina Crown Executive Residences — Meerblick',
      EN: 'Marina Crown Executive Residences — Sea View',
      BHS: 'Marina Crown Executive Residences — Pogled na more',
    },
    type: { DE: 'Executive 1-Bedroom Suite', EN: 'Executive 1-BR Suite', BHS: 'Executive jednosoban apartman' },
    monthlyPrice: 'AED 4.800 / Incl.',
    distanceToWork: { DE: '5 Min Metro / Shuttle', EN: '5 min to Metro', BHS: '5 min do metroa' },
    features: {
      DE: ['Infinity-Pool & Gym', '24/7 Concierge & Security', 'Oft vom Arbeitgeber gestellt'],
      EN: ['Infinity pool & private gym', '24/7 concierge & security', 'Employer-subsidized tiers'],
      BHS: ['Bazen i teretana', '24/7 recepcija i osiguranje', 'Često finansirano od poslodavca'],
    },
    availableFrom: { DE: 'Sofort', EN: 'Immediate', BHS: 'Odmah' },
  },
];

export const AUSBILDUNG_PROGRAMS: AusbildungProgram[] = [
  {
    id: 'aus-1',
    country: 'DE',
    city: 'Wuppertal & Köln',
    title: {
      DE: 'Ausbildung zur Pflegefachfrau / zum Pflegefachmann',
      EN: 'Dual Apprenticeship in Nursing & Clinical Care',
      BHS: 'Dualna obuka za medicinsku sestru / tehničara',
    },
    duration: { DE: '3 Jahre (Dual)', EN: '3 Years (Dual)', BHS: '3 godine (Dualno)' },
    monthlyAllowance: '€1.340 → €1.503',
    languageRequired: 'B1 / B2',
    startDate: { DE: '01.04. & 01.09.2027', EN: 'Apr & Sep 2027', BHS: '01.04. i 01.09.2027.' },
    benefits: {
      DE: ['Garantierte Übernahme nach Abschluss', 'Wohnheimzimmer ab €320/Mo', 'Kostenloser Fachsprachkurs'],
      EN: ['Guaranteed permanent contract after graduation', 'Dorm studio from €320/mo', 'Free medical German coaching'],
      BHS: ['Zagarantovano zaposlenje nakon završetka', 'Smještaj od €320/mj.', 'Besplatan kurs stručnog njemačkog'],
    },
  },
  {
    id: 'aus-2',
    country: 'DE',
    city: 'Stuttgart & Frankfurt',
    title: {
      DE: 'Ausbildung Mechatroniker Automatisierungstechnik',
      EN: 'Dual Apprenticeship in Industrial Mechatronics',
      BHS: 'Dualna obuka za mehatroničara automatizacije',
    },
    duration: { DE: '3,5 Jahre (Dual)', EN: '3.5 Years (Dual)', BHS: '3,5 godine (Dualno)' },
    monthlyAllowance: '€1.260 → €1.480',
    languageRequired: 'B1',
    startDate: { DE: '01.09.2027', EN: '01 Sep 2027', BHS: '01.09.2027.' },
    benefits: {
      DE: ['Hightech-Lehrwerkstatt', 'Fahrtkostenzuschuss + Prämien', 'Unterkunft durch Betrieb'],
      EN: ['High-tech training workshop', 'Commute stipend & exam bonuses', 'Employer-arranged housing'],
      BHS: ['Moderna radionica za obuku', 'Dodatak za prevoz i bonusi', 'Smještaj preko firme'],
    },
  },
  {
    id: 'aus-3',
    country: 'DE',
    city: 'Berlin',
    title: {
      DE: 'Ausbildung Fachinformatiker Anwendungsentwicklung',
      EN: 'Dual Apprenticeship in Software Engineering',
      BHS: 'Dualna obuka za razvoj softvera (IT)',
    },
    duration: { DE: '3 Jahre (Dual)', EN: '3 Years (Dual)', BHS: '3 godine (Dualno)' },
    monthlyAllowance: '€1.280 → €1.520',
    languageRequired: 'B1 / B2',
    startDate: { DE: '01.08.2027', EN: '01 Aug 2027', BHS: '01.08.2027.' },
    benefits: {
      DE: ['MacBook Pro zum Start', 'Home-Office-Tage möglich', 'Direkte Karriere im Tech-Team'],
      EN: ['MacBook Pro hardware kit', 'Flexible hybrid days', 'Direct engineering career path'],
      BHS: ['MacBook Pro na početku', 'Moguć rad od kuće', 'Direktna karijera u IT timu'],
    },
  },
  {
    id: 'aus-4',
    country: 'AT',
    city: 'Salzburg & Wien',
    title: {
      DE: 'Duale Lehre Hotel- & Gastronomiemanagement',
      EN: 'Dual Apprenticeship in Hotel Management',
      BHS: 'Dualna obuka za hotelijerstvo i gastronomiju',
    },
    duration: { DE: '3 Jahre (Dual)', EN: '3 Years (Dual)', BHS: '3 godine (Dualno)' },
    monthlyAllowance: '€1.180 → €1.620',
    languageRequired: 'A2 / B1',
    startDate: { DE: 'Laufender Einstieg', EN: 'Rolling Intake', BHS: 'Kontinuiran upis' },
    benefits: {
      DE: ['Freie Unterkunft & Verpflegung', '14 Lehrlingsentschädigungen/Jahr', 'Sprachcoaching inklusive'],
      EN: ['Free lodging & meals', '14 annual stipends per year', 'German language coaching'],
      BHS: ['Besplatan smještaj i hrana', '14 naknada godišnje', 'Uključeno učenje jezika'],
    },
  },
];

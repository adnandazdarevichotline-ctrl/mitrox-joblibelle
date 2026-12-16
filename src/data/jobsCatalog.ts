import type { JobListing, JobSector, Language, LocalizedText } from '../types';

interface RoleTemplate {
  sector: JobSector;
  title: LocalizedText;
  baseEur: number;
  level: JobListing['germanLevel'];
  housingBias: number;
}

const ROLE_TEMPLATES: RoleTemplate[] = [
  {
    sector: 'engineering',
    title: {
      DE: 'Elektriker für Energie- & Gebäudetechnik (m/w/d)',
      EN: 'Electrical & Building Systems Technician',
      BHS: 'Električar za energetsku i građevinsku tehniku',
    },
    baseEur: 4100,
    level: 'B1',
    housingBias: 0.72,
  },
  {
    sector: 'engineering',
    title: {
      DE: 'Industriemechaniker Instandhaltung (m/w/d)',
      EN: 'Industrial Maintenance Mechanic',
      BHS: 'Industrijski mehaničar za održavanje',
    },
    baseEur: 4050,
    level: 'B1',
    housingBias: 0.65,
  },
  {
    sector: 'engineering',
    title: {
      DE: 'CNC-Zerspanungsmechaniker Fräsen/Drehen (m/w/d)',
      EN: 'CNC Machinist — Milling & Turning',
      BHS: 'CNC operater — glodanje i tokarenje',
    },
    baseEur: 4300,
    level: 'A2',
    housingBias: 0.7,
  },
  {
    sector: 'engineering',
    title: {
      DE: 'Mechatroniker Automatisierung & SPS (m/w/d)',
      EN: 'Automation & PLC Mechatronics Engineer',
      BHS: 'Mehatroničar za automatizaciju i SPS',
    },
    baseEur: 4450,
    level: 'B1',
    housingBias: 0.68,
  },
  {
    sector: 'engineering',
    title: {
      DE: 'WIG/MAG-Schweißer Anlagenbau (m/w/d)',
      EN: 'TIG/MIG Welder — Industrial Plants',
      BHS: 'TIG/MAG zavarivač u postrojenjima',
    },
    baseEur: 3950,
    level: 'A2',
    housingBias: 0.78,
  },
  {
    sector: 'trades',
    title: {
      DE: 'Anlagenmechaniker SHK — Heizung & Sanitär (m/w/d)',
      EN: 'HVAC & Plumbing Specialist',
      BHS: 'Instalater grijanja, vode i klime (SHK)',
    },
    baseEur: 4000,
    level: 'B1',
    housingBias: 0.76,
  },
  {
    sector: 'trades',
    title: {
      DE: 'Trockenbauer & Innenausbauer (m/w/d)',
      EN: 'Drywall & Interior Fit-Out Specialist',
      BHS: 'Majstor suhe gradnje (rigips) i enterijera',
    },
    baseEur: 3600,
    level: 'A2',
    housingBias: 0.8,
  },
  {
    sector: 'trades',
    title: {
      DE: 'Tischler / Schreiner Möbel- & Fensterbau (m/w/d)',
      EN: 'Carpenter — Joinery & Window Systems',
      BHS: 'Stolar — izrada namještaja i stolarije',
    },
    baseEur: 3750,
    level: 'B1',
    housingBias: 0.66,
  },
  {
    sector: 'trades',
    title: {
      DE: 'Maler & Lackierer Fassadensanierung (m/w/d)',
      EN: 'Painter & Facade Finishing Technician',
      BHS: 'Moler i lakirer — fasaderski radovi',
    },
    baseEur: 3450,
    level: 'A2',
    housingBias: 0.74,
  },
  {
    sector: 'trades',
    title: {
      DE: 'Bauleiter Hochbau & Schlüsselfertigbau (m/w/d)',
      EN: 'Construction Site Manager — Structural',
      BHS: 'Šef gradilišta — visokogradnja',
    },
    baseEur: 5600,
    level: 'B2',
    housingBias: 0.52,
  },
  {
    sector: 'healthcare',
    title: {
      DE: 'Examinierte Pflegefachkraft Klinik (m/w/d)',
      EN: 'Registered Hospital Nurse',
      BHS: 'Medicinska sestra / tehničar na klinici',
    },
    baseEur: 4350,
    level: 'B2',
    housingBias: 0.82,
  },
  {
    sector: 'healthcare',
    title: {
      DE: 'Intensivpflegefachkraft / Anästhesie (m/w/d)',
      EN: 'Intensive Care & Anesthesia Nurse',
      BHS: 'Medicinski tehničar intenzivne njege',
    },
    baseEur: 4850,
    level: 'B2',
    housingBias: 0.8,
  },
  {
    sector: 'healthcare',
    title: {
      DE: 'Pflegehelfer Seniorenresidenz (m/w/d)',
      EN: 'Care Assistant — Senior Residence',
      BHS: 'Njegovatelj/ica u domu za starije',
    },
    baseEur: 3250,
    level: 'B1',
    housingBias: 0.84,
  },
  {
    sector: 'healthcare',
    title: {
      DE: 'Physiotherapeut Rehazentrum (m/w/d)',
      EN: 'Physiotherapist — Rehabilitation Clinic',
      BHS: 'Fizioterapeut u rehabilitacijskom centru',
    },
    baseEur: 3900,
    level: 'B2',
    housingBias: 0.62,
  },
  {
    sector: 'healthcare',
    title: {
      DE: 'Zahnmedizinische Fachangestellte (m/w/d)',
      EN: 'Dental Assistant — Modern Practice',
      BHS: 'Stomatološki asistent / sestra',
    },
    baseEur: 3350,
    level: 'B2',
    housingBias: 0.45,
  },
  {
    sector: 'hospitality',
    title: {
      DE: 'Chef de Partie / Sous-Chef 4-Sterne Hotel (m/w/d)',
      EN: 'Chef de Partie / Sous-Chef — 4-Star Hotel',
      BHS: 'Kuhar / zamjenik šefa kuhinje (4*)',
    },
    baseEur: 3700,
    level: 'B1',
    housingBias: 0.9,
  },
  {
    sector: 'hospitality',
    title: {
      DE: 'Servicekraft / Restaurantfachkraft (m/w/d)',
      EN: 'Restaurant Server & Hospitality Specialist',
      BHS: 'Konobar / radnik u servisu restorana',
    },
    baseEur: 3050,
    level: 'B1',
    housingBias: 0.86,
  },
  {
    sector: 'hospitality',
    title: {
      DE: 'Rezeptionist Front Office — International (m/w/d)',
      EN: 'Hotel Receptionist — Front Office',
      BHS: 'Recepcioner u hotelu — Front Office',
    },
    baseEur: 3200,
    level: 'B2',
    housingBias: 0.78,
  },
  {
    sector: 'hospitality',
    title: {
      DE: 'Housekeeping Teamleitung Resort (m/w/d)',
      EN: 'Housekeeping Supervisor — Resort',
      BHS: 'Voditelj/ica održavanja soba (Housekeeping)',
    },
    baseEur: 3150,
    level: 'A2',
    housingBias: 0.92,
  },
  {
    sector: 'hospitality',
    title: {
      DE: 'Bäcker / Konditor Handwerksbetrieb (m/w/d)',
      EN: 'Artisan Baker & Pastry Chef',
      BHS: 'Pekar / slastičar u zanatskoj pekari',
    },
    baseEur: 3400,
    level: 'A2',
    housingBias: 0.7,
  },
  {
    sector: 'logistics',
    title: {
      DE: 'Berufskraftfahrer CE Fern- & Nahverkehr (m/w/d)',
      EN: 'Commercial Truck Driver (Class CE)',
      BHS: 'Vozač kamiona CE kategorije',
    },
    baseEur: 3650,
    level: 'A2',
    housingBias: 0.74,
  },
  {
    sector: 'logistics',
    title: {
      DE: 'Staplerfahrer / Fachkraft Lagerlogistik (m/w/d)',
      EN: 'Forklift Operator & Warehouse Specialist',
      BHS: 'Viljuškarista i skladišni radnik',
    },
    baseEur: 3200,
    level: 'A2',
    housingBias: 0.68,
  },
  {
    sector: 'logistics',
    title: {
      DE: 'Kommissionierer Distributionszentrum (m/w/d)',
      EN: 'Order Picker — Distribution Hub',
      BHS: 'Komisioner u distributivnom centru',
    },
    baseEur: 2950,
    level: 'A2',
    housingBias: 0.75,
  },
  {
    sector: 'logistics',
    title: {
      DE: 'Disponent Spedition & Fuhrpark (m/w/d)',
      EN: 'Freight & Fleet Dispatcher',
      BHS: 'Disponent špedicije i voznog parka',
    },
    baseEur: 4050,
    level: 'B2',
    housingBias: 0.42,
  },
  {
    sector: 'logistics',
    title: {
      DE: 'Busfahrer Linien- & Reiseverkehr (m/w/d)',
      EN: 'Bus Driver — Regional & Coach Routes',
      BHS: 'Vozač autobusa — gradski i linijski saobraćaj',
    },
    baseEur: 3750,
    level: 'B1',
    housingBias: 0.7,
  },
  {
    sector: 'tech',
    title: {
      DE: 'Full-Stack Softwareentwickler TypeScript (m/w/d)',
      EN: 'Full-Stack Software Engineer (TypeScript)',
      BHS: 'Full-Stack programer (TypeScript)',
    },
    baseEur: 5900,
    level: 'EN',
    housingBias: 0.28,
  },
  {
    sector: 'tech',
    title: {
      DE: 'IT-Systemadministrator Cloud & Netzwerk (m/w/d)',
      EN: 'IT Systems & Cloud Administrator',
      BHS: 'IT sistem administrator — Cloud i mreže',
    },
    baseEur: 4950,
    level: 'B2',
    housingBias: 0.34,
  },
  {
    sector: 'tech',
    title: {
      DE: 'DevOps Engineer Kubernetes & CI/CD (m/w/d)',
      EN: 'DevOps Engineer — Kubernetes & CI/CD',
      BHS: 'DevOps inženjer — Kubernetes i CI/CD',
    },
    baseEur: 6250,
    level: 'EN',
    housingBias: 0.26,
  },
  {
    sector: 'tech',
    title: {
      DE: 'QA Test Automation Specialist (m/w/d)',
      EN: 'QA Test Automation Specialist',
      BHS: 'QA inženjer za automatizaciju testiranja',
    },
    baseEur: 4700,
    level: 'B1',
    housingBias: 0.3,
  },
  {
    sector: 'finance',
    title: {
      DE: 'Finanzbuchhalter / Bilanzbuchhalter (m/w/d)',
      EN: 'Financial & General Ledger Accountant',
      BHS: 'Finansijski knjigovođa / računovođa',
    },
    baseEur: 4650,
    level: 'C1',
    housingBias: 0.24,
  },
  {
    sector: 'finance',
    title: {
      DE: 'Controller Reporting & Planung (m/w/d)',
      EN: 'Financial Controller — Reporting',
      BHS: 'Kontroler za finansije i izvještavanje',
    },
    baseEur: 5200,
    level: 'B2',
    housingBias: 0.28,
  },
  {
    sector: 'finance',
    title: {
      DE: 'Lohn- und Gehaltsbuchhalter (m/w/d)',
      EN: 'Payroll & Compensation Specialist',
      BHS: 'Referent za obračun plata',
    },
    baseEur: 4200,
    level: 'C1',
    housingBias: 0.25,
  },
  {
    sector: 'admin',
    title: {
      DE: 'Kaufmännischer Sachbearbeiter Auftragsservice (m/w/d)',
      EN: 'Commercial Order Operations Coordinator',
      BHS: 'Komercijalni referent za obradu narudžbi',
    },
    baseEur: 3600,
    level: 'B2',
    housingBias: 0.36,
  },
  {
    sector: 'admin',
    title: {
      DE: 'HR-Recruiter Internationale Fachkräfte (m/w/d)',
      EN: 'HR Recruiter — International Talent',
      BHS: 'HR regruter za međunarodne kadrove',
    },
    baseEur: 4300,
    level: 'B2',
    housingBias: 0.38,
  },
  {
    sector: 'admin',
    title: {
      DE: 'Kundenberater DACH & BHS Backoffice (m/w/d)',
      EN: 'Multilingual Customer Advisor (DACH/BHS)',
      BHS: 'Savjetnik za korisnike (DE / BHS)',
    },
    baseEur: 3450,
    level: 'B2',
    housingBias: 0.32,
  },
];

export const DE_CITIES = [
  'Berlin',
  'München',
  'Hamburg',
  'Köln',
  'Frankfurt',
  'Stuttgart',
  'Düsseldorf',
  'Wuppertal',
  'Leipzig',
  'Dortmund',
  'Nürnberg',
  'Hannover',
  'Bremen',
  'Dresden',
  'Essen',
];

export const AT_CITIES = [
  'Wien',
  'Graz',
  'Linz',
  'Salzburg',
  'Innsbruck',
  'Klagenfurt',
  'Wels',
  'St. Pölten',
  'Bregenz',
  'Villach',
];

const DE_COMPANIES = [
  'RheinKraft Energie GmbH',
  'Bergische Industriebau GmbH',
  'Nordstern Logistik AG',
  'Neckar Präzisionstechnik GmbH',
  'MainTower Advisory GmbH',
  'SpreeVault Digital GmbH',
  'Alpenblick Kliniken GmbH',
  'ElbePort Solutions AG',
  'IsarMed Gesundheitsgruppe',
  'Domstadt Handwerk & Bau GmbH',
  'RuhrMetall Werke GmbH',
  'Hanseatic Hospitality Group',
  'FrankenTech Automation GmbH',
  'SachsenDrive Systems GmbH',
  'WeserFleet Transport GmbH',
  'MITROX Partnernetzwerk DE',
];

const AT_COMPANIES = [
  'DonauBau Ring AG',
  'Schlossberg Hospitality GmbH',
  'Styria Drive Systems GmbH',
  'AlpenStern Resort Group',
  'TirolMed Privatkliniken',
  'WienKraft Technik GmbH',
  'LinzStahl & Montage AG',
  'Salzburg Grand Hotels GmbH',
  'KärntenLogistik Express GmbH',
  'Bodensee Präzision GmbH',
  'Wachau Energie & Service GmbH',
  'MITROX Partnernetzwerk AT',
];

const HIGHLIGHT_POOLS: Record<JobSector, Record<Language, string[][]>> = {
  engineering: {
    DE: [
      ['Firmenfahrzeug & Werkzeug ab Tag 1', 'Unbefristeter Arbeitsvertrag', '30 Tage bezahlter Urlaub'],
      ['Steuerfreie Schicht- und Montagezulagen', 'Moderne Werkshallen & Sicherheit', 'Urlaubs- und Weihnachtsgeld'],
    ],
    EN: [
      ['Company vehicle & tools from day 1', 'Permanent employment contract', '30 days paid annual leave'],
      ['Tax-free shift & travel allowances', 'Modern certified facilities', 'Holiday & year-end bonus'],
    ],
    BHS: [
      ['Službeno vozilo i alat od 1. dana', 'Ugovor na neodređeno', '30 dana plaćenog odmora'],
      ['Neoporezivi dodaci za smjene i teren', 'Moderne i sigurne hale', 'Regres i božićnica'],
    ],
  },
  trades: {
    DE: [
      ['Regionaler Einsatz mit pünktlichem Feierabend', 'Hochwertige Arbeitskleidung gestellt', 'Übertarifliche Bezahlung'],
      ['Auslöse & Fahrtkostenzuschuss', 'Festes Montageteam', 'Übernahme nach Probezeit garantiert'],
    ],
    EN: [
      ['Regional sites with predictable hours', 'Full workwear & gear supplied', 'Above-tariff compensation'],
      ['Daily per diem & commute stipend', 'Dedicated crew team', 'Long-term permanent placement'],
    ],
    BHS: [
      ['Rad u regiji uz redovno radno vrijeme', 'Obezbijeđena radna oprema', 'Plata iznad tarife'],
      ['Dnevnice i naknada za prevoz', 'Stalni tim majstora', 'Dugoročno zaposlenje'],
    ],
  },
  healthcare: {
    DE: [
      ['Komplette Anerkennungsbegleitung', 'Willkommensprämie bis €3.000', 'Verlässlicher Dienstplan'],
      ['Bezahlte Fort- und Fachweiterbildung', 'Betriebliche Altersvorsorge', 'Herzliches Pflegeteam'],
    ],
    EN: [
      ['Full license recognition guidance', 'Signing bonus up to €3,000', 'Predictable shift schedule'],
      ['Paid specialist training courses', 'Employer pension plan', 'Supportive clinical team'],
    ],
    BHS: [
      ['Kompletna podrška za nostrifikaciju', 'Bonus dobrodošlice do €3.000', 'Stabilan raspored smjena'],
      ['Plaćene stručne edukacije', 'Dodatno penziono osiguranje', 'Podržavajući medicinski tim'],
    ],
  },
  hospitality: {
    DE: [
      ['Geregelte 5-Tage-Woche & faire Trinkgelder', 'Kostenlose Verpflegung im Dienst', 'Ganzjahresstelle'],
      ['Wellness- & Freizeitvergünstigungen', 'Modernes Haus & internationales Team', 'Aufstiegschancen'],
    ],
    EN: [
      ['Guaranteed 5-day week & tip pool', 'Complimentary meals on duty', 'Year-round contract'],
      ['Wellness & staff resort perks', 'International hotel team', 'Clear promotion track'],
    ],
    BHS: [
      ['5-dnevna radna sedmica i fer bakšiš', 'Besplatni obroci na poslu', 'Cjelogodišnji ugovor'],
      ['Korištenje wellness sadržaja', 'Međunarodni tim hotela', 'Mogućnost napredovanja'],
    ],
  },
  logistics: {
    DE: [
      ['Moderner Fuhrpark / neueste Technik', 'Pünktliche Lohnzahlung & Spesen', 'Feste Touren & Schichten'],
      ['Bezahlte Modul- & Staplerauffrischung', 'Sicherheitsausrüstung inklusive', 'Prämien für Zuverlässigkeit'],
    ],
    EN: [
      ['Modern fleet & latest equipment', 'On-time pay & daily per diem', 'Fixed routes & shift blocks'],
      ['Paid license & certification renewal', 'Full safety gear included', 'Reliability bonuses'],
    ],
    BHS: [
      ['Moderan vozni park i oprema', 'Redovna plata i dnevnice', 'Stalne ture i smjene'],
      ['Plaćeno obnavljanje licenci', 'Kompletna zaštitna oprema', 'Bonusi za pouzdanost'],
    ],
  },
  tech: {
    DE: [
      ['Flexibles Hybrid-Modell & Gleitzeit', 'Weiterbildungsbudget €2.500/Jahr', 'Top Hardware nach Wahl'],
      ['Relocation-Unterstützung inklusive', 'Flache Hierarchien & Code-Reviews', '30 Tage Urlaub + Jobrad'],
    ],
    EN: [
      ['Flexible hybrid model & core hours', '€2,500 annual learning budget', 'Choice of flagship hardware'],
      ['Relocation onboarding support', 'Flat engineering culture', '30 days leave + mobility pass'],
    ],
    BHS: [
      ['Fleksibilan hibridni rad', 'Godišnji budžet za edukaciju €2.500', 'Vrhunska oprema po izboru'],
      ['Podrška pri preseljenju', 'Otvorena timska kultura', '30 dana odmora + kartica za prevoz'],
    ],
  },
  finance: {
    DE: [
      ['13. Gehalt & Performance-Bonus', 'Hybrid-Option 2 Tage/Woche', 'Zentrale Lage mit ÖPNV-Ticket'],
      ['Strukturierte Einarbeitung', 'Betriebliches Gesundheitsmanagement', 'Langfristige Perspektive'],
    ],
    EN: [
      ['13th salary & annual bonus', 'Hybrid option 2 days/week', 'Central office + transit pass'],
      ['Structured onboarding plan', 'Health & wellness benefits', 'Long-term stability'],
    ],
    BHS: [
      ['13. plata i godišnji bonus', 'Hibridni rad 2 dana sedmično', 'Centralna lokacija i karta prevoza'],
      ['Strukturirano uvođenje u posao', 'Zdravstveni benefiti', 'Dugoročna sigurnost'],
    ],
  },
  admin: {
    DE: [
      ['Geregelte Arbeitszeiten Mo–Fr', 'Mehrsprachiges Umfeld', 'ÖPNV-Zuschuss & Mitarbeitervorteile'],
      ['Intensive Einarbeitung', 'Mobiles Arbeiten nach Absprache', 'Krisensicherer Arbeitgeber'],
    ],
    EN: [
      ['Regular Monday–Friday schedule', 'Multilingual team environment', 'Transit stipend & perks'],
      ['Comprehensive onboarding', 'Remote days by agreement', 'Stable growing employer'],
    ],
    BHS: [
      ['Radno vrijeme pon–pet', 'Višejezično radno okruženje', 'Naknada za prevoz i pogodnosti'],
      ['Detaljno uvođenje u posao', 'Rad od kuće po dogovoru', 'Stabilan poslodavac'],
    ],
  },
};

function seededRatio(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function formatEur(value: number): string {
  const rounded = Math.round(value / 50) * 50;
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatPostedAt(daysAgo: number): LocalizedText {
  if (daysAgo === 0) return { DE: 'Heute', EN: 'Today', BHS: 'Danas' };
  if (daysAgo === 1) return { DE: 'Vor 1 Tag', EN: '1 day ago', BHS: 'Prije 1 dan' };
  return {
    DE: `Vor ${daysAgo} Tagen`,
    EN: `${daysAgo} days ago`,
    BHS: `Prije ${daysAgo} dana`,
  };
}

function generateRegionJobs(
  region: 'deutschland' | 'oesterreich',
  count: number,
  seedOffset: number
): JobListing[] {
  const cities = region === 'deutschland' ? DE_CITIES : AT_CITIES;
  const companies = region === 'deutschland' ? DE_COMPANIES : AT_COMPANIES;
  const salaryFactor = region === 'deutschland' ? 1.0 : 0.94;
  const list: JobListing[] = [];

  for (let i = 0; i < count; i++) {
    const seed = seedOffset + i * 17;
    const tpl = ROLE_TEMPLATES[(i * 7 + Math.floor(seededRatio(seed) * ROLE_TEMPLATES.length)) % ROLE_TEMPLATES.length];
    const city = cities[(i + Math.floor(seededRatio(seed + 1) * cities.length)) % cities.length];
    const company = companies[(i * 3 + Math.floor(seededRatio(seed + 2) * companies.length)) % companies.length];
    const variance = 0.92 + seededRatio(seed + 3) * 0.24;
    const rawMonthly = Math.round((tpl.baseEur * salaryFactor * variance) / 50) * 50;
    const annualEquivMonthly = region === 'oesterreich' ? Math.round((rawMonthly * 14) / 12) : rawMonthly;
    const accommodationIncluded = seededRatio(seed + 4) < tpl.housingBias;
    const postedDaysAgo = Math.floor(seededRatio(seed + 5) * 21);
    const poolIdx = i % 2;

    const salary =
      region === 'deutschland'
        ? `€${formatEur(rawMonthly)} / Mo`
        : `€${formatEur(rawMonthly)} × 14`;

    const contractType: LocalizedText =
      tpl.sector === 'tech' && i % 3 === 0
        ? { DE: 'Unbefristet · Hybrid', EN: 'Permanent · Hybrid', BHS: 'Neodređeno · Hibrid' }
        : region === 'oesterreich'
          ? { DE: 'Vollzeit · 14 Gehälter', EN: 'Full-time · 14 salaries', BHS: 'Puno radno vrijeme · 14 plata' }
          : { DE: 'Unbefristet · Vollzeit', EN: 'Permanent · Full-time', BHS: 'Neodređeno · Puno vrijeme' };

    const housingLine: LocalizedText = {
      DE: `Möblierte Unterkunft in ${city}`,
      EN: `Furnished accommodation in ${city}`,
      BHS: `Namješten smještaj u gradu ${city}`,
    };

    const baseDe = HIGHLIGHT_POOLS[tpl.sector].DE[poolIdx];
    const baseEn = HIGHLIGHT_POOLS[tpl.sector].EN[poolIdx];
    const baseBhs = HIGHLIGHT_POOLS[tpl.sector].BHS[poolIdx];

    list.push({
      id: `${region === 'deutschland' ? 'de' : 'at'}-${String(i + 1).padStart(3, '0')}`,
      region,
      city,
      title: tpl.title,
      company,
      sector: tpl.sector,
      contractType,
      salary,
      salaryMonthlyEur: annualEquivMonthly,
      accommodationIncluded,
      germanLevel: tpl.level,
      highlights: {
        DE: accommodationIncluded ? [baseDe[0], housingLine.DE, baseDe[2]] : baseDe,
        EN: accommodationIncluded ? [baseEn[0], housingLine.EN, baseEn[2]] : baseEn,
        BHS: accommodationIncluded ? [baseBhs[0], housingLine.BHS, baseBhs[2]] : baseBhs,
      },
      postedAt: formatPostedAt(postedDaysAgo),
      postedDaysAgo,
    });
  }

  return list;
}

const INTERNATIONAL_JOBS: JobListing[] = [
  {
    id: 'ch-001',
    region: 'schweiz',
    city: 'Zürich',
    title: {
      DE: 'Projektleiter Elektroinstallationen Großprojekte',
      EN: 'Lead Electrical Project Manager',
      BHS: 'Voditelj projekata elektroinstalacija',
    },
    company: 'Helvetia Kraftwerk AG',
    sector: 'engineering',
    contractType: { DE: 'Unbefristet · 100%', EN: 'Permanent · 100%', BHS: 'Neodređeno · 100%' },
    salary: 'CHF 9.200 / Mo',
    salaryMonthlyEur: 9600,
    accommodationIncluded: true,
    germanLevel: 'B2',
    highlights: {
      DE: ['Bewilligung B Unterstützung', 'Start-Studio in Zürich-West', '5 Wochen Ferien'],
      EN: ['B-Permit sponsorship', 'Starter studio in Zurich West', '5 weeks annual holiday'],
      BHS: ['Podrška za B dozvolu', 'Startni studio u Cirihu', '5 sedmica godišnjeg odmora'],
    },
    postedAt: { DE: 'Heute', EN: 'Today', BHS: 'Danas' },
    postedDaysAgo: 0,
  },
  {
    id: 'ch-002',
    region: 'schweiz',
    city: 'Basel',
    title: {
      DE: 'Dipl. Pflegefachperson HF — Privatklinik',
      EN: 'Certified Clinical Specialist Nurse',
      BHS: 'Diplomirana medicinska sestra — privatna klinika',
    },
    company: 'Rheinblick Privatklinik Basel',
    sector: 'healthcare',
    contractType: { DE: 'Unbefristet · 80–100%', EN: 'Permanent · 80–100%', BHS: 'Neodređeno · 80–100%' },
    salary: 'CHF 7.600 / Mo',
    salaryMonthlyEur: 7900,
    accommodationIncluded: true,
    germanLevel: 'B2',
    highlights: {
      DE: ['SRK-Anerkennung begleitet', 'Personalwohnung am Rhein', 'Überdurchschnittliche Pensionskasse'],
      EN: ['SRK recognition guidance', 'Riverside staff residence', 'Enhanced pension benefits'],
      BHS: ['SRK nostrifikacija uz podršku', 'Stan za osoblje na Rajni', 'Odličan penzioni fond'],
    },
    postedAt: { DE: 'Vor 2 Tagen', EN: '2 days ago', BHS: 'Prije 2 dana' },
    postedDaysAgo: 2,
  },
  {
    id: 'ch-003',
    region: 'schweiz',
    city: 'Zug',
    title: {
      DE: 'Wealth Operations & Private Client Specialist',
      EN: 'Wealth Operations & Private Client Specialist',
      BHS: 'Specijalista za upravljanje imovinom',
    },
    company: 'Alpine Sovereign Trust',
    sector: 'finance',
    contractType: { DE: 'Unbefristet · Hybrid', EN: 'Permanent · Hybrid', BHS: 'Neodređeno · Hibrid' },
    salary: 'CHF 11.400 / Mo',
    salaryMonthlyEur: 11850,
    accommodationIncluded: false,
    germanLevel: 'C1',
    highlights: {
      DE: ['Steuervorteil Kanton Zug', 'Annual Performance Bonus', 'Executive Relocation Concierge'],
      EN: ['Canton Zug tax advantage', 'Annual performance bonus', 'Executive relocation concierge'],
      BHS: ['Poreska prednost kantona Zug', 'Godišnji bonus', 'VIP podrška pri preseljenju'],
    },
    postedAt: { DE: 'Vor 4 Tagen', EN: '4 days ago', BHS: 'Prije 4 dana' },
    postedDaysAgo: 4,
  },
  {
    id: 'ae-001',
    region: 'dubai',
    city: 'Dubai Marina',
    title: {
      DE: 'Luxury Real Estate & VIP Portfolio Advisor',
      EN: 'Luxury Real Estate & VIP Portfolio Advisor',
      BHS: 'Savjetnik za luksuzne nekretnine i VIP klijente',
    },
    company: 'Emaar Royal Residences Partner',
    sector: 'finance',
    contractType: { DE: 'Full-Time · Residency Visa', EN: 'Full-Time · Residency Visa', BHS: 'Puno vrijeme · Rezident viza' },
    salary: 'AED 22.000 + Comm.',
    salaryMonthlyEur: 5500,
    accommodationIncluded: true,
    germanLevel: 'EN',
    highlights: {
      DE: ['0% Einkommensteuer', 'UAE-Visum & Krankenversicherung', 'Marina Apartment Startphase'],
      EN: ['0% personal income tax', 'UAE Residence Visa & medical', 'Marina apartment onboarding'],
      BHS: ['0% poreza na dohodak', 'UAE viza i zdravstveno osiguranje', 'Apartman u Marini za početak'],
    },
    postedAt: { DE: 'Heute', EN: 'Today', BHS: 'Danas' },
    postedDaysAgo: 0,
  },
  {
    id: 'ae-002',
    region: 'dubai',
    city: 'DIFC Dubai',
    title: {
      DE: 'VIP Guest Relations Director — Luxury Hospitality',
      EN: 'VIP Guest Relations Director — Luxury Hospitality',
      BHS: 'Direktor odnosa s VIP gostima — luksuzni hotel',
    },
    company: 'Burj Horizon Suites',
    sector: 'hospitality',
    contractType: { DE: 'Permanent · Tax-Free', EN: 'Permanent · Tax-Free', BHS: 'Neodređeno · Bez poreza' },
    salary: 'AED 26.500 / Mo',
    salaryMonthlyEur: 6600,
    accommodationIncluded: true,
    germanLevel: 'EN',
    highlights: {
      DE: ['Executive Residence inkl.', 'Jährlicher Heimflug inklusive', 'Steuerfreies Netto-Gehalt'],
      EN: ['Executive residence included', 'Annual return flight ticket', '100% tax-free net salary'],
      BHS: ['Executive apartman uključen', 'Godišnja povratna avionska karta', '100% neto plata bez poreza'],
    },
    postedAt: { DE: 'Vor 1 Tag', EN: '1 day ago', BHS: 'Prije 1 dan' },
    postedDaysAgo: 1,
  },
  {
    id: 'ae-003',
    region: 'dubai',
    city: 'Abu Dhabi',
    title: {
      DE: 'MEP Project Engineer — Smart Tower Development',
      EN: 'MEP Project Engineer — Smart Tower Development',
      BHS: 'MEP projektni inženjer — pametni tornjevi',
    },
    company: 'Gulf Sovereign Infrastructure',
    sector: 'engineering',
    contractType: { DE: '2-Year Renewable · Tax-Free', EN: '2-Year Renewable · Tax-Free', BHS: '2 godine · Bez poreza' },
    salary: 'AED 32.000 / Mo',
    salaryMonthlyEur: 8000,
    accommodationIncluded: true,
    germanLevel: 'EN',
    highlights: {
      DE: ['Wohnungs- & Transportbudget', 'Family Health Plan inklusive', 'Steuerfreies Paket'],
      EN: ['Housing & transport allowance', 'Family medical & schooling tier', 'Tax-free package'],
      BHS: ['Dodatak za stan i prevoz', 'Porodično zdravstveno osiguranje', 'Paket bez poreza'],
    },
    postedAt: { DE: 'Vor 3 Tagen', EN: '3 days ago', BHS: 'Prije 3 dana' },
    postedDaysAgo: 3,
  },
];

// 240 Germany + 180 Austria = 420 DE & AT realistic listings (+ 6 CH & Dubai = 426 total)
export const ALL_JOB_LISTINGS: JobListing[] = [
  ...generateRegionJobs('deutschland', 240, 101),
  ...generateRegionJobs('oesterreich', 180, 901),
  ...INTERNATIONAL_JOBS,
];

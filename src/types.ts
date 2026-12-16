export type Language = 'DE' | 'EN' | 'BHS';

export type PortalView =
  | 'home'
  | 'hub'
  | 'regions'
  | 'jobs'
  | 'unterkunft'
  | 'ausbildung'
  | 'bewerbung'
  | 'games';

export type MiniGameId = 'memory' | '2048' | 'reflex';

export type RegionId = 'deutschland' | 'oesterreich' | 'schweiz' | 'dubai';

export type HubFocus = 'job' | 'unterkunft' | null;

export type JobSector =
  | 'engineering'
  | 'healthcare'
  | 'hospitality'
  | 'logistics'
  | 'finance'
  | 'tech'
  | 'trades'
  | 'admin';

export type LocalizedText = Record<Language, string>;

export interface RegionInfo {
  id: RegionId;
  indexLabel: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  cities: string[];
  highlightMetric: string;
  accentNote: LocalizedText;
}

export interface JobListing {
  id: string;
  region: RegionId;
  city: string;
  title: LocalizedText;
  company: string;
  sector: JobSector;
  contractType: LocalizedText;
  salary: string;
  salaryMonthlyEur: number;
  accommodationIncluded: boolean;
  germanLevel: 'A2' | 'B1' | 'B2' | 'C1' | 'EN';
  highlights: Record<Language, string[]>;
  postedAt: LocalizedText;
  postedDaysAgo: number;
}

export interface AccommodationListing {
  id: string;
  region: RegionId;
  city: string;
  title: LocalizedText;
  type: LocalizedText;
  monthlyPrice: string;
  distanceToWork: LocalizedText;
  features: Record<Language, string[]>;
  availableFrom: LocalizedText;
}

export interface AusbildungProgram {
  id: string;
  country: 'DE' | 'AT';
  city: string;
  title: LocalizedText;
  duration: LocalizedText;
  monthlyAllowance: string;
  languageRequired: string;
  startDate: LocalizedText;
  benefits: Record<Language, string[]>;
}

export interface ApplicantProfile {
  fullName: string;
  email: string;
  phone: string;
  targetRole: string;
  germanLevel: string;
  needsHousing: boolean;
  experienceYears: string;
  notes: string;
}

export const defaultSportLabels = ['Padel', 'Pickle', 'Tennis'] as const;
export const defaultRadiusChoices = [50, 100] as const;

export type SportLabel = (typeof defaultSportLabels)[number];
export type RadiusChoice = (typeof defaultRadiusChoices)[number];

export type PlayerCard = {
  id: string;
  initials: string;
  name: string;
  sport: SportLabel;
  level: string;
  distanceKm: number;
  rating: number;
  reviews: number;
  availability: string;
  usualCourt: string;
  note: string;
  arrivalStatus: string;
  zone: string;
  badges: string[];
  markerX: number;
  markerY: number;
  isNew: boolean;
};

export type CourtCard = {
  id: string;
  name: string;
  area: string;
  openSlots: string;
  price: string;
  markerX: number;
  markerY: number;
  vibe: string;
};

export type TournamentCard = {
  id: string;
  title: string;
  host: string;
  sport: SportLabel;
  fee: string;
  date: string;
  note: string;
};

export type CoachCard = {
  id: string;
  initials: string;
  name: string;
  specialty: string;
  price: string;
  nextSlot: string;
};

export type SpaceCard = {
  id: string;
  name: string;
  members: number;
  activity: string;
  note: string;
};

export type GearListing = {
  id: string;
  title: string;
  condition: string;
  price: string;
  seller: string;
  zone: string;
};

export type ReviewCard = {
  id: string;
  author: string;
  rating: string;
  body: string;
};

export type PerformanceStat = {
  label: string;
  value: string;
};

export type ProfileAvailabilitySlot = {
  day: string;
  window: string;
};

export type CurrentUserProfile = {
  initials: string;
  name: string;
  homeZone: string;
  primarySport: string;
  rating: string;
  reviews: number;
  autoNotify: string;
  usualCourts: string[];
  bio: string;
};

export type SportmateAppData = {
  sportLabels: SportLabel[];
  radiusChoices: RadiusChoice[];
  players: PlayerCard[];
  featuredCourts: CourtCard[];
  tournaments: TournamentCard[];
  coaches: CoachCard[];
  spaces: SpaceCard[];
  gearListings: GearListing[];
  reviewCards: ReviewCard[];
  performanceStats: PerformanceStat[];
  profileAvailability: ProfileAvailabilitySlot[];
  currentUser: CurrentUserProfile;
};

export const emptySportmateData: SportmateAppData = {
  sportLabels: [...defaultSportLabels],
  radiusChoices: [...defaultRadiusChoices],
  players: [],
  featuredCourts: [],
  tournaments: [],
  coaches: [],
  spaces: [],
  gearListings: [],
  reviewCards: [],
  performanceStats: [],
  profileAvailability: [],
  currentUser: {
    initials: 'SM',
    name: 'SportMate Player',
    homeZone: 'Nearby courts',
    primarySport: 'Padel',
    rating: '0.0',
    reviews: 0,
    autoNotify: 'Not configured yet',
    usualCourts: [],
    bio: 'Your SportMate profile will appear here once the API is connected.',
  },
};

export const defaultSportLabels = ['Padel', 'Pickle', 'Tennis'] as const;
export const defaultRadiusChoices = [50, 100] as const;
export const playerPresenceStates = ['arrived', 'playing', 'traveling', 'standby'] as const;
export const homeActionKeys = ['court', 'match', 'coach', 'gear'] as const;

export type SportLabel = (typeof defaultSportLabels)[number];
export type RadiusChoice = (typeof defaultRadiusChoices)[number];
export type PlayerPresenceState = (typeof playerPresenceStates)[number];
export type HomeActionKey = (typeof homeActionKeys)[number];

export type PlayerCard = {
  id: string;
  initials: string;
  name: string;
  sport: SportLabel;
  presenceState: PlayerPresenceState;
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
  openSlotsCount: number;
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

export type MatchParticipant = {
  id: string;
  initials: string;
  name: string;
  presenceState: PlayerPresenceState;
};

export type MatchHost = MatchParticipant & {
  rating: number;
};

export type MatchCard = {
  id: string;
  title: string;
  sport: SportLabel;
  venueName: string;
  area: string;
  courtLabel: string;
  startLabel: string;
  skillLabel: string;
  pricePerPlayer: string;
  confirmedPlayers: number;
  totalPlayers: number;
  statusLabel: string;
  isFeatured: boolean;
  isLive: boolean;
  host: MatchHost;
  participants: MatchParticipant[];
};

export type HomeQuickAction = {
  key: HomeActionKey;
  subtitle: string;
};

export type SportmateHomeData = {
  activePlayers: PlayerCard[];
  featuredBooking: MatchCard | null;
  liveMatchCount: number;
  openMatches: MatchCard[];
  quickActions: HomeQuickAction[];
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
  home: SportmateHomeData;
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
  home: {
    activePlayers: [],
    featuredBooking: null,
    liveMatchCount: 0,
    openMatches: [],
    quickActions: [],
  },
};

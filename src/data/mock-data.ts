export const sportLabels = ['Padel', 'Pickle', 'Tennis'] as const;
export const radiusChoices = [50, 100] as const;

export type PlayerCard = {
  id: string;
  initials: string;
  name: string;
  sport: (typeof sportLabels)[number];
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

export const players: PlayerCard[] = [
  {
    id: 'aisha',
    initials: 'AK',
    name: 'Aisha Khan',
    sport: 'Padel',
    level: 'Advanced doubles',
    distanceKm: 8,
    rating: 4.9,
    reviews: 48,
    availability: 'Tonight, 7:30 PM',
    usualCourt: 'Portside Padel, Marina',
    note: 'Fast hands, friendly, and always happy to slot expats into mixed doubles.',
    arrivalStatus: 'Reached the club 6 min ago',
    zone: 'Dubai Marina',
    badges: ['Women-friendly', 'Weeknight regular', 'Arabic + English'],
    markerX: 74,
    markerY: 28,
    isNew: true,
  },
  {
    id: 'ryan',
    initials: 'RM',
    name: 'Ryan Moretti',
    sport: 'Pickle',
    level: '4.0 social',
    distanceKm: 16,
    rating: 4.8,
    reviews: 31,
    availability: 'Tomorrow, 6:00 PM',
    usualCourt: 'JLT Rally Deck',
    note: 'Organizes fast-fill sessions and runs a rotating Friday ladder.',
    arrivalStatus: 'ETA 12 min',
    zone: 'JLT',
    badges: ['Last-minute fill', 'Expat guide', 'Friday ladders'],
    markerX: 58,
    markerY: 44,
    isNew: false,
  },
  {
    id: 'sofia',
    initials: 'SM',
    name: 'Sofia Malik',
    sport: 'Tennis',
    level: 'Intermediate baseliner',
    distanceKm: 22,
    rating: 4.7,
    reviews: 27,
    availability: 'Sat, 9:00 AM',
    usualCourt: 'Al Wasl Club Courts',
    note: 'Great for match play, practice sets, and score tracking.',
    arrivalStatus: 'On court now',
    zone: 'Al Wasl',
    badges: ['Morning matches', 'Stats tracker', 'Rival-ready'],
    markerX: 44,
    markerY: 53,
    isNew: true,
  },
  {
    id: 'daniel',
    initials: 'DT',
    name: 'Daniel Turner',
    sport: 'Padel',
    level: 'Competitive left-side',
    distanceKm: 41,
    rating: 5,
    reviews: 62,
    availability: 'Today, 10:00 PM',
    usualCourt: 'Palm Harbor Courts',
    note: 'Looking for serious sets and tournament partners.',
    arrivalStatus: 'Warm-up started',
    zone: 'Palm Jumeirah',
    badges: ['Tournament mode', 'Coach-friendly', 'Late sessions'],
    markerX: 82,
    markerY: 62,
    isNew: false,
  },
  {
    id: 'mariam',
    initials: 'MR',
    name: 'Mariam Riaz',
    sport: 'Pickle',
    level: 'Beginner plus',
    distanceKm: 67,
    rating: 4.6,
    reviews: 18,
    availability: 'Sun, 5:30 PM',
    usualCourt: 'Downtown Bounce Hall',
    note: 'Perfect for newcomers who want a low-pressure first game in Dubai.',
    arrivalStatus: 'Auto-alert candidate',
    zone: 'Downtown',
    badges: ['New in Dubai', 'Beginner-safe', 'Learns fast'],
    markerX: 31,
    markerY: 36,
    isNew: true,
  },
  {
    id: 'omar',
    initials: 'OH',
    name: 'Omar Habib',
    sport: 'Tennis',
    level: 'League regular',
    distanceKm: 94,
    rating: 4.8,
    reviews: 40,
    availability: 'Thu, 8:30 PM',
    usualCourt: 'Mirdif Match Point',
    note: 'Keeps detailed records, streaks, and rematch notes.',
    arrivalStatus: 'Within 100 km ring',
    zone: 'Mirdif',
    badges: ['League tracker', 'Reliable commute', 'Reviews everyone'],
    markerX: 19,
    markerY: 68,
    isNew: false,
  },
];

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

export const featuredCourts: CourtCard[] = [
  {
    id: 'portside',
    name: 'Portside Padel',
    area: 'Dubai Marina',
    openSlots: '4 open slots tonight',
    price: 'AED 220 / court',
    markerX: 76,
    markerY: 24,
    vibe: 'Harbor lights, glass walls, strong after-work crowd.',
  },
  {
    id: 'rally',
    name: 'Rally Deck',
    area: 'JLT',
    openSlots: '2 courts free at 8:00 PM',
    price: 'AED 180 / court',
    markerX: 56,
    markerY: 40,
    vibe: 'Pickle-focused, quick ladder matches, cafe upstairs.',
  },
  {
    id: 'downtown',
    name: 'Downtown Bounce Hall',
    area: 'Downtown',
    openSlots: 'Coach lane available now',
    price: 'AED 160 / court',
    markerX: 30,
    markerY: 32,
    vibe: 'Fast onboarding, beginner clinics, indoor air-conditioned.',
  },
];

export const tournaments = [
  {
    id: 'desert-sprint',
    title: 'Desert Sprint Open',
    host: 'Palm Harbor Courts',
    sport: 'Padel',
    fee: 'AED 140',
    date: 'June 7, 7:00 PM',
    note: 'Mixed doubles draw with in-app waitlist and payment.',
  },
  {
    id: 'sunrise-ladder',
    title: 'Sunrise Ladder',
    host: 'Al Wasl Club Courts',
    sport: 'Tennis',
    fee: 'AED 95',
    date: 'June 8, 8:00 AM',
    note: 'Perfect for players who want verified stats on their profile.',
  },
];

export const coaches = [
  {
    id: 'coach-leila',
    initials: 'LC',
    name: 'Coach Leila Carter',
    specialty: 'Padel positioning and fast doubles chemistry',
    price: 'AED 240 / hour',
    nextSlot: 'Today, 6:15 PM',
  },
  {
    id: 'coach-imran',
    initials: 'IK',
    name: 'Coach Imran Khalid',
    specialty: 'Tennis footwork rebuilds and match IQ',
    price: 'AED 210 / hour',
    nextSlot: 'Tomorrow, 9:00 AM',
  },
];

export const spaces = [
  {
    id: 'marina-mixers',
    name: 'Marina Night Mixers',
    members: 126,
    activity: '8 chats live now',
    note: 'Fast invites for after-work padel and last-minute fourths.',
  },
  {
    id: 'new-in-dubai',
    name: 'New in Dubai',
    members: 84,
    activity: '12 welcomes this week',
    note: 'Guided onboarding for expats by neighborhood, level, and language.',
  },
  {
    id: 'pickle-circuit',
    name: 'Pickle Circuit',
    members: 59,
    activity: '3 gear swaps pending',
    note: 'Marketplace, score logging, and weekend open-play plans.',
  },
];

export const gearListings = [
  {
    id: 'racket-1',
    title: 'Babolat padel racket',
    condition: 'Lightly used',
    price: 'AED 420',
    seller: 'Ryan',
    zone: 'JLT pickup',
  },
  {
    id: 'shoes-1',
    title: 'Asics clay shoes',
    condition: 'Almost new',
    price: 'AED 190',
    seller: 'Sofia',
    zone: 'Al Wasl pickup',
  },
];

export const reviewCards = [
  {
    id: 'review-1',
    author: 'Nina',
    rating: '5.0',
    body: 'Super reliable. Arrived early, split the booking smoothly, and followed up with a rematch invite.',
  },
  {
    id: 'review-2',
    author: 'Bilal',
    rating: '4.9',
    body: 'Great vibe in group chat and very fair with level matching for mixed sessions.',
  },
];

export const performanceStats = [
  { label: 'Win rate', value: '67%' },
  { label: 'Best streak', value: '6' },
  { label: 'Rivals logged', value: '4' },
  { label: 'Courts tried', value: '11' },
];

export const profileAvailability = [
  { day: 'Mon', window: '7 PM - 10 PM' },
  { day: 'Wed', window: '7 PM - 9 PM' },
  { day: 'Fri', window: '6 PM - 11 PM' },
  { day: 'Sun', window: '8 AM - 12 PM' },
];

export const currentUser = {
  initials: 'MA',
  name: 'Muhammad Ahad',
  homeZone: 'Dubai Marina',
  primarySport: 'Padel + Tennis',
  rating: '4.8',
  reviews: 29,
  autoNotify: '50 km active, 100 km standby',
  usualCourts: ['Portside Padel', 'Al Wasl Club Courts', 'Rally Deck'],
  bio: 'Likes high-energy doubles, clean scheduling, and tracking progress over time.',
};

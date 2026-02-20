import { Resort, ResortCategory, TransferType } from '../types';

export const RESORTS: Resort[] = [
  {
    id: 'soneva-jani',
    name: 'Soneva Jani',
    category: ResortCategory.ULTRA_LUXURY,
    description: 'Iconic overwater villas with retractable roofs and private water slides into the lagoon.',
    pricePerNight: 3500,
    image: 'https://picsum.photos/seed/soneva/800/600',
    features: ['Water Slides', 'Retractable Roof', 'Private Cinema', 'Observatory'],
    transfer: {
      type: TransferType.SEAPLANE,
      price: 600,
      duration: '45 min'
    },
    vibes: ['Barefoot Luxury', 'Playful', 'Eco-conscious'],
    rating: 4.9
  },
  {
    id: 'st-regis-vommuli',
    name: 'The St. Regis Maldives Vommuli Resort',
    category: ResortCategory.ULTRA_LUXURY,
    description: 'Architectural masterpiece featuring the whale shark-inspired Whale Bar and Iridium Spa.',
    pricePerNight: 2800,
    image: 'https://picsum.photos/seed/stregis/800/600',
    features: ['Iridium Spa', 'Butler Service', 'Whale Bar', 'Overwater Villas'],
    transfer: {
      type: TransferType.SEAPLANE,
      price: 650,
      duration: '45 min'
    },
    vibes: ['Polished', 'Contemporary', 'Sophisticated'],
    rating: 4.8
  },
  {
    id: 'joali-being',
    name: 'JOALI BEING',
    category: ResortCategory.ULTRA_LUXURY,
    description: 'The first dedicated wellbeing island retreat in the Maldives, focused on weightlessness.',
    pricePerNight: 2200,
    image: 'https://picsum.photos/seed/joali/800/600',
    features: ['Hydrotherapy', 'Herbology Center', 'Sound Healing', 'Wellness Consultations'],
    transfer: {
      type: TransferType.SEAPLANE,
      price: 580,
      duration: '40 min'
    },
    vibes: ['Wellness', 'Serene', 'Organic'],
    rating: 4.9
  },
  {
    id: 'anantara-kihavah',
    name: 'Anantara Kihavah Maldives Villas',
    category: ResortCategory.LUXURY,
    description: 'Home to the world\'s most famous underwater restaurant and an overwater observatory.',
    pricePerNight: 1600,
    image: 'https://picsum.photos/seed/anantara/800/600',
    features: ['Underwater Restaurant', 'Observatory', 'Bio-reserve', 'Private Pools'],
    transfer: {
      type: TransferType.SEAPLANE,
      price: 620,
      duration: '35 min'
    },
    vibes: ['Classic Luxury', 'Marine Life', 'Romantic'],
    rating: 4.7
  },
  {
    id: 'centara-ras-fushi',
    name: 'Centara Ras Fushi Resort & Spa',
    category: ResortCategory.VALUE_LUXURY,
    description: 'Adults-only retreat perfect for couples seeking value without compromising on the Maldives experience.',
    pricePerNight: 450,
    image: 'https://picsum.photos/seed/centara/800/600',
    features: ['Adults Only', 'PADI Dive Center', 'Multiple Bars', 'Evening Entertainment'],
    transfer: {
      type: TransferType.SPEEDBOAT,
      price: 150,
      duration: '20 min'
    },
    vibes: ['Social', 'Lively', 'Value'],
    rating: 4.4
  }
];

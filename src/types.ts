export enum Type {
  TYPE_UNSPECIFIED = "TYPE_UNSPECIFIED",
  STRING = "STRING",
  NUMBER = "NUMBER",
  INTEGER = "INTEGER",
  BOOLEAN = "BOOLEAN",
  ARRAY = "ARRAY",
  OBJECT = "OBJECT",
  NULL = "NULL",
}

export enum ResortCategory {
  ULTRA_LUXURY = 'Ultra-Luxury',
  LUXURY = 'Luxury',
  PREMIUM = 'Premium',
  VALUE_LUXURY = 'Value Luxury'
}

export enum TransferType {
  SPEEDBOAT = 'Speedboat',
  SEAPLANE = 'Seaplane',
  DOMESTIC_FLIGHT = 'Domestic Flight'
}

export interface Resort {
  id: string;
  name: string;
  category: ResortCategory;
  description: string;
  pricePerNight: number;
  image: string;
  features: string[];
  transfer: {
    type: TransferType;
    price: number;
    duration: string;
  };
  vibes: string[];
  rating: number;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  suggestions?: string[];
  recommendedResorts?: string[]; // IDs of resorts
}

export interface Booking {
  resortId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
}

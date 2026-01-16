export type ViewState = 'SETUP' | 'DASHBOARD' | 'SOS' | 'COMMUNITY' | 'REWARD';

export interface UserSettings {
  startDate: string; // ISO date string
  dailySavings: number;
  currencyUnit: RewardUnitType;
  goalAmount: number;
  goalName: string;
}

export type RewardUnitType = 'CHICKEN' | 'COFFEE' | 'BURGER' | 'BOOK';

export interface RewardUnit {
  type: RewardUnitType;
  name: string;
  price: number;
  emoji: string;
  iconName: string;
}

export interface Post {
  id: string;
  user: string;
  badge: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface RankingUser {
  rank: number;
  name: string;
  savedAmount: number;
  title: string;
}

export type HelpCategory = 'URGENT' | 'FOSTER' | 'MEDICAL_AID';

export interface HelpPost {
  id: string;
  category: HelpCategory;
  title: string;
  description: string;
  imageUrl: string;
  distanceKm: number;
  helpersCount: number;
  isSensitive: boolean;
}

export type LostFoundType = 'LOST' | 'FOUND';

export interface LostFoundPost {
  id: string;
  type: LostFoundType;
  title: string;
  description: string;
  imageUrl: string;
  distanceKm: number;
  createdAt: string;
}

export interface AdoptionPost {
  id: string;
  name: string;
  ageLabel: string;
  tag: string;
  description: string;
  imageUrl: string;
  distanceKm: number;
}

export interface HomeFeed {
  helpPosts: HelpPost[];
  lostFoundPosts: LostFoundPost[];
  adoptionPosts: AdoptionPost[];
}
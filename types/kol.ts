export type Platform = 'tiktok' | 'instagram' | 'youtube' | 'facebook' | 'threads';

export type Niche =
  | 'beauty'
  | 'food'
  | 'gaming'
  | 'fashion'
  | 'tech'
  | 'travel'
  | 'fitness'
  | 'parenting'
  | 'entertainment'
  | 'lifestyle'
  | 'education'
  | 'finance';

export type InfluenceRating = 'good' | 'neutral' | 'caution';

export interface PriceItem {
  label: string;
  price: number;
}

export interface CaseStudy {
  title: string;
  views: string;
}

export interface InfluenceReview {
  rating: InfluenceRating;
  summary: string;
}

export interface Kol {
  slug: string;
  name: string;
  initials: string;
  niche: Niche;
  niches: Niche[];
  platform: Platform;
  platforms: Platform[];
  location: string;
  followers: number;
  engagementRate: number;
  avgViews: number;
  verified: boolean;
  bio: string;
  influenceReview: InfluenceReview;
  caseStudies: CaseStudy[];
  prices: PriceItem[];
  startingPrice: number;
}

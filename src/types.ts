export type Category = 'dev-tools' | 'coding' | 'platforms' | 'community' | 'other';

export interface Rewind {
  id: string;
  name: string;
  brand: string;
  title: string;
  url: string;
  category: Category;
  tagline: string;
  requiresLogin: boolean;
  logo?: string;
  logoDomain?: string;
  featured?: boolean;
  tile?: string;
  addedOn: string;
}

export const CATEGORIES: Record<Category, string> = {
  'dev-tools': 'Dev tools',
  coding: 'Coding',
  platforms: 'Platforms',
  community: 'Community',
  other: 'Other',
};

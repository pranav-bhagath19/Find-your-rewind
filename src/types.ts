export type Category = 'dev-tools' | 'ai' | 'learning' | 'finance' | 'media' | 'other';

export interface Rewind {
  id: string;
  name: string;
  url: string;
  category: Category;
  tagline: string;
  requiresLogin: boolean;
  logo?: string;
  addedOn: string;
}

export const CATEGORIES: Record<Category, string> = {
  'dev-tools': 'Dev tools',
  ai: 'AI',
  learning: 'Learning',
  finance: 'Finance',
  media: 'Media',
  other: 'Other',
};

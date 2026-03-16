export interface Article {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  source: string;
  url: string;
  publishedAt: string;
}

export type Category =
  | 'Product Design'
  | 'Transportation Design'
  | 'CMF Design'
  | 'UI Design'
  | 'UX Design'
  | 'VI Design'
  | 'Architectural Design'
  | 'AI Design';

export const CATEGORIES: Category[] = [
  'Product Design',
  'Transportation Design',
  'CMF Design',
  'UI Design',
  'UX Design',
  'VI Design',
  'Architectural Design',
  'AI Design',
];

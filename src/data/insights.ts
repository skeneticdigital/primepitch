export interface InsightCategory {
  number: string;
  id: string;
  title: string;
  description: string;
}

export interface InsightArticle {
  slug: string;
  categoryId: string;
  title: string;
  summary: string;
  publishDate: string;
  readTime?: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  body: string[];
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    number: '01',
    id: 'capital-financial-strategy',
    title: 'Capital & Financial Strategy',
    description: 'Financial structuring, project finance, capital access and transaction readiness.',
  },
  {
    number: '02',
    id: 'people-organisational-strategy',
    title: 'People & Organisational Strategy',
    description: 'Leadership, workforce transformation and organisational effectiveness.',
  },
  {
    number: '03',
    id: 'digital-transformation-cybersecurity',
    title: 'Digital Transformation & Cybersecurity',
    description: 'Enterprise technology, software innovation, automation and digital resilience.',
  },
  {
    number: '04',
    id: 'infrastructure-energy',
    title: 'Infrastructure & Energy',
    description: 'Real estate development, renewable energy and infrastructure opportunities.',
  },
  {
    number: '05',
    id: 'procurement-supply-chain',
    title: 'Procurement & Supply Chain',
    description: 'Strategic sourcing, logistics, procurement and operational efficiency.',
  },
];

/**
 * Approved published articles.
 * Intentionally empty until approved editorial content is provided by Prime Pitch Consulting.
 * Adding entries here automatically populates the Insights listing and /insights/:slug detail pages.
 */
export const PUBLISHED_ARTICLES: InsightArticle[] = [];

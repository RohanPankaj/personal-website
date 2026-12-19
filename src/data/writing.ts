// The Writing page and the Home page's "Selected writing" both read from here.
// To add a piece: add an entry. Leave `url` out while it's "coming soon".

export type Category = 'pol' | 'exp' | 'tho';

export const categories: Record<Category, { label: string; tab: string; tag: string; color: string; wash: string }> = {
  pol: { label: 'Science & tech policy', tab: 'Policy', tag: 'Policy', color: '#C13B2F', wash: '#FAEEEA' },
  exp: { label: 'Explainers', tab: 'Explainers', tag: 'Explainer', color: '#24457F', wash: '#E9EEF7' },
  tho: { label: 'Random thoughts', tab: 'Random thoughts', tag: 'Thought', color: '#6E5310', wash: '#F4EEDD' },
};

export interface Piece {
  title: string;
  category: Category;
  date: string; // as shown, e.g. "Jan 2024" or "2025"
  summary: string; // HTML allowed
  url?: string;
  venue?: string; // short venue label for the link, e.g. "BPR"
  venueLong?: string; // e.g. "Brown Political Review"
  homeKicker?: string; // label on the Home page list
  homeRank?: number; // show on the Home page, in this order (1 = top)
}

export const writing: Piece[] = [
  {
    title: 'What Policymakers Should Know About Quantum',
    category: 'pol',
    date: '2025',
    summary: 'Cutting through the hype cycle: where government funding genuinely moves the needle, and why over-promising hurts the field.',
    homeKicker: 'Essay · Science policy',
    homeRank: 2,
  },
  {
    title: 'What Is Quantum Computing, Really?',
    category: 'exp',
    date: '2025',
    summary: 'A jargon-light walk through what a qubit actually is, and what quantum computers will <em>not</em> do.',
    homeKicker: 'Essay · Quantum computing',
    homeRank: 1,
  },
  {
    title: 'Energizing Regulation',
    category: 'pol',
    date: 'Jan 2024',
    summary: 'On the regulatory bottlenecks standing between the United States and a faster clean-energy transition.',
    url: 'https://brownpoliticalreview.org/2024/01/energizing-regulation/',
    venue: 'BPR',
    venueLong: 'Brown Political Review',
    homeRank: 3,
  },
  {
    title: 'The Quantum Bombe',
    category: 'pol',
    date: 'Oct 2023',
    summary: 'What the race to break encryption with quantum computers means for security, privacy, and the long shadow of Bletchley Park.',
    url: 'https://brownpoliticalreview.org/2023/10/the-quantum-bombe/',
    venue: 'BPR',
    venueLong: 'Brown Political Review',
    homeRank: 4,
  },
];

export const homeWriting = writing
  .filter((p) => p.homeRank !== undefined)
  .sort((a, b) => (a.homeRank ?? 0) - (b.homeRank ?? 0));

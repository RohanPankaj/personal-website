// The categories, and how the settings in each writing file are read.

export type Category = 'pol' | 'exp' | 'tut' | 'tho';

export const categories: Record<Category, { label: string; tab: string; tag: string; empty: string }> = {
  pol: { label: 'Science & tech policy', tab: 'Policy', tag: 'Policy', empty: 'Essays on science and policy will show up here.' },
  exp: { label: 'Explainers', tab: 'Explainers', tag: 'Explainer', empty: 'Short pieces on how things work will show up here.' },
  tut: { label: 'Tutorials', tab: 'Tutorials', tag: 'Tutorial', empty: 'Step-by-step guides will show up here.' },
  tho: { label: 'Random thoughts', tab: 'Random thoughts', tag: 'Thought', empty: 'Short, looser notes will show up here.' },
};

// Accepts any of the names above, in any case. No category means a random thought.
export function parseCategory(value = 'thought'): Category | undefined {
  const v = value.toLowerCase();
  return (Object.keys(categories) as Category[]).find((c) => {
    const { label, tab, tag } = categories[c];
    return [c, label, tab, tag, `${tag}s`].some((name) => name.toLowerCase() === v);
  });
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export interface PieceDate {
  shown: string; // what the page shows
  sort: number; // yyyymmdd, for newest-first order
}

// "2026-01-15" shows as "Jan 2026". Anything else shows as typed and only needs a year.
// Missing parts sort as late as possible: "2025" comes before "Mar 2025". No date sorts first.
export function parseDate(value?: string): PieceDate | undefined {
  if (!value) return { shown: '', sort: Infinity };
  const iso = value.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?(?!\d)/);
  if (iso) {
    const [year, month, day] = [Number(iso[1]), Number(iso[2]), Number(iso[3] ?? 31)];
    if (month < 1 || month > 12 || day < 1 || day > 31) return undefined;
    return { shown: `${MONTHS[month - 1]} ${year}`, sort: year * 10000 + month * 100 + day };
  }
  const year = value.match(/\b(?:19|20)\d\d\b/);
  if (!year) return undefined;
  const name = value.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i)?.[1].toLowerCase();
  const month = name ? MONTHS.findIndex((m) => m.toLowerCase() === name) + 1 : 12;
  const day = name ? Number(value.match(/\b(\d{1,2})(?:st|nd|rd|th)?\b/)?.[1] ?? 31) : 31;
  return { shown: value, sort: Number(year[0]) * 10000 + month * 100 + day };
}

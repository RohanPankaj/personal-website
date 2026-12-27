// Turns the files in src/content/writing/ into the lists on the Writing and Home pages.
// To add a piece, add a .md file there. See src/content/writing/README.md.
import { getCollection, type CollectionEntry } from 'astro:content';
import { url } from '../lib/url';
import { categories, type Category } from '../lib/writing-fields';

export interface Piece {
  entry: CollectionEntry<'writing'>;
  title: string;
  category: Category;
  date: string;
  summary: string; // HTML
  description: string; // the summary as plain text
  kind: 'page' | 'external' | 'soon'; // text on this site, a link elsewhere, or neither yet
  href?: string;
  linkLabel: string; // on the Writing page
  homeLabel: string; // above the title on the Home page
  homeRank?: number;
}

const EMPHASIS = /\*(\S(?:[^*]*\S)?)\*/g;
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function toPiece(entry: CollectionEntry<'writing'>): Piece {
  const { title, category, date, summary = '', link, publication, publication_short, home, home_label } = entry.data;
  const kind = link ? 'external' : entry.body ? 'page' : 'soon';
  const label = categories[category].tag;
  const site = link && /^http/i.test(link) ? new URL(link).hostname.replace(/^www\./, '') : undefined;
  return {
    entry,
    title,
    category,
    date: date.shown,
    summary: esc(summary).replace(EMPHASIS, '<em>$1</em>'),
    description: summary.replace(EMPHASIS, '$1'),
    kind,
    href: link ? (link.startsWith('/') ? url(link) : link) : kind === 'page' ? url(`/writing/${entry.id}/`) : undefined,
    linkLabel: kind === 'external' ? `${publication_short ?? publication ?? site ?? 'Read'} ↗` : kind === 'page' ? 'Read →' : 'Coming soon',
    homeLabel: home_label ?? (kind === 'external' ? `${publication ?? site ?? label} ↗` : label),
    homeRank: home,
  };
}

/** Every piece, newest first. */
export async function getWriting(): Promise<Piece[]> {
  const entries = await getCollection('writing');
  const newestFirst = (a: CollectionEntry<'writing'>, b: CollectionEntry<'writing'>) =>
    a.data.date.sort === b.data.date.sort ? a.id.localeCompare(b.id) : a.data.date.sort < b.data.date.sort ? 1 : -1;
  return entries.sort(newestFirst).map(toPiece);
}

/** The pieces with a `home` number, in that order. */
export async function getHomeWriting(): Promise<Piece[]> {
  return (await getWriting())
    .filter((p) => p.homeRank !== undefined)
    .sort((a, b) => a.homeRank! - b.homeRank!);
}

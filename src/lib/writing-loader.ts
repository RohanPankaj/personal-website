// Loads src/content/writing/*.md, and is forgiving about how the settings at
// the top of each file are written, so a stray colon can't break the deploy.
import { glob, type Loader } from 'astro/loaders';
import { basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Quote plain `key: value` lines, so colons, # and quotes in a title are safe
// in YAML. Lists, multi-line text and already-quoted values are left alone.
function tidySettings(settings: string): string {
  let inBlock = false; // inside a multi-line `key: >-` or `key: |` value
  return settings.split('\n').map((line) => {
    if (inBlock && /^(\s|$)/.test(line)) return line;
    inBlock = false;
    const m = line.match(/^([A-Za-z][\w -]*?)\s*:(?:\s+(.*?))?\s*$/);
    if (!m) return line;
    const key = m[1].toLowerCase();
    const value = m[2] ?? '';
    inBlock = /^[|>][-+\d]*$/.test(value);
    const quoted = /^"([^"\\]|\\.)*"$/.test(value) || /^'([^']|'')*'$/.test(value);
    const plain = value && !inBlock && !quoted && !/^\[.*\]$/.test(value) && !/^\{.*\}$/.test(value) && !value.startsWith('#');
    return `${key}: ${plain ? JSON.stringify(value) : value}`;
  }).join('\n');
}

function tidyFile(raw: string): string {
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trimStart();
  const m = text.match(/^---[ \t]*\n([\s\S]*?)(?:^|\n)---[ \t]*(?:\n|$)/);
  return m ? `---\n${tidySettings(m[1])}\n---\n${text.slice(m[0].length)}` : text;
}

function titleFromPath(path: string): string {
  const name = basename(path, '.md');
  const words = (name === 'index' ? basename(dirname(path)) : name).replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function writingLoader(): Loader {
  const files = glob({
    base: './src/content/writing',
    // Files starting with "_" are drafts or templates, and README.md is the how-to.
    pattern: ['**/*.md', '!**/_*', '!**/README.md'],
  });
  return {
    name: 'writing-loader',
    load: (context) => {
      const md = context.entryTypes.get('.md')!;
      const entryTypes = new Map(context.entryTypes);
      entryTypes.set('.md', {
        ...md,
        async getEntryInfo({ contents, fileUrl }) {
          const info = await md.getEntryInfo({ contents: tidyFile(contents), fileUrl });
          // The page prints the title itself, so take it from (or drop) a leading "# Title".
          const heading = info.body.match(/^#[ \t]+(.+?)[ \t#]*(?:\n|$)/);
          if (heading && (!info.data.title || info.data.title === heading[1])) {
            info.data.title = heading[1];
            info.body = info.body.slice(heading[0].length).trim();
          }
          info.data.title ||= titleFromPath(fileURLToPath(fileUrl));
          return info;
        },
      });
      return files.load({ ...context, entryTypes });
    },
  };
}

// Shared by the app (src/data/posts.js) and the build-time prerender (scripts/prerender-blog.mjs).
// Keep this file free of browser- and Node-only APIs.

// Public address of the site, used for absolute links in social previews.
// Change this one line when the custom domain is live.
export const SITE_URL = 'https://dhruv-desai.vercel.app';

// Minimal frontmatter: `key: value` lines between two `---` fences.
export function parsePost(raw, slug) {
  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`Post "${slug}" is missing its --- frontmatter block`);
  const meta = {};
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const key of ['title', 'date', 'description']) {
    if (!meta[key]) throw new Error(`Post "${slug}" needs a "${key}" in its frontmatter`);
  }
  const body = match[2].trim();
  const words = body.split(/\s+/).filter(Boolean).length;
  return { slug, ...meta, body, readingMinutes: Math.max(1, Math.round(words / 220)) };
}

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric' });

export const byNewest = (a, b) => (a.date < b.date ? 1 : -1);

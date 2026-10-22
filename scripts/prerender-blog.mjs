// Runs after `vite build`. LinkedIn, X and other link-preview crawlers don't run JavaScript,
// so each blog page gets its own static HTML file with the right <title> and Open Graph tags.
// Vercel serves these real files before the SPA rewrite in vercel.json kicks in.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { SITE_URL, byNewest, formatDate, parsePost } from '../src/lib/blog.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const contentDir = path.join(root, 'content', 'blog');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page({ title, description, url, image, type, body }) {
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="Dhruv Desai" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ');

  let html = template
    // Drop the homepage's own title/description/social tags; this page supplies its own
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace(/<link rel="canonical"[^>]*>\s*/g, '')
    .replace(/<meta (property="og:|name="twitter:)[^>]*>\s*/g, '')
    .replace('</head>', `    ${tags}\n  </head>`);
  // Readable content for crawlers and no-JS readers; React replaces it on load
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html;
}

function write(relDir, html) {
  const dir = path.join(dist, relDir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log(`  prerendered /${relDir}`);
}

const posts = fs.readdirSync(contentDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => parsePost(fs.readFileSync(path.join(contentDir, f), 'utf8'), f.replace(/\.md$/, '')))
  .sort(byNewest);

for (const post of posts) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = `${SITE_URL}${post.cover || '/og-home.png'}`;
  const body = `<article><h1>${escapeHtml(post.title)}</h1><p>${formatDate(post.date)}</p>${marked.parse(post.body)}</article>`;
  write(`blog/${post.slug}`, page({
    title: `${post.title} | Dhruv Desai`, description: post.description, url, image, type: 'article', body,
  }));
}

const list = posts.map((p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.description)}</li>`).join('');
write('blog', page({
  title: 'Blog | Dhruv Desai',
  description: 'Notes from a new developer in Auckland: real client work, new stacks, and lessons worth writing down.',
  url: `${SITE_URL}/blog`,
  image: `${SITE_URL}/og-home.png`,
  type: 'website',
  body: `<h1>Blog</h1><ul>${list}</ul>`,
}));

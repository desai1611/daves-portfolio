import { marked } from 'marked';
import { byNewest, parsePost } from '../lib/blog';

// Every Markdown file in /content/blog becomes a post; its file name is the URL slug.
const files = import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default', eager: true });

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const post = parsePost(raw, path.split('/').pop().replace(/\.md$/, ''));
    return { ...post, html: marked.parse(post.body) };
  })
  .sort(byNewest);

export const getPost = (slug) => posts.find((p) => p.slug === slug);

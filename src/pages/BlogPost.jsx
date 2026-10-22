import React, { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPost, posts } from '../data/posts';
import { SITE_URL, formatDate } from '../lib/blog';
import useReveal from '../lib/useReveal';

const BackLink = () => (
  <Link to="/blog" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50 hover:text-gold transition-colors">
    ← All posts
  </Link>
);

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);
  const root = useRef(null);
  useReveal(root, [slug]);

  useEffect(() => {
    document.title = post ? `${post.title} | Dhruv Desai` : 'Post not found | Dhruv Desai';
  }, [post]);

  if (!post) {
    return (
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-serif text-4xl">No such entry in the log.</h1>
        <BackLink />
      </main>
    );
  }

  const url = `${SITE_URL}/blog/${post.slug}`;
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const idx = posts.findIndex((p) => p.slug === slug);
  const older = posts[idx + 1];

  return (
    <main ref={root} key={slug} className="relative z-10 px-6 md:px-10 pt-32 pb-24">
      <article className="max-w-3xl mx-auto">
        <BackLink />
        <header className="mt-10 mb-14">
          <p data-reveal className="eyebrow">{formatDate(post.date)} · {post.readingMinutes} min read</p>
          <h1 data-reveal="0.06" className="font-serif font-light text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.02em] mt-4">
            {post.title}
          </h1>
          <p data-reveal="0.12" className="mt-6 text-lg text-ink/65 leading-relaxed">{post.description}</p>
        </header>

        <div data-reveal="0.16" className="prose-night" dangerouslySetInnerHTML={{ __html: post.html }} />

        <footer className="mt-16 pt-8 border-t border-ink/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-ink/60 text-sm">Thanks for reading. Questions or thoughts? I’d love to hear them.</p>
          <a
            href={shareLinkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full border border-ink/25 text-sm hover:border-gold hover:text-gold transition-colors"
          >
            Share on LinkedIn ↗
          </a>
        </footer>

        {older && (
          <Link to={`/blog/${older.slug}`} className="group block mt-20 pt-10 border-t border-ink/10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">Earlier entry</p>
            <p className="font-serif font-light text-[clamp(1.8rem,4vw,3rem)] leading-tight mt-3 group-hover:text-gold transition-colors">
              {older.title} →
            </p>
          </Link>
        )}
      </article>
    </main>
  );
};

export default BlogPost;

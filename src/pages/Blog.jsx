import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';
import { formatDate } from '../lib/blog';
import useReveal from '../lib/useReveal';

const Blog = () => {
  const root = useRef(null);
  useReveal(root);

  useEffect(() => {
    document.title = 'Blog | Dhruv Desai';
  }, []);

  return (
    <main ref={root} className="relative z-10 px-6 md:px-10 pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <p data-reveal className="eyebrow">Log book</p>
        <h1 data-reveal="0.06" className="font-serif font-light text-[clamp(2.8rem,7vw,5.5rem)] leading-[1] tracking-[-0.02em] mt-4">
          Notes from the <span className="italic text-gold">night shift.</span>
        </h1>
        <p data-reveal="0.12" className="mt-6 text-ink/60 max-w-xl leading-relaxed">
          What I’m learning as a new developer in Auckland: real client work, new stacks, and the mistakes worth writing down.
        </p>

        <ul className="mt-16 border-b border-ink/10">
          {posts.map((post, i) => (
            <li key={post.slug} data-reveal={i * 0.05}>
              <Link to={`/blog/${post.slug}`} className="group block py-9 border-t border-ink/10 hover:border-gold/50 transition-colors">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
                  {formatDate(post.date)} · {post.readingMinutes} min read
                </p>
                <h2 className="font-serif font-light text-[clamp(1.7rem,3.6vw,2.6rem)] leading-tight mt-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h2>
                <p className="mt-3 text-ink/60 leading-relaxed max-w-2xl">{post.description}</p>
                <span className="inline-block mt-4 font-mono text-xs uppercase tracking-[0.18em] text-gold/80">Read ↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Blog;

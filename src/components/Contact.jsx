import React, { useRef, useState } from 'react';
import useReveal from '../lib/useReveal';

const EMAIL = 'dhruvraj.d1611@gmail.com';

const channels = [
  { label: 'Phone', value: '022 531 1827', href: 'tel:0225311827' },
  { label: 'LinkedIn', value: 'dhruvraj-desai', href: 'https://www.linkedin.com/in/dhruvraj-desai-399027248/' },
  { label: 'GitHub', value: 'desai1611', href: 'https://github.com/desai1611' },
];

const Contact = () => {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  useReveal(root);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" ref={root} className="relative px-6 md:px-10 pt-28 md:pt-40 pb-16">
      <div className="max-w-7xl mx-auto">
        <p data-reveal className="eyebrow">07 — Contact</p>
        <h2 data-reveal="0.08" className="font-serif font-light text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.02em] mt-4">
          Let’s work <span className="italic text-gold">together.</span>
        </h2>
        <p data-reveal="0.14" className="mt-6 text-ink/60 max-w-xl">
          Hiring a developer, or need something built for your business? I’m open to full-time roles and freelance projects, in Auckland or remote. Email is the quickest way to reach me.
        </p>

        <div data-reveal="0.2" className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${EMAIL}?subject=Hello%20Dhruv`}
            className="font-serif text-[clamp(1.4rem,3.2vw,2.4rem)] border-b border-gold/60 hover:text-gold transition-colors break-all"
          >
            {EMAIL}
          </a>
          <button
            onClick={copy}
            className="font-mono text-[11px] uppercase tracking-[0.18em] px-4 py-2 rounded-full border border-ink/20 hover:border-gold hover:text-gold transition-colors"
          >
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>

        <ul className="mt-16 grid sm:grid-cols-3 border-t border-ink/10">
          {channels.map((c, i) => (
            <li key={c.label} data-reveal={i * 0.06} className="border-b sm:border-b-0 sm:border-r last:border-r-0 border-ink/10">
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group block py-6 sm:px-6 sm:first:pl-0"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">{c.label}</span>
                <span className="block mt-2 text-lg group-hover:text-gold transition-colors">{c.value} ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;

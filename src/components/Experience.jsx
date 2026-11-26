import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

const roles = [
  {
    title: 'Full-stack Developer',
    company: 'XS Hair & Beauty',
    place: 'Glenfield, Auckland',
    period: '2026 – Present',
    type: 'Industry placement → ongoing',
    link: { to: '/projects/xs-hair-beauty', label: 'Read the case study' },
    points: [
      'Gathered requirements with the salon owner and produced the data model, wireframes and plan before writing code',
      'Built and launched xshairbeauty.nz end to end: React frontend, Express + MongoDB API and a JWT-secured admin dashboard',
      'Connected online booking to the salon’s Fresha account and mirrored all 66 services and prices',
      'Hardened it for production: rate limiting, CORS allow-list, input validation, spam protection and security headers',
      'Set up hosting (Cloudflare + Railway), the custom domain, CI with API and UI test suites, and SEO verified in Google Search Console and Bing',
      'Maintain the live site and now building the salon’s booking and business management system',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'Jest', 'Vitest', 'GitHub Actions', 'Cloudflare'],
  },
];

const Experience = () => {
  const root = useRef(null);
  useReveal(root);

  return (
    <section id="experience" ref={root} className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="02" label="Experience" title="Real clients, real users." />

        {roles.map((r) => (
          <article key={r.company} className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 border-t border-ink/10 pt-10">
            <div data-reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">{r.period}</p>
              <h3 className="font-serif font-light text-[clamp(1.8rem,3.2vw,2.6rem)] leading-tight mt-3">{r.title}</h3>
              <p className="mt-2 text-ink/80">{r.company}</p>
              <p className="text-ink/50 text-sm mt-1">{r.place} · {r.type}</p>
              <Link to={r.link.to} className="inline-block mt-6 font-mono text-xs uppercase tracking-[0.18em] text-gold hover:text-white transition-colors">
                {r.link.label} ↗
              </Link>
            </div>
            <div>
              <ul>
                {r.points.map((p, i) => (
                  <li key={p} data-reveal={i * 0.05} className="flex gap-4 py-4 border-b border-ink/10 text-ink/75 leading-relaxed">
                    <span className="text-gold shrink-0">✦</span><span>{p}</span>
                  </li>
                ))}
              </ul>
              <p data-reveal className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                {r.stack.map((s) => <span key={s}>{s}</span>)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;

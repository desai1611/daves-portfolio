import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

// Mirrors the CV (public/resume.pdf). Newest first.
const roles = [
  {
    title: 'Software Engineer (R&D Contributor)',
    company: 'MVP Studio',
    place: 'Auckland',
    period: 'Aug 2026 – Present',
    type: 'Technology incubator for startups across AU, NZ and Singapore',
    link: { href: 'https://noodlify.com', label: 'noodlify.com' },
    points: [
      'Building Noodlify, a financial intelligence platform for global investors',
      'Working across a Next.js + TypeScript frontend and a C# / .NET 9 backend with SQL Server and MongoDB, run in Docker',
      'Trace how data already flows through the codebase before changing it',
      'Keep data access behind repository functions, so mock data can be swapped for the real databases without touching the rest of the app',
    ],
    stack: ['Next.js', 'TypeScript', 'C#', '.NET 9', 'SQL Server', 'MongoDB', 'Docker'],
  },
  {
    title: 'Full-Stack Developer',
    company: 'XS Hair & Beauty',
    place: 'Glenfield, Auckland',
    period: 'Jun 2026 – Aug 2026',
    type: 'Industry placement · on call for support since',
    link: { to: '/projects/xs-hair-beauty', label: 'Read the case study' },
    points: [
      'Turned a rejected six-page brochure proposal into a full business website, after mapping with the salon manager how the business actually runs: 16 functional requirements, use cases, database schemas and wireframes',
      'Built and launched xshairbeauty.nz end to end on a custom domain: React, Vite and Tailwind frontend with an Express and MongoDB REST API',
      'Integrated the salon’s Fresha booking system, mirroring all 66 services with prices and durations, alongside real Fresha and Google reviews',
      'Built a JWT-secured admin dashboard where the salon manages services, products, offers, reviews and media, and tracks customer enquiries',
      'Secured the API with Helmet, a CORS allow-list, rate limiting, input validation and a honeypot field to block spam',
      'Set up automated tests (Jest, Supertest, Vitest) and a GitHub Actions CI pipeline deploying to Cloudflare and Railway',
    ],
    stack: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Jest', 'Vitest', 'GitHub Actions'],
  },
];

// Earlier and non-developer roles, shown compactly
const otherRoles = [
  {
    title: 'eCom Customer Experience',
    company: 'Woolworths Group',
    place: 'Ponsonby, Auckland',
    period: 'Nov 2023 – Present',
    summary: 'Picking and packing online customer orders, and serving customers as a cashier and age-restricted goods seller.',
  },
];

const RoleLink = ({ link }) => {
  const cls = 'inline-block mt-6 font-mono text-xs uppercase tracking-[0.18em] text-gold hover:text-white transition-colors';
  return link.to
    ? <Link to={link.to} className={cls}>{link.label} ↗</Link>
    : <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>{link.label} ↗</a>;
};

const Experience = () => {
  const root = useRef(null);
  useReveal(root);

  return (
    <section id="experience" ref={root} className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="02" label="Experience" title="Real products, real users." />

        <div className="space-y-20">
          {roles.map((r) => (
            <article key={r.company} className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 border-t border-ink/10 pt-10">
              <div data-reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">{r.period}</p>
                <h3 className="font-serif font-light text-[clamp(1.7rem,3vw,2.4rem)] leading-tight mt-3">{r.title}</h3>
                <p className="mt-2 text-ink/80">{r.company} · {r.place}</p>
                <p className="text-ink/50 text-sm mt-1">{r.type}</p>
                <RoleLink link={r.link} />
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

        <div className="mt-20 border-t border-ink/10 pt-8">
          <p data-reveal className="eyebrow mb-6">Also</p>
          {otherRoles.map((r) => (
            <div key={r.company} data-reveal className="grid lg:grid-cols-[1fr_2fr] gap-2 lg:gap-16">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink/50">{r.period}</p>
                <p className="mt-2 text-ink/85">{r.title} · {r.company}</p>
                <p className="text-ink/50 text-sm">{r.place}</p>
              </div>
              <p className="text-ink/60 leading-relaxed">{r.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

import React, { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

// Each group is drawn as a constellation: six key skills as stars (x, y in a 300×220 box),
// joined by `lines` (pairs of star indexes). The full list sits underneath.
const constellations = [
  {
    name: 'Frontend',
    latin: 'Interfacia',
    stars: [
      ['React', 40, 60], ['TypeScript', 105, 30], ['Tailwind CSS', 170, 72],
      ['Next.js', 150, 150], ['Vite', 230, 120], ['Responsive UI', 70, 175],
    ],
    lines: [[0, 1], [1, 2], [2, 4], [2, 3], [3, 5], [5, 0]],
    all: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'React Native', 'Vite',
      'React Router', 'Responsive, mobile-first UI', 'Local SEO'],
  },
  {
    name: 'Backend',
    latin: 'Servitor',
    stars: [
      ['Node.js', 55, 45], ['Express', 135, 80], ['REST APIs', 215, 40],
      ['ASP.NET Core', 190, 150], ['C#', 110, 175], ['EF Core', 30, 130],
    ],
    lines: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 0]],
    all: ['Node.js', 'Express', 'REST APIs', 'C#', 'ASP.NET Core', '.NET 9', 'Entity Framework Core', 'JWT authentication', 'Role-based access control',
      'API security (Helmet, CORS, rate limiting, validation)', 'PDFKit', 'Nodemailer'],
  },
  {
    name: 'Data, testing & DevOps',
    latin: 'Deployus',
    stars: [
      ['MongoDB', 60, 150], ['SQL Server', 40, 70], ['xUnit', 125, 110],
      ['GitHub Actions', 170, 40], ['Docker', 235, 95], ['Cloudflare', 205, 175],
    ],
    lines: [[1, 0], [0, 2], [2, 3], [3, 4], [4, 5], [5, 2]],
    all: ['MongoDB (Atlas)', 'SQL Server', 'Mongoose', 'Jest', 'Supertest', 'Vitest', 'Testing Library', 'xUnit', 'Postman',
      'Git & GitHub', 'GitHub Actions CI/CD', 'Docker (basic)', 'Cloudflare', 'Railway', 'Vercel', 'Google Search Console',
      'AI-assisted development (Claude, Cursor)'],
  },
];

const Constellation = ({ c }) => (
  <svg viewBox="0 0 300 220" className="w-full h-auto overflow-visible" role="img" aria-label={`${c.name} skills constellation`}>
    {c.lines.map(([a, b], i) => {
      const [, x1, y1] = c.stars[a];
      const [, x2, y2] = c.stars[b];
      return (
        <line key={i} data-line x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(255,217,138,0.45)" strokeWidth="0.8" pathLength="1" strokeDasharray="1" />
      );
    })}
    {c.stars.map(([label, x, y], i) => (
      <g key={label} data-star>
        <circle cx={x} cy={y} r="7" fill="rgba(255,217,138,0.12)" />
        <circle cx={x} cy={y} r={i === 0 ? 3 : 2.2} fill="#ffd98a" />
        <text x={x} y={y + 17} textAnchor="middle" fill="rgba(233,238,245,0.85)"
          style={{ font: '500 8.5px Inter, sans-serif', letterSpacing: '0.04em' }}>
          {label}
        </text>
      </g>
    ))}
  </svg>
);

const Skills = () => {
  const root = useRef(null);
  useReveal(root);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-constellation]').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 60%', scrub: 1 } });
        tl.fromTo(el.querySelectorAll('[data-star]'), { opacity: 0, scale: 0.4, transformOrigin: 'center' },
          { opacity: 1, scale: 1, stagger: 0.08, ease: 'back.out(2)' })
          .fromTo(el.querySelectorAll('[data-line]'), { strokeDashoffset: 1 },
            { strokeDashoffset: 0, stagger: 0.1, ease: 'none' }, 0.2);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={root} className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="05" label="Skills" title="What I work with.">
          The tools I use in production, grouped the way I actually use them.
        </SectionHeader>

        <div className="grid md:grid-cols-3 gap-14 md:gap-10">
          {constellations.map((c) => (
            <div key={c.name} data-constellation>
              <Constellation c={c} />
              <div className="mt-6 flex items-baseline justify-between border-t border-ink/10 pt-4">
                <h3 className="font-serif text-2xl">{c.name}</h3>
                <span className="font-serif italic text-sm text-ink/40">{c.latin}</span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-ink/55">
                {c.all.map((s, i) => (
                  <li key={s}>{s}{i < c.all.length - 1 && <span className="text-gold/50 ml-3">·</span>}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

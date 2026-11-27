import React, { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

const education = [
  {
    institution: 'Whitecliffe College',
    degree: 'Bachelor of Applied Information Technology (Software Development)',
    period: 'Oct 2023 – Sep 2026',
    description:
      'Object-oriented programming, modern web frameworks, systems analysis, backend APIs, data structures and agile delivery, finishing with an industry placement building software for a real client.',
    status: 'Graduated',
  },
  {
    institution: 'Course',
    degree: 'C# & ASP.NET Core',
    period: '2026',
    description:
      'Built a task management API with ASP.NET Core and EF Core: JWT login, user roles and unit tests with xUnit.',
    status: 'Completed',
  },
];

const Education = () => {
  const root = useRef(null);
  useReveal(root);

  // The meridian line draws down as you scroll
  useLayoutEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-meridian]', { scaleY: 0 }, {
        scaleY: 1, transformOrigin: 'top', ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 70%', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={root} className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="06" label="Education" title="Education & training." />
        <div className="relative pl-10 md:pl-16">
          <span data-meridian className="absolute left-2 md:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent" />
          {education.map((e) => (
            <article key={e.degree} className="relative pb-14 last:pb-2">
              <span className="absolute -left-[2.35rem] md:-left-[3.35rem] top-2 w-3 h-3 rounded-full bg-gold shadow-[0_0_18px_4px_rgba(255,217,138,0.5)]" />
              <p data-reveal className="font-mono text-xs uppercase tracking-[0.18em] text-gold">{e.period} · {e.status}</p>
              <h3 data-reveal="0.06" className="font-serif font-light text-[clamp(1.8rem,3.4vw,2.8rem)] leading-tight mt-3">{e.degree}</h3>
              <p data-reveal="0.1" className="mt-2 text-ink/70">{e.institution === 'Course' ? 'Professional course' : `${e.institution}, Auckland`}</p>
              <p data-reveal="0.14" className="mt-5 text-ink/55 max-w-2xl leading-relaxed">{e.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

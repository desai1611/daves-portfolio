import React, { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

const statement =
  'I turn a messy business problem into software people actually use: planned properly, built end to end, and looked after once it’s live.';

const facts = [
  ['Based in', 'Auckland, New Zealand'],
  ['Now', 'Software Engineer, MVP Studio'],
  ['Open to', 'Full-time roles · freelance'],
  ['Stack', 'React · Next.js · Node.js · .NET'],
  ['Degree', 'BAppIT (Software Development), Whitecliffe, 2026'],
];

const About = () => {
  const root = useRef(null);
  useReveal(root);

  // Statement lights up word by word as you scroll through it
  useLayoutEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-word]', { opacity: 0.15 }, {
        opacity: 1, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: '[data-statement]', start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="01" label="About" title="Hi, I’m Dhruv." />

        <p data-statement className="font-serif font-light text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.2] max-w-5xl">
          {statement.split(' ').map((w, i) => (
            <span key={i} data-word className="inline-block mr-[0.25em]">{w}</span>
          ))}
        </p>

        <div className="mt-20 grid md:grid-cols-2 gap-14">
          <div className="space-y-5 text-ink/70 leading-relaxed">
            <p data-reveal>
              I’m a software engineer in Auckland who loves understanding how people really work, then building software
              around it. I graduated in 2026 with a Bachelor of Applied Information Technology (Software Development) from
              Whitecliffe.
            </p>
            <p data-reveal>
              Right now I’m an R&amp;D contributor at MVP Studio, building Noodlify, a financial intelligence platform for global
              investors, where my background in finance and trading is genuinely useful. Before that I turned a salon’s brochure
              brief into xshairbeauty.nz, a full business website I planned, built and launched end to end.
            </p>
            <p data-reveal>
              I work across React, Next.js and TypeScript on the front end, and Node.js, Express, C# and ASP.NET Core on the back
              end, with MongoDB and SQL Server. I care about planning before coding, small testable functions, and reading how an
              app already works before changing it.
            </p>
          </div>

          <dl className="self-start">
            {facts.map(([k, v], i) => (
              <div key={k} data-reveal={i * 0.06} className="py-5 border-t border-ink/10 flex justify-between gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45 pt-1">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default About;

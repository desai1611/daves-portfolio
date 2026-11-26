import React, { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

const statement =
  'I turn a messy business problem into software people actually use: planned properly, built end to end, and looked after once it’s live.';

const facts = [
  ['Based in', 'Auckland, New Zealand'],
  ['Available', 'Full-time roles · freelance'],
  ['Stack', 'React · Node.js · .NET · TypeScript'],
  ['Degree', 'Bachelor of Applied IT (Software Dev), Whitecliffe, 2026'],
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
              I’m a full-stack developer in Auckland and a 2026 graduate of Whitecliffe’s Bachelor of Applied IT (Software
              Development). I build web apps where a clear, fast interface sits on top of reliable, well-tested server logic.
            </p>
            <p data-reveal>
              My strongest work is real client work. I planned, built and launched the website for XS Hair &amp; Beauty, and I
              still run it: hosting, domain, updates and fixes. I’m now building their booking and business management system.
            </p>
            <p data-reveal>
              Day to day I work in React, Node.js, Express and MongoDB, and I’ve added C#, ASP.NET Core, EF Core and xUnit to
              that. I care about planning before coding, small testable functions, and reading how an app already works before
              changing it.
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

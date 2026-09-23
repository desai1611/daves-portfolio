import React, { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

const statement =
  'I build clean frontends and solid backends, then put them in front of real people. One pixel and one endpoint at a time.';

const facts = [
  ['Based in', 'Auckland, NZ · 36.8° S'],
  ['Studying', 'Bachelor of IT (Software Dev), Whitecliffe'],
  ['Graduating', 'September 2026'],
  ['Focus', 'React · Node.js · Express · MongoDB'],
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
        <SectionHeader number="01" label="Bearings" title="Hi, I’m Dhruv." />

        <p data-statement className="font-serif font-light text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.2] max-w-5xl">
          {statement.split(' ').map((w, i) => (
            <span key={i} data-word className="inline-block mr-[0.25em]">{w}</span>
          ))}
        </p>

        <div className="mt-20 grid md:grid-cols-2 gap-14">
          <div className="space-y-5 text-ink/70 leading-relaxed">
            <p data-reveal className="inline-flex items-center gap-3 text-sm text-gold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
              </span>
              Currently open to work in Auckland
            </p>
            <p data-reveal>
              I’m completing my Bachelor of IT (Software Development) in Auckland. I like building web apps where a clear,
              fast interface sits on top of reliable, well-structured server logic.
            </p>
            <p data-reveal>
              Most of my work is in JavaScript: React, Node.js, Express and MongoDB. I care about clean component code,
              sensible architecture, and deploying things that solve real problems, like the salon site I built and still look after.
            </p>
            <p data-reveal>
              Outside of client work I research markets with code, and I report what I find honestly, even when the answer is
              “it’s a coin flip”.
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

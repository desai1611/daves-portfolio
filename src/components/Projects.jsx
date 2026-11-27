import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { gsap, reducedMotion } from '../lib/motion';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

const ProjectRow = ({ project, index, onHover }) => (
  <li data-reveal={index * 0.05}>
    <Link
      to={`/projects/${project.slug}`}
      onMouseEnter={() => onHover(project)}
      onMouseLeave={() => onHover(null)}
      className="group grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[4rem_1.3fr_1fr_auto] items-baseline gap-4 py-7 md:py-9 border-t border-ink/10 hover:border-gold/50 transition-colors"
    >
      <span className="font-mono text-xs text-gold/80">{String(index + 1).padStart(2, '0')}</span>
      <span>
        <span className="block font-serif font-light text-[clamp(1.6rem,3.6vw,3rem)] leading-tight group-hover:text-gold group-hover:translate-x-2 transition-all duration-500">
          {project.name}
        </span>
        {project.kind && <span className="block mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gold/70">{project.kind}</span>}
        <span className="block md:hidden mt-2 text-sm text-ink/50">{project.tags.slice(0, 3).join(' · ')}</span>
      </span>
      <span className="hidden md:block text-sm text-ink/50 leading-relaxed pr-6">{project.tags.join(' · ')}</span>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink/40 group-hover:text-gold transition-colors">
        View ↗
      </span>
    </Link>
  </li>
);

const Projects = () => {
  const root = useRef(null);
  const preview = useRef(null);
  const [active, setActive] = useState(null);
  useReveal(root);

  const main = projects.filter((p) => p.category === 'main');
  const side = projects.filter((p) => p.category === 'side');

  // Floating screenshot that trails the cursor (desktop only)
  useLayoutEffect(() => {
    if (reducedMotion || !window.matchMedia('(hover: hover)').matches) return;
    const el = preview.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    const move = (e) => {
      xTo(Math.min(e.clientX + 24, window.innerWidth - 360));
      yTo(Math.min(Math.max(e.clientY - 120, 80), window.innerHeight - 260));
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  useLayoutEffect(() => {
    if (!preview.current) return;
    gsap.to(preview.current, { opacity: active ? 1 : 0, scale: active ? 1 : 0.9, duration: 0.35, ease: 'power2.out' });
  }, [active]);

  return (
    <section id="projects" ref={root} className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="03" label="Selected work" title="Things I’ve shipped.">
          Each one opens as a short case study: the problem, what I built, and what changed.
        </SectionHeader>
        <ul className="border-b border-ink/10">
          {main.map((p, i) => <ProjectRow key={p.slug} project={p} index={i} onHover={setActive} />)}
        </ul>

        {/* All self-directed research folds into one entry */}
        <div data-reveal className="mt-16 grid md:grid-cols-[4rem_1fr] gap-4 md:gap-4 rounded-xl border border-ink/10 bg-night-900/60 p-6 md:p-8">
          <span className="font-mono text-xs text-gold/80">{String(main.length + 1).padStart(2, '0')}</span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold/70">Data &amp; research · Self-directed</p>
            <h3 className="font-serif font-light text-[clamp(1.5rem,3vw,2.4rem)] leading-tight mt-2">
              Testing trading ideas with data, honestly
            </h3>
            <p className="mt-3 text-ink/60 max-w-2xl leading-relaxed">
              Pine Script indicators and a JavaScript backtesting toolkit that check common gold-market strategies against
              thousands of real candles, and report the results even when the answer is “it’s a coin flip”. The same finance
              and markets knowledge now feeds into my work on Noodlify at MVP Studio.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {side.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/projects/${p.slug}`}
                    onMouseEnter={() => setActive(p)}
                    onMouseLeave={() => setActive(null)}
                    className="text-sm text-ink/80 underline underline-offset-4 decoration-ink/25 hover:text-gold hover:decoration-gold transition-colors"
                  >
                    {p.name} ↗
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        ref={preview}
        className="hidden md:block fixed left-0 top-0 z-40 w-[340px] pointer-events-none opacity-0 rounded-lg overflow-hidden border border-ink/10 shadow-2xl shadow-black/60"
      >
        {active?.images?.[0] && <img src={active.images[0].src} alt="" className="w-full h-auto block" />}
      </div>
    </section>
  );
};

export default Projects;

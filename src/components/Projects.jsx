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
        <SectionHeader number="03" label="Orbits" title="Things I’ve shipped.">
          Real products with real users. Open any of them for the full story and screenshots.
        </SectionHeader>
        <ul className="border-b border-ink/10">
          {main.map((p, i) => <ProjectRow key={p.slug} project={p} index={i} onHover={setActive} />)}
        </ul>

        <div className="mt-28">
          <p data-reveal className="eyebrow">Side research</p>
          <h3 data-reveal="0.08" className="font-serif font-light text-[clamp(1.8rem,3.6vw,3rem)] leading-tight mt-3 max-w-3xl">
            Navigating by data: testing whether the gold market can be predicted.
          </h3>
          <p data-reveal="0.12" className="mt-4 text-ink/60 max-w-xl">
            Self-directed research in Pine Script and JavaScript. The honest answer is mostly “no”, and that’s the point.
          </p>
          <ul className="mt-12 border-b border-ink/10">
            {side.map((p, i) => <ProjectRow key={p.slug} project={p} index={main.length + i} onHover={setActive} />)}
          </ul>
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

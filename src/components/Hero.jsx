import React, { useLayoutEffect, useRef } from 'react';
import { gsap, reducedMotion, scrollToTarget } from '../lib/motion';

const Hero = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo('[data-h="deva"]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2 }, 0.3)
        .fromTo('[data-h="line"]', { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.45)
        .fromTo('[data-h="fade"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 1.0);
      // Parallax out as you scroll past
      gsap.to('[data-h="copy"]', {
        yPercent: -18, opacity: 0.2, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={root} className="relative min-h-[100svh] flex items-end px-6 md:px-10 pt-28 pb-24 md:pb-28">
      <div data-h="copy" className="max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <p data-h="deva" className="font-deva text-2xl text-gold">ध्रुव</p>
          <h1 className="font-serif font-light text-[clamp(3rem,8.5vw,8rem)] leading-[0.95] tracking-[-0.02em] mt-2">
            <span className="block overflow-hidden pb-1"><span data-h="line" className="block">The star that</span></span>
            <span className="block overflow-hidden pb-2"><span data-h="line" className="block italic text-gold">doesn’t move.</span></span>
          </h1>
          <p data-h="fade" className="mt-6 text-ink/70 text-base md:text-lg leading-relaxed max-w-xl">
            In Sanskrit, <span className="text-ink">Dhruv</span> is the pole star: the one fixed point the whole sky turns
            around. You can’t see it from Auckland, where I live. <span className="text-ink">So I built one.</span>
          </p>
          <p data-h="fade" className="mt-3 text-ink/70 text-base md:text-lg leading-relaxed max-w-xl">
            I’m Dhruvraj Desai, a full-stack developer. Everything here orbits around one thing: shipping software that works.
          </p>
          <div data-h="fade" className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); scrollToTarget('#projects'); }}
              className="px-6 py-3 rounded-full bg-gold text-night text-sm font-medium hover:bg-white transition-colors"
            >
              See my work
            </a>
            <a
              href="/resume.pdf"
              download="Dhruvraj_Desai_CV.pdf"
              className="px-6 py-3 rounded-full border border-ink/25 text-sm hover:border-gold hover:text-gold transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

      <div data-h="fade" className="hidden md:block absolute right-10 bottom-28 text-right">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/50">Long exposure</p>
        <p id="exposure" className="font-serif font-light text-4xl mt-1">0s</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/50 mt-1">scroll to speed up time</p>
      </div>
    </section>
  );
};

export default Hero;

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
        <div className="max-w-3xl">
          <p data-h="deva" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-deva text-2xl text-gold">ध्रुव</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">Dhruv Desai · Software engineer · Auckland</span>
          </p>
          <h1 className="font-serif font-light text-[clamp(2.8rem,7.5vw,7rem)] leading-[0.98] tracking-[-0.02em] mt-4">
            <span className="block overflow-hidden pb-1"><span data-h="line" className="block">I build web apps</span></span>
            <span className="block overflow-hidden pb-2"><span data-h="line" className="block italic text-gold">businesses rely on.</span></span>
          </h1>
          <p data-h="fade" className="mt-6 text-ink/75 text-base md:text-lg leading-relaxed max-w-2xl">
            Full-stack software engineer working across <span className="text-ink">React, Next.js, Node.js and .NET</span>.
            I’m building <span className="text-ink">Noodlify</span>, a financial intelligence platform, at MVP Studio, and I
            designed, built and launched <span className="text-ink">xshairbeauty.nz</span> from the database to the domain.
          </p>
          <p data-h="fade" className="mt-3 text-ink/50 text-sm md:text-base leading-relaxed max-w-2xl">
            Dhruv is Sanskrit for the pole star: the one fixed point you can navigate by. Dependable is the plan.
          </p>
          <p data-h="fade" className="mt-7 inline-flex items-center gap-3 text-sm text-gold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            Open to full-time roles and freelance projects
          </p>
          <div data-h="fade" className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }}
              className="px-6 py-3 rounded-full bg-gold text-night text-sm font-medium hover:bg-white transition-colors"
            >
              Hire me
            </a>
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); scrollToTarget('#projects'); }}
              className="px-6 py-3 rounded-full border border-ink/25 text-sm hover:border-gold hover:text-gold transition-colors"
            >
              See my work
            </a>
            <a
              href="/resume.pdf"
              download="Dhruvraj_Desai_CV.pdf"
              className="px-3 py-3 text-sm text-ink/70 underline underline-offset-4 decoration-ink/30 hover:text-gold hover:decoration-gold transition-colors"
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

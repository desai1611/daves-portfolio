import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { projects as allProjects } from '../data/projects';

// Hero orbits: main work plus one research entry, not every research page
const projects = allProjects.filter((p) => p.category === 'main' || p.slug === 'gold-market-research');
import { reducedMotion, skyState } from '../lib/motion';

// Long-exposure night sky: every star traces an arc around one fixed point, the pole star (Dhruv).
// The canvas is never fully cleared; a faint dark wash each frame leaves the trails behind.

const BASE_SPEED = 0.0009; // radians per frame at 60fps
const STAR_COUNT = 900;
const COLORS = ['255,255,255', '255,255,255', '255,255,255', '170,200,255', '255,217,138'];

// Where the pole sits on screen (fraction of width / height)
const polePosition = (w) => (w < 768 ? [0.72, 0.2] : [0.68, 0.3]);

const formatExposure = (s) =>
  s < 60 ? `${Math.round(s)}s` : s < 3600 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1)} h`;

const Sky = () => {
  const canvasRef = useRef(null);
  const labelsRef = useRef([]);
  const scrimRef = useRef(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === '/';
  const onHomeRef = useRef(onHome);
  useEffect(() => { onHomeRef.current = onHome; }, [onHome]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, cx = 0, cy = 0, raf = 0;
    let angle = 0, speed = BASE_SPEED, exposure = 0, last = performance.now();

    const stars = Array.from({ length: STAR_COUNT }, () => ({
      f: Math.sqrt(Math.random()) * 1.2,          // radius as a fraction of the screen diagonal
      a: Math.random() * Math.PI * 2,
      w: Math.random() * 1.2 + 0.2,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      o: Math.random() * 0.55 + 0.25,
    }));
    // Projects orbit closer in, evenly spread
    const orbiters = projects.map((p, i) => ({ f: 0.3 + i * 0.14, a: i * 1.3 + 0.6, slug: p.slug }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const [px, py] = polePosition(W);
      cx = W * px; cy = H * py;
      ctx.fillStyle = '#03060c';
      ctx.fillRect(0, 0, W, H);
    };

    const drawPole = () => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 28);
      g.addColorStop(0, 'rgba(255,244,214,1)');
      g.addColorStop(0.22, 'rgba(255,217,138,0.65)');
      g.addColorStop(1, 'rgba(255,217,138,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fill();
    };

    const frame = (now) => {
      const k = Math.min(4, (now - last) / 16.7);
      last = now;
      const target = BASE_SPEED + skyState.boost * 0.02;
      skyState.boost *= Math.pow(0.95, k);
      speed += (target - speed) * 0.08 * k;
      const prev = angle;
      angle += speed * k;
      exposure += speed * k * 3000;

      ctx.fillStyle = `rgba(3,6,12,${0.01 + Math.max(0, 0.03 - speed * 1.5)})`;
      ctx.fillRect(0, 0, W, H);
      ctx.lineCap = 'round';

      const R = Math.hypot(W, H) * 0.85;
      for (const s of stars) {
        const r = s.f * R, a1 = s.a + angle;
        ctx.strokeStyle = `rgba(${s.c},${s.o * 0.8})`;
        ctx.lineWidth = s.w;
        ctx.beginPath(); ctx.arc(cx, cy, r, s.a + prev, a1 + 0.001); ctx.stroke();
      }

      const P = Math.min(W, H) * 0.62;
      const showLabels = onHomeRef.current && W >= 768 && window.scrollY < H * 0.5;
      orbiters.forEach((o, i) => {
        const r = o.f * P, a1 = o.a + angle;
        const x = cx + Math.cos(a1) * r, y = cy + Math.sin(a1) * r;
        ctx.strokeStyle = 'rgba(255,217,138,0.9)'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(cx, cy, r, o.a + prev, a1 + 0.001); ctx.stroke();
        ctx.fillStyle = 'rgba(255,217,138,1)';
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        const el = labelsRef.current[i];
        if (el) {
          // Put the label on whichever side of its star has room
          const w = el.offsetWidth;
          const flip = x + 10 + w > W - 12;
          const lx = flip ? x - 10 - w : x + 10;
          const visible = showLabels && lx > 8 && y > 60 && y < H - 60;
          el.style.transform = `translate(${lx}px, ${y}px) translateY(-50%)`;
          el.style.opacity = visible ? '1' : '0';
          el.style.pointerEvents = visible ? 'auto' : 'none';
        }
      });

      drawPole();
      const pole = document.getElementById('pole-label');
      if (pole) pole.style.transform = `translate(${cx + 18}px, ${cy}px) translateY(-50%)`;
      // Past the hero, dim the sky so text stays readable (detail pages stay dimmed)
      const dim = onHomeRef.current ? Math.min(1, Math.max(0, (window.scrollY - H * 0.3) / (H * 0.6))) : 1;
      if (scrimRef.current) scrimRef.current.style.opacity = String(dim * 0.62);
      if (pole) pole.style.opacity = String(1 - dim);
      const exp = document.getElementById('exposure');
      if (exp) exp.textContent = formatExposure(exposure);

      raf = requestAnimationFrame(frame);
    };

    const drawStatic = () => {
      // Reduced motion: one still frame of short trails
      resize();
      const R = Math.hypot(W, H) * 0.85;
      for (const s of stars) {
        ctx.strokeStyle = `rgba(${s.c},${s.o})`; ctx.lineWidth = s.w;
        ctx.beginPath(); ctx.arc(cx, cy, s.f * R, s.a, s.a + 0.35); ctx.stroke();
      }
      drawPole();
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };

    if (reducedMotion) {
      drawStatic();
      window.addEventListener('resize', drawStatic);
      return () => window.removeEventListener('resize', drawStatic);
    }
    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0" aria-hidden={!onHome}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div ref={scrimRef} className="absolute inset-0 bg-night pointer-events-none" style={{ opacity: onHome ? 0 : 0.62 }} />
      {/* Horizon glow */}
      <div className="absolute inset-x-0 bottom-0 h-[35vh] bg-gradient-to-t from-[#081424]/70 to-transparent pointer-events-none" />
      {onHome && (
        <>
          <span
            id="pole-label"
            className="absolute left-0 top-0 font-serif italic text-sm text-gold whitespace-nowrap pointer-events-none"
          >
            Dhruv
          </span>
          {projects.map((p, i) => (
            <button
              key={p.slug}
              ref={(el) => (labelsRef.current[i] = el)}
              onClick={() => navigate(`/projects/${p.slug}`)}
              className="absolute left-0 top-0 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80 hover:text-gold whitespace-nowrap transition-[color,opacity] duration-300"
              style={{ opacity: 0 }}
            >
              {p.name}
            </button>
          ))}
        </>
      )}
    </div>
  );
};

export default Sky;

import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { scrollToTarget } from '../lib/motion';

const links = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Work', id: 'projects' },
  { name: 'Services', id: 'services' },
  { name: 'Skills', id: 'skills' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (pathname !== '/') navigate(`/#${id}`);
    else scrollToTarget(`#${id}`);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'bg-night/70 backdrop-blur-md border-b border-ink/5' : ''
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={(e) => { if (pathname === '/') { e.preventDefault(); scrollToTarget('#hero'); } }}
          className="font-serif text-lg tracking-tight"
        >
          Dhruv <span className="text-gold">✦</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`/#${l.id}`}
                onClick={(e) => go(e, l.id)}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60 hover:text-gold transition-colors"
              >
                {l.name}
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/blog"
              className={`font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                pathname.startsWith('/blog') ? 'text-gold' : 'text-ink/60'
              }`}
            >
              Blog
            </Link>
          </li>
          <li>
            <a
              href="/#contact"
              onClick={(e) => go(e, 'contact')}
              className="px-4 py-2 rounded-full bg-gold text-night text-xs font-medium hover:bg-white transition-colors"
            >
              Hire me
            </a>
          </li>
        </ul>

        <button
          className="lg:hidden font-mono text-[11px] uppercase tracking-[0.2em] text-ink/80"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <ul className="lg:hidden px-6 pb-8 pt-2 space-y-5">
          {links.map((l, i) => (
            <li key={l.id}>
              <a href={`/#${l.id}`} onClick={(e) => go(e, l.id)} className="flex items-baseline gap-4">
                <span className="font-mono text-[10px] text-gold">0{i + 1}</span>
                <span className="font-serif text-3xl">{l.name}</span>
              </a>
            </li>
          ))}
          <li>
            <Link to="/blog" onClick={() => setOpen(false)} className="flex items-baseline gap-4">
              <span className="font-mono text-[10px] text-gold">0{links.length + 1}</span>
              <span className="font-serif text-3xl">Blog</span>
            </Link>
          </li>
          <li>
            <a href="/#contact" onClick={(e) => go(e, 'contact')} className="inline-block mt-2 px-6 py-3 rounded-full bg-gold text-night text-sm font-medium">
              Hire me
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;

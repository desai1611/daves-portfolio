import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './pages/ProjectDetail';

const SITE_TITLE = document.title;

const Home = () => (
  <>
    <Navbar />
    <main className="relative">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </main>
  </>
);

function App() {
  // Loader only on first visit to the home page, not on project detail pages
  const { pathname, hash } = useLocation();
  const [isLoading, setIsLoading] = useState(pathname === '/');

  // Intersection Observer scroll reveal effect
  useEffect(() => {
    if (isLoading) {
      // Prevent scrolling while loading screen is active
      document.body.style.overflow = 'hidden';
      return;
    }
    
    // Enable scrolling once loading is complete
    document.body.style.overflow = 'unset';

    const revealOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.12, // reveal when 12% of the element is visible
    };

    const handleReveal = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          // Stop observing once revealed for a smoother, one-time animation
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(handleReveal, revealOptions);
    const targets = document.querySelectorAll('.reveal');
    
    // Adding slight delay to let elements register
    const timer = setTimeout(() => {
      targets.forEach((target) => observer.observe(target));
      // Coming back from a detail page via /#projects: jump to that section
      if (pathname === '/') {
        document.title = SITE_TITLE;
        const el = hash && document.getElementById(hash.slice(1));
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80 });
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      targets.forEach((target) => observer.unobserve(target));
      observer.disconnect();
    };
  }, [isLoading, pathname, hash]);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen text-white selection:bg-brand-green selection:text-white overflow-x-hidden">
          
          {/* Custom Cursor */}
          <CustomCursor />
          
          {/* Particle Background Canvas */}
          <ParticleBackground />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
          
          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;

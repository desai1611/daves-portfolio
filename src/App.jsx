import React, { useState, useEffect } from 'react';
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

function App() {
  const [isLoading, setIsLoading] = useState(true);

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
    }, 100);

    return () => {
      clearTimeout(timer);
      targets.forEach((target) => observer.unobserve(target));
      observer.disconnect();
    };
  }, [isLoading]);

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
          
          {/* Main Navigation */}
          <Navbar />
          
          {/* Content Layout */}
          <main className="relative">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Contact />
          </main>
          
          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;

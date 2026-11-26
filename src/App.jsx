import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sky from './components/Sky';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Services from './components/Services';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './pages/ProjectDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import { ScrollTrigger, resetScroll, scrollToTarget, startSmoothScroll } from './lib/motion';

const SITE_TITLE = document.title;

const Home = () => (
  <main className="relative z-10">
    <Hero />
    <About />
    <Experience />
    <Projects />
    <Services />
    <Skills />
    <Education />
    <Contact />
  </main>
);

function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    startSmoothScroll();
  }, []);

  // On every route change: start at the top (or at the #section asked for) and re-measure scroll triggers
  useEffect(() => {
    if (pathname === '/') document.title = SITE_TITLE;
    resetScroll();
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      if (pathname === '/' && hash) scrollToTarget(hash, { immediate: true });
    }, 60);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen text-ink">
      <Sky />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

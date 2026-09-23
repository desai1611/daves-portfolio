import React, { useRef } from 'react';

const ProjectCard = ({ name, tags, description, index, liveUrl, repoUrl, labelPrefix = 'PROJECT' }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse x relative to card
    const y = e.clientY - rect.top;  // mouse y relative to card
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate tilt angles (max 10 degrees)
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    
    // Reset transforms smoothly
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-brand-near-black border border-brand-green/20 rounded-2xl p-8 transition-transform duration-300 ease-out shadow-2xl relative overflow-hidden flex flex-col justify-between group min-h-96 select-none"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Background radial gradient reveal */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(0,102,94,0.1)_0%,transparent_50%)] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-start" style={{ transform: 'translateZ(30px)' }}>
        <span className="font-space font-mono text-[10px] text-brand-green/50 tracking-widest">
          {labelPrefix}_0{index + 1}
        </span>
      </div>

      {/* Main Info */}
      <div className="my-6" style={{ transform: 'translateZ(40px)' }}>
        <h3 className="font-space font-bold text-xl text-white mb-3 tracking-wide">
          {name}
        </h3>
        <p className="text-brand-gray/60 text-xs md:text-sm leading-relaxed font-light">
          {description}
        </p>
      </div>

      {/* Tech stack */}
      <div style={{ transform: 'translateZ(30px)' }}>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono text-brand-green bg-brand-green/5 px-2.5 py-1 rounded-md border border-brand-green/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {(liveUrl || repoUrl) && (
          <div className="flex gap-3 mt-5">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-space font-bold text-brand-near-black bg-brand-green px-4 py-2 rounded-md hover:opacity-80 transition-opacity"
              >
                Live Site ↗
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-space font-bold text-brand-green border border-brand-green/40 px-4 py-2 rounded-md hover:bg-brand-green/10 transition-colors"
              >
                Code ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      name: 'XS Hair & Beauty',
      description: 'A real, in-use full stack salon website with 6 pages and an admin dashboard, built with JWT-secured authentication for managing bookings and content.',
      tags: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB'],
      liveUrl: 'https://xs-hair-beauty.vercel.app',
      repoUrl: 'https://github.com/desai1611/xs-hair-beauty'
    },
    {
      name: 'Employee Service Recognition System',
      description: 'A full-stack web application that helps organizations recognize employee service achievements by automatically identifying eligible employees, generating PDF certificates, and sending congratulatory emails.',
      tags: ['Node.js', 'Express', 'PDFKit', 'Nodemailer'],
      repoUrl: 'https://github.com/desai1611/employee-service-recognition-system'
    }
  ];

  // Self-driven work outside of study
  const sideProjects = [
    {
      name: 'Gold Next-Move Lab',
      description: 'A TradingView indicator for gold (XAUUSD) that shows a live WAIT / BUY / SELL call with entry, stop-loss and target, combining session timing, higher-timeframe trend, 28 candlestick patterns scored on live hit-rates, and news blackout windows.',
      tags: ['Pine Script v6', 'TradingView', 'Technical Analysis']
    },
    {
      name: 'Gold Market Research & Backtesting',
      description: 'A JavaScript toolkit that pulls TradingView bar data to test trading ideas: similar-candle (kNN) search, a logistic model and DXY / US10Y correlations. Honest result: direction is close to a coin flip, but candle range is predictable by time of day.',
      tags: ['JavaScript', 'Statistics', 'kNN', 'Backtesting']
    }
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 bg-brand-near-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Glow backdrop */}
        <div className="absolute left-1/3 top-1/3 w-[300px] h-[300px] rounded-full bg-brand-green/5 blur-[90px] pointer-events-none -z-10" />

        {/* Section title */}
        <div className="reveal mb-16">
          <p className="font-space text-brand-green text-xs uppercase tracking-widest mb-2 font-bold">
            03 / Showcase
          </p>
          <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight">
            Projects
          </h2>
          <div className="h-1 bg-brand-green w-12 mt-4 rounded-full"></div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {projects.map((project, idx) => (
            <div key={project.name} className={`reveal delay-${(idx + 1) * 100}`}>
              <ProjectCard
                name={project.name}
                tags={project.tags}
                description={project.description}
                index={idx}
                liveUrl={project.liveUrl}
                repoUrl={project.repoUrl}
              />
            </div>
          ))}
        </div>

        {/* Side projects */}
        <div className="reveal mt-20 mb-10">
          <h3 className="font-space text-2xl md:text-3xl font-bold text-white tracking-tight">
            Side Projects
          </h3>
          <p className="text-brand-gray/60 text-sm mt-2 font-light">
            Things I build outside of study, because I'm curious.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {sideProjects.map((project, idx) => (
            <div key={project.name} className={`reveal delay-${(idx + 1) * 100}`}>
              <ProjectCard
                name={project.name}
                tags={project.tags}
                description={project.description}
                index={idx}
                labelPrefix="SIDE"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

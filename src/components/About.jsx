import React from 'react';

const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 bg-brand-near-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Glow effect */}
        <div className="absolute -left-20 top-1/4 w-[250px] h-[250px] rounded-full bg-brand-green/5 blur-[80px] pointer-events-none -z-10" />

        {/* Section title */}
        <div className="reveal mb-16">
          <p className="font-space text-brand-green text-xs uppercase tracking-widest mb-2 font-bold">
            01 / Introduction
          </p>
          <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight">
            Hi, I'm Dhruv.
          </h2>
          <div className="h-1 bg-brand-green w-12 mt-4 rounded-full"></div>
        </div>

        {/* 2-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Premium Monogram Card */}
          <div className="reveal flex justify-center">
            <div className="relative group w-72 h-72 md:w-80 md:h-80 transition-transform duration-500 hover:scale-105">
              {/* Decorative background glowing corners */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-green to-brand-green/20 rounded-2xl blur-lg opacity-40 group-hover:opacity-70 transition duration-500"></div>
              
              {/* Inner card */}
              <div className="relative w-full h-full bg-brand-black border border-brand-green/30 rounded-2xl flex flex-col items-center justify-center p-6 shadow-2xl">
                {/* Micro tech detailing inside card */}
                <div className="absolute top-4 left-4 text-[10px] font-space text-brand-green/40 font-mono tracking-widest">
                  SYS: ACTIVE // MONO_01
                </div>
                <div className="absolute bottom-4 right-4 text-[10px] font-space text-brand-green/40 font-mono">
                  D. DESAI // NZ
                </div>
                
                {/* Monogram "D" */}
                <div className="relative w-28 h-28 rounded-full border border-brand-green/20 bg-brand-near-black flex items-center justify-center shadow-[inset_0_0_15px_rgba(0,102,94,0.15)]">
                  <span className="font-space font-black text-6xl text-brand-green drop-shadow-[0_0_10px_rgba(0,102,94,0.4)] select-none">
                    D
                  </span>
                  
                  {/* Small decorative orbiting element */}
                  <div className="absolute inset-0 border border-brand-green border-dashed rounded-full animate-[spin_20s_linear_infinite] opacity-60"></div>
                </div>

                <div className="mt-6 text-center">
                  <h3 className="font-space font-bold text-white text-lg tracking-wide">
                    Dhruvraj Desai
                  </h3>
                  <p className="font-space text-brand-green text-xs font-semibold tracking-wider mt-1">
                    Software Development Graduate
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio */}
          <div className="reveal delay-150 flex flex-col justify-center">
            <div className="inline-flex items-center space-x-2.5 bg-brand-green/10 border border-brand-green/20 text-brand-green px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase mb-6 self-start">
              {/* Glowing active indicator dot */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
              <span>Currently open to work in Auckland</span>
            </div>

            <h3 className="font-space font-bold text-xl md:text-2xl text-white mb-6 leading-snug">
              Designing scalable frontends and solid backends, one pixel and endpoint at a time.
            </h3>

            <div className="space-y-4 text-brand-gray/80 font-light leading-relaxed text-sm md:text-base">
              <p>
                I am a dedicated developer completing my Bachelor of IT (Software Development) in Auckland. My approach centers around building high-performance web applications that merge intuitive UI layouts with robust, scalable server side logic.
              </p>
              <p>
                I have a strong affinity for JavaScript systems, with deep focus on React, Node.js, Express, and MongoDB. I enjoy architectural layout designs, writing clean component code, and deploying projects that solve real problems.
              </p>
              <p>
                When I'm not writing code, I'm analyzing developer tools, researching premium UX aesthetics, or exploring software engineering paradigms to refine my technical toolkit.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

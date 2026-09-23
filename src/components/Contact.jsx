import React from 'react';

const Contact = () => {
  const emailAddress = 'dhruvraj.d1611@gmail.com';
  
  const handleEmailClick = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${emailAddress}?subject=Portfolio%20Inquiry`;
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 bg-brand-near-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Glow backdrop */}
        <div className="absolute right-0 top-1/4 w-[250px] h-[250px] rounded-full bg-brand-green/5 blur-[90px] pointer-events-none -z-10" />

        {/* Section title */}
        <div className="reveal mb-16">
          <p className="font-space text-brand-green text-xs uppercase tracking-widest mb-2 font-bold">
            05 / Network
          </p>
          <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight">
            Let's Build Something
          </h2>
          <div className="h-1 bg-brand-green w-12 mt-4 rounded-full"></div>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Invites */}
          <div className="reveal flex flex-col justify-center">
            <h3 className="font-space font-bold text-xl md:text-2xl text-white mb-6">
              Seeking opportunities, system designs, or just want to chat tech?
            </h3>
            
            <p className="text-brand-gray/80 font-light leading-relaxed text-sm md:text-base mb-8">
              I am currently based in Auckland, New Zealand, completing my Bachelor's studies in software development. 
              I am open to internships, junior developer roles, or contract projects. If you are looking for a focused developer who loves shipping clean and scalable web products, let's connect!
            </p>

            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-brand-green rounded-full animate-ping"></span>
              <span className="font-space text-xs text-brand-green font-semibold tracking-wider uppercase">
                Auckland, NZ // Hybrid or Remote
              </span>
            </div>
          </div>

          {/* Right Column: Contact info card */}
          <div className="reveal delay-150">
            <div className="bg-brand-black border border-brand-green/15 rounded-2xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-l from-brand-green/30 to-transparent"></div>
              
              <div className="space-y-6">
                
                {/* Email Item */}
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-near-black border border-brand-green/20 flex items-center justify-center text-brand-green shadow-inner">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-space text-[10px] text-brand-green/50 tracking-widest uppercase">Email</span>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-white hover:text-brand-green transition-colors duration-300 font-medium text-sm md:text-base"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>

                {/* Phone Item - Protected from simple scrapers */}
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-near-black border border-brand-green/20 flex items-center justify-center text-brand-green shadow-inner">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-space text-[10px] text-brand-green/50 tracking-widest uppercase">Phone</span>
                    <a
                      href="tel:0225311827"
                      className="text-white hover:text-brand-green transition-colors duration-300 font-medium text-sm md:text-base"
                    >
                      022 531 1827
                    </a>
                  </div>
                </div>

                {/* LinkedIn Link */}
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-near-black border border-brand-green/20 flex items-center justify-center text-brand-green shadow-inner">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-space text-[10px] text-brand-green/50 tracking-widest uppercase">LinkedIn</span>
                    <a
                      href="https://www.linkedin.com/in/dhruvraj-desai-399027248/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-brand-green transition-colors duration-300 font-medium text-sm md:text-base"
                    >
                      dhruvraj-desai
                    </a>
                  </div>
                </div>

                {/* GitHub Link */}
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-near-black border border-brand-green/20 flex items-center justify-center text-brand-green shadow-inner">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-space text-[10px] text-brand-green/50 tracking-widest uppercase">GitHub</span>
                    <a
                      href="https://github.com/desai1611"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-brand-green transition-colors duration-300 font-medium text-sm md:text-base"
                    >
                      desai1611
                    </a>
                  </div>
                </div>

              </div>

              {/* Large CTA Button */}
              <button
                onClick={handleEmailClick}
                className="w-full mt-8 py-4 bg-brand-green border border-brand-green text-white font-space font-semibold tracking-wider rounded-lg shadow-[0_4px_20px_rgba(0,102,94,0.25)] hover:shadow-[0_4px_35px_rgba(0,102,94,0.45)] transition-all duration-300 hover:scale-[1.02] flex items-center justify-center space-x-2 select-none"
              >
                <span>Send Me an Email</span>
                <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

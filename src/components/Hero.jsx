import React, { useState, useEffect } from 'react';

const Hero = () => {
  const words = [
    'Full Stack Developer',
    'React Developer',
    'Node.js Developer',
    'Problem Solver'
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const activeWord = words[currentWordIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing characters
        setCurrentText(activeWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === activeWord) {
          // Pause at the end of typing
          setIsDeleting(true);
          setTypingSpeed(1500); // pause duration
        }
      } else {
        // Deleting characters
        setCurrentText(activeWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
          setTypingSpeed(500); // pause before starting next word
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative px-6 md:px-12 overflow-hidden py-20"
    >
      <div className="max-w-4xl text-center z-10 flex flex-col items-center">
        {/* Glow effect backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-green/10 blur-[100px] pointer-events-none -z-10" />

        {/* Hello Badge */}
        <div className="mb-6 inline-flex items-center space-x-2 px-3 py-1 bg-brand-near-black border border-brand-green/30 rounded-full text-brand-green font-space text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(0,102,94,0.15)] animate-pulse">
          <span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span>
          <span>Auckland, NZ based</span>
        </div>

        {/* Heading */}
        <h1 className="font-space font-bold text-5xl md:text-8xl tracking-tight text-white mb-6 select-none">
          Hi, I'm <span className="text-brand-green text-glow font-black">Dhruv</span>.
        </h1>

        {/* Subtitle / Typist */}
        <div className="h-12 md:h-16 flex items-center justify-center mb-8">
          <p className="font-space text-2xl md:text-4xl font-medium text-brand-gray tracking-wide">
            I am a{' '}
            <span className="text-white border-r-2 border-brand-green pr-1 animate-[blink_0.8s_infinite]">
              {currentText}
            </span>
          </p>
        </div>

        {/* Bio */}
        <p className="text-base md:text-lg text-brand-gray/80 max-w-xl mb-12 leading-relaxed font-light">
          I'm a full stack developer based in Auckland, NZ, currently completing my Bachelor's in Software Development. 
          I build clean, scalable web apps from frontend to backend — always hungry to learn and ship real things.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto">
          <a
            href="#projects"
            onClick={handleScrollToProjects}
            className="px-8 py-4 bg-brand-green border border-brand-green text-white font-space font-semibold tracking-wider rounded-lg shadow-[0_4px_20px_rgba(0,102,94,0.3)] hover:shadow-[0_4px_30px_rgba(0,102,94,0.5)] transition-all duration-300 hover:scale-105 select-none"
          >
            View My Work
          </a>
          <a
            href="/resume.pdf"
            download="Dhruvraj_Desai_CV.pdf"
            className="px-8 py-4 bg-brand-near-black border border-brand-green/30 text-brand-gray hover:text-white hover:border-brand-green font-space font-semibold tracking-wider rounded-lg shadow-md transition-all duration-300 hover:scale-105 select-none border-glow-hover"
          >
            Download CV
          </a>
        </div>

        {/* Bounce Scroll Down Icon */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById('about');
            if (el) {
              window.scrollTo({
                top: el.offsetTop - 80,
                behavior: 'smooth'
              });
            }
          }}
          className="absolute bottom-12 flex flex-col items-center justify-center text-brand-gray hover:text-brand-green transition-colors duration-300 group"
          aria-label="Scroll Down to About"
        >
          <span className="font-space text-xs tracking-widest uppercase mb-2 group-hover:translate-y-1 transition-transform duration-300">
            Discover
          </span>
          <svg
            className="w-5 h-5 animate-bounce"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>

      <style>{`
        @keyframes blink {
          50% { border-color: transparent; }
        }
      `}</style>
    </section>
  );
};

export default Hero;

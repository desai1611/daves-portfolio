import React from 'react';

const Education = () => {
  const educationTimeline = [
    {
      institution: 'Whitecliffe College',
      degree: 'Bachelor of IT (Software Development)',
      period: '2023 - September 2026',
      description: 'Focusing on object-oriented programming, modern web frameworks, system analysis, backend APIs, data structures, and agile methodologies.',
      status: 'In Progress'
    }
  ];

  return (
    <section
      id="education"
      className="py-24 px-6 md:px-12 bg-brand-black relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Glow backdrop */}
        <div className="absolute left-10 bottom-10 w-[200px] h-[200px] rounded-full bg-brand-green/5 blur-[80px] pointer-events-none -z-10" />

        {/* Section title */}
        <div className="reveal mb-16">
          <p className="font-space text-brand-green text-xs uppercase tracking-widest mb-2 font-bold">
            04 / Academy
          </p>
          <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight">
            Education
          </h2>
          <div className="h-1 bg-brand-green w-12 mt-4 rounded-full"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-brand-green/20 ml-4 md:ml-32 pl-8 md:pl-12 space-y-12">
          
          {educationTimeline.map((item, idx) => {
            const isCompleted = item.status === 'Completed';
            const isInProgress = item.status === 'In Progress';
            
            return (
              <div key={item.institution} className="reveal relative group">
                
                {/* Glowing Node Dot on Timeline */}
                <span className="absolute -left-[41px] md:-left-[57px] top-1.5 flex items-center justify-center">
                  <span className={`absolute w-5 h-5 rounded-full border-2 bg-brand-black transition-colors duration-500 ${
                    isInProgress ? 'border-brand-green animate-pulse' : 'border-brand-green/35'
                  }`}></span>
                  {isInProgress && (
                    <span className="w-2.5 h-2.5 bg-brand-green rounded-full shadow-[0_0_8px_#00665E]"></span>
                  )}
                  {!isInProgress && (
                    <span className="w-1.5 h-1.5 bg-brand-green/55 rounded-full"></span>
                  )}
                </span>

                {/* Left Date column on desktop */}
                <div className="md:absolute md:-left-44 md:w-32 md:text-right md:top-1.5 mb-2 md:mb-0">
                  <span className="font-space text-xs font-semibold tracking-wider text-brand-green bg-brand-green/10 px-2.5 py-1 rounded-md border border-brand-green/15 inline-block">
                    {item.period}
                  </span>
                </div>

                {/* Detail Content Box */}
                <div className="bg-brand-near-black border border-brand-green/15 rounded-xl p-6 md:p-8 hover:border-brand-green/45 transition-colors duration-500 shadow-xl relative overflow-hidden group">
                  {/* Decorative glowing gradient inside card */}
                  <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-l from-brand-green/30 to-transparent"></div>
                  
                  <h3 className="font-space font-bold text-white text-lg md:text-xl tracking-wide">
                    {item.institution}
                  </h3>
                  
                  <p className="font-space text-brand-gray text-sm font-medium mt-1 leading-snug">
                    {item.degree}
                  </p>

                  <p className="text-brand-gray/60 font-light text-xs md:text-sm mt-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Badge */}
                  <div className="mt-4 flex items-center space-x-2">
                    <span className={`text-[10px] font-space font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                      isInProgress 
                        ? 'bg-brand-green/20 text-brand-green border border-brand-green/30' 
                        : 'bg-brand-black text-brand-gray/40 border border-brand-green/10'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Education;

import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Engineering',
      skills: [
        'React', 'Vite', 'Tailwind CSS', 'React Router', 'Hooks', 
        'State Management', 'Responsive Design', 'CSS Flexbox', 
        'CSS Grid', 'Mobile-First', 'Component Architecture'
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        'Node.js', 'Express.js', 'REST API', 'JWT', 'Authentication', 
        'Nodemailer', 'Middleware', 'Protected Routes', 'Admin Dashboard'
      ]
    },
    {
      title: 'Database & DevOps',
      skills: [
        'MongoDB', 'Mongoose', 'MongoDB Atlas', 'CRUD Operations', 'Git', 
        'GitHub', 'Vercel', 'Railway', 'Cloud Deployment', 
        'Environment Variables', 'API Integration'
      ]
    }
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 md:px-12 bg-brand-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Glow backdrop */}
        <div className="absolute right-0 bottom-0 w-[300px] h-[300px] rounded-full bg-brand-green/5 blur-[90px] pointer-events-none -z-10" />

        {/* Section header */}
        <div className="reveal mb-16">
          <p className="font-space text-brand-green text-xs uppercase tracking-widest mb-2 font-bold">
            02 / Expertise
          </p>
          <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight">
            Tech Stack
          </h2>
          <div className="h-1 bg-brand-green w-12 mt-4 rounded-full"></div>
        </div>

        {/* Grid of categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            // Add a staggered reveal delay based on category index
            const delayClass = index === 0 ? 'delay-100' : index === 1 ? 'delay-200' : 'delay-300';
            
            return (
              <div
                key={category.title}
                className={`reveal ${delayClass} bg-brand-near-black border border-brand-green/15 rounded-xl p-8 hover:border-brand-green/45 transition-colors duration-500 shadow-xl relative overflow-hidden group`}
              >
                {/* Decorative glowing card accent */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-green to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Index marker */}
                <div className="font-space font-mono text-[10px] text-brand-green/40 mb-4 tracking-widest">
                  STACK_SPEC_0{index + 1}
                </div>

                <h3 className="font-space font-bold text-lg md:text-xl text-white mb-6">
                  {category.title}
                </h3>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 bg-brand-black/40 border border-brand-green/20 rounded-md text-brand-gray text-xs font-space font-medium tracking-wide transition-all duration-300 hover:text-white hover:border-brand-green hover:shadow-[0_0_10px_rgba(0,102,94,0.25)] select-none"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

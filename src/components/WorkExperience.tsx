import React from 'react';

const WorkExperience = () => {
  return (
    <section id="experience" className="py-16 bg-[#0c0f11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-white mb-12 tracking-wider text-center">
          WORK EXPERIENCE
        </h2>
        
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-12 md:left-24 top-0 bottom-0 w-px bg-gray-800"></div>
          
          <div className="relative">
            <div className="flex flex-col md:flex-row md:items-start">
              <div className="md:w-30 flex-shrink-0 mb-3 md:mb-0">
                <div className="text-gray-400 font-medium text-md">2024 - Present</div>
                {/* Timeline dot */}
                <div className="absolute left-12 md:left-24 w-2 h-2 bg-white rounded-full transform -translate-x-1/2 mt-1"></div>
              </div>
              
              <div className="md:ml-12 flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">
                  Frontend Software Developer
                </h3>
                <div className="text-gray-400 mb-3 text-md">
                  Codivox • Full-time
                </div>
                <p className="text-gray-400 leading-relaxed text-md">
                  For the past year, I have worked at Codivox, building responsive web applications from scratch using React, TypeScript, and Tailwind CSS. I translated complex Figma designs into pixel-perfect components, integrated services like Google Maps, Stripe, and Firebase, and optimized performance with code-splitting and lazy loading, reducing load times by 40%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
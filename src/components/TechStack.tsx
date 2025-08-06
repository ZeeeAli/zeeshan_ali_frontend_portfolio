import { FaReact, FaJsSquare, FaHtml5, FaCss3Alt, FaSass } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss } from 'react-icons/si';

const TechStack = () => {
  const technologies = [
    { name: 'React', icon: <FaReact className="text-cyan-400 text-3xl" />, bg: 'bg-[#0c0f11]' },
    { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-400 text-3xl" />, bg: 'bg-[#0c0f11]' },
    { name: 'TypeScript', icon: <SiTypescript className="text-blue-600 text-3xl" />, bg: 'bg-[#0c0f11]' },
    { name: 'TailwindCSS', icon: <SiTailwindcss className="text-cyan-400 text-3xl" />, bg: 'bg-[#0c0f11]' },
    { name: 'HTML', icon: <FaHtml5 className="text-orange-600 text-3xl" />, bg: 'bg-[#0c0f11]' },
    { name: 'CSS', icon: <FaCss3Alt className="text-blue-500 text-3xl" />, bg: 'bg-[#0c0f11]' },
    { name: 'SCSS', icon: <FaSass className="text-pink-500 text-3xl" />, bg: 'bg-[#0c0f11]' },
  ];

  return (
    <section className="py-16 bg-[#0c0f11]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-white mb-10 tracking-wider text-center">
          TECH STACK
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group bg-[#0c0f11] border border-gray-600 rounded-lg px-1 py-3 text-center hover:border-gray-600 transition-all duration-300 cursor-pointer"
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded ${tech.bg} animate-float-${index} group-hover:-translate-y-2 transition-all duration-300`}>
                {tech.icon}
              </div>
              <h3 className="text-gray-400 font-semibold text-md mt-2">{tech.name}</h3>
            </div>
          ))}
        </div>
      </div>
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }
          ${technologies.map((_, index) => `
            .animate-float-${index} {
              animation: float 2s ease-in-out infinite;
              animation-delay: ${(index * 0.5) % 2}s;
            }
          `).join('')}
        `}
      </style>
    </section>
  );
};

export default TechStack;
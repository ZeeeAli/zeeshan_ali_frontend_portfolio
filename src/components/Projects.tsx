import { ExternalLink, Globe } from 'lucide-react';
import { FaReact } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss } from 'react-icons/si';

const Projects = () => {
  const projects = [
    {
      title: 'Car Rental Platform',
      description: '<span className="font-semibold">CAR RENTAL</span> is a user-friendly platform inspired by <span className="font-semibold">Turo</span>, where users can browse, book, and rent cars from local owners, manage reservations, and leave reviews for seamless travel experiences.',
      image: 'https://zeeshan-ali.vercel.app/img/car-rental-1.80b3e7e0.webp',
      link: ' https://car-rental-eta-wine.vercel.app/', // Replace with actual URL
      techStack: [
        { name: 'React', color: 'bg-cyan-600', icon: <FaReact className="text-white" /> },
        { name: 'TypeScript', color: 'bg-blue-600', icon: <SiTypescript className="text-white" /> },
        { name: 'TailwindCSS', color: 'bg-cyan-500', icon: <SiTailwindcss className="text-white" /> },
        { name: 'Shadcn', color: 'bg-gray-700', icon: null },
      ],
    },
    {
      title: 'FOREVER E-Commerce',
      description: '<span className="font-semibold">FOREVER</span> is a user-friendly e-commerce platform inspired by <span className="font-semibold">Amazon</span>, where users can explore curated products, enjoy seamless checkout, and experience fast, reliable delivery.',
      image: 'https://zeeshan-ali.vercel.app/img/forever.5fd00532.webp',
      link: 'https://forever-ecommerce-mu.vercel.app/', // Replace with actual URL
      techStack: [
        { name: 'React', color: 'bg-cyan-600', icon: <FaReact className="text-white" /> },
        { name: 'TypeScript', color: 'bg-blue-600', icon: <SiTypescript className="text-white" /> },
        { name: 'TailwindCSS', color: 'bg-cyan-500', icon: <SiTailwindcss className="text-white" /> },
        { name: 'Shadcn', color: 'bg-gray-700', icon: null },
      ],
    },
  ];

  return (
    <section id="projects" className="py-16 bg-[#0c0f11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-white mb-12 tracking-wider text-center">
          PROJECTS
        </h2>
        
        <div className="space-y-10">
          {projects.map((project, index) => (
            <div key={index} className="max-w-2xl mx-auto">
              <div className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-600 transition-all duration-300">
                <div className="relative p-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-45 object-cover rounded"
                  />
                  <div className="absolute top-6 right-6">
                    <ExternalLink className="text-white w-4 h-4" />
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                  
                  <p
                    className="text-gray-300 mb-3 leading-relaxed text-xs"
                    dangerouslySetInnerHTML={{ __html: project.description }}
                  />
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`${tech.color} text-white px-2 py-1 rounded text-xs font-medium flex items-center space-x-1 hover:-translate-y-1 transition duration-300`}
                      >
                        {tech.icon && <span>{tech.icon}</span>}
                        <span>{tech.name}</span>
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-center">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 bg-gray-800 hover:bg-gray-700 text-white px-10 py-2 rounded-2xl transition-colors duration-200 text-xs font-bold"
                    >
                      <Globe size={12} />
                      <span>LIVE DEMO</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
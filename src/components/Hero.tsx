import { FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-[250px] bg-[#0c0f11] flex items-center justify-center px-4 sm:px-6 lg:px-2 pt-10"
    >
      <div className="max-w-2xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {/* Profile Picture with gradient border and white ring */}
          <div className="flex-shrink-0">
            <div className="bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-600 p-[3px] rounded-full">
              <div className="bg-white p-[5px] rounded-full">
                <img
                  src="https://avatars.githubusercontent.com/u/153705193?v=4"
                  alt="Zeeshan Ali"
                  className="w-40 h-40 lg:w-[180px] lg:h-[180px] rounded-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left space-y-4">
            <h1 className="text-2xl sm:text-2xl lg:text-3xl font-bold text-white mb-4">
              Hey, I'm Zeeshan Ali.{' '}
              <span className="text-[#a8adb2]"> I'm a Frontend Software Developer.</span>
            </h1>

            <div className="flex items-center justify-center lg:justify-start space-x-4 text-gray-400 pt-2 text-sm">
              <div className="flex items-center space-x-2 w-[200px]">
                <FaMapMarkerAlt size={24} />
                <span className="text-[17px]">Islamabad, Pakistan</span>
              </div>
              <a
                href="https://www.linkedin.com/in/zeeshan-ali-2620512a4/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:text-blue-400 transition-colors duration-200"
              >
                <FaLinkedin size={24} className="ml-3 text-blue-500" />
                <span className="text-[17px]">LinkedIn</span>
              </a>
              <a
                href="https://github.com/ZeeeAli"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:text-white transition-colors duration-200"
              >
                <FaGithub size={24} className="text-white" />
                <span className="text-[17px]">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

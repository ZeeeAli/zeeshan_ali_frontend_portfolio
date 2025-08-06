
const Education = () => {
  return (
    <section id="education" className="py-16 bg-[#0c0f11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-white mb-12 tracking-wider text-center">
          EDUCATION
        </h2>
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-12 md:left-24 top-0 bottom-0 w-px bg-gray-800"></div>
          <div className="relative">
            <div className="flex flex-col md:flex-row md:items-start">
              <div className="md:w-30 flex-shrink-0 mb-3 md:mb-0">
                <div className="text-gray-400 font-medium text-md">
                  2019 – 2024
                </div>
                {/* Timeline dot */}
                <div className="absolute left-12 md:left-24 w-2 h-2 bg-white rounded-full transform -translate-x-1/2 mt-1"></div>
              </div>
              <div className="md:ml-12 flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">
                  Bachelors of Science in Information Technology
                </h3>
                <div className="text-gray-400 mb-3 text-md">
                  Air University, Islamabad
                </div>
                <p className="text-gray-400 leading-relaxed text-md">
                  Developed a strong foundation in software engineering, web development, and computer science fundamentals. Participated in group projects, hackathons, and tech seminars. Graduated with a focus on modern frontend technologies and agile methodologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
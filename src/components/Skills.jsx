import { portfolioData } from "../data/portfolioData";

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Habilidades
        </h2>

        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
              Tecnologías que manejo
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.technical.map((skill, index) => (
                <div
                  key={index}
                  className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <span className="text-gray-800 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
              Habilidades Blandas
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.soft.map((skill, index) => (
                <div
                  key={index}
                  className="bg-white px-6 py-3 rounded-full shadow-sm border border-gray-200"
                >
                  <span className="text-gray-800">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

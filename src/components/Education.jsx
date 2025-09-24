import { FaGraduationCap } from "react-icons/fa";
import { portfolioData } from "../data/portfolioData";

const Education = () => {
  const { education } = portfolioData;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Educación
        </h2>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <div key={edu.id} className="relative mb-12">
              {index !== education.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-full bg-gray-300"></div>
              )}

              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center">
                  <FaGraduationCap className="text-white text-lg" />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-600 font-medium mb-1">
                    {edu.institution} • {edu.period}
                  </p>
                  <p className="text-gray-700">{edu.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

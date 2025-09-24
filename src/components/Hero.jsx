import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { portfolioData } from "../data/portfolioData";

const Hero = () => {
  const { personalInfo } = portfolioData;

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 pt-20"
    >
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
            <img
              src={personalInfo.profile}
              alt={personalInfo.name}
              className="w-full h-full object-cover"
            />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            {personalInfo.name}
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-600 mb-6">
            {personalInfo.title}
          </h2>

          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            {personalInfo.presentation}
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href={personalInfo.github}
              className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-300 flex items-center space-x-2"
            >
              <FaGithub />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center space-x-2"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="bg-gray-200 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors duration-300 flex items-center space-x-2"
            >
              <FaEnvelope />
              <span>Contacto</span>
            </a>
          </div>

          <div className="text-gray-600">
            <p>
              {personalInfo.location} • {personalInfo.phone}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

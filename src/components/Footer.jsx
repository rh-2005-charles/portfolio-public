import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { portfolioData } from "../data/portfolioData";

const Footer = () => {
  const { personalInfo } = portfolioData;

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">{personalInfo.name}</h3>
            <p className="text-gray-400">{personalInfo.title}</p>
          </div>

          <div className="flex space-x-6 mb-6 md:mb-0">
            <a
              href={personalInfo.github}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <FaGithub size={35} />
            </a>
            <a
              href={personalInfo.linkedin}
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <FaLinkedin size={35} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { portfolioData } from "../data/portfolioData";

const About = () => {
  const { personalInfo } = portfolioData;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Sobre Mí
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Mi Journey
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                {personalInfo.about}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {personalInfo.aboutTwo}
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">
                Información Personal
              </h4>
              <div className="space-y-3">
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-gray-600">{personalInfo.email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Teléfono:</span>
                  <p className="text-gray-600">{personalInfo.phone}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Ubicación:</span>
                  <p className="text-gray-600">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

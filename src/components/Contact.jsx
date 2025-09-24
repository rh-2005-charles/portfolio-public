import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCheck,
  FaExclamationTriangle,
} from "react-icons/fa";
import { portfolioData } from "../data/portfolioData";
import emailjs from "emailjs-com";

const Contact = () => {
  const { personalInfo } = portfolioData;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Validaciones
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "El nombre debe tener al menos 2 caracteres";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El email no es válido";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "El asunto es requerido";
    } else if (formData.subject.trim().length < 5) {
      newErrors.subject = "El asunto debe tener al menos 5 caracteres";
    }

    if (!formData.message.trim()) {
      newErrors.message = "El mensaje es requerido";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Limpiar error del campo cuando el usuario escribe
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_name: personalInfo.name,
        subject: formData.subject,
        message: formData.message,
        to_email: personalInfo.email,
      };

      await emailjs.send(
        "service_sa6vlw8",
        "template_1mb6d4g",
        templateParams,
        "0W_fTwjrAR_8M2ZM1"
      );

      setIsSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Oculta el mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setIsSent(false);
      }, 5000);
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
      setErrors({
        submit: "Error al enviar el mensaje. Por favor, intenta nuevamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Contacto
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Información de contacto */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              ¡Hablemos!
            </h3>
            <p className="text-gray-700 mb-8">
              Estoy siempre abierto a nuevas oportunidades y colaboraciones. No
              dudes en contactarme si tienes un proyecto en mente.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <FaEnvelope className="text-gray-600" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <FaPhone className="text-gray-600" />
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {personalInfo.phone}
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <FaMapMarkerAlt className="text-gray-600" />
                <span className="text-gray-700">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Formulario de contacto */}
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {isSent && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                <FaCheck />
                <span>
                  ¡Mensaje enviado correctamente! Te contactaré pronto.
                </span>
              </div>
            )}

            {errors.submit && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                <FaExclamationTriangle />
                <span>{errors.submit}</span>
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-gray-700 mb-2">
                Nombre *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gray-900 ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Tu nombre completo"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gray-900 ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="tu.email@ejemplo.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="block text-gray-700 mb-2">
                Asunto *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gray-900 ${
                  errors.subject ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Asunto del mensaje"
              />
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.subject}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-700 mb-2">
                Mensaje *
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-gray-900 ${
                  errors.message ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Escribe tu mensaje aquí..."
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-sm mt-1 flex items-center space-x-1">
                  <FaExclamationTriangle className="text-xs" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-lg font-medium transition-colors duration-300 ${
                isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-900 hover:bg-gray-800 text-white"
              }`}
            >
              {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
            </button>

            <p className="text-gray-600 text-sm">* Campos obligatorios</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

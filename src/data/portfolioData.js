import proyect from "../assets/proyect.png";
import profile from "../assets/profile.png";

export const portfolioData = {
  personalInfo: {
    name: "Charles Richar Revolo Hinostroza",
    title: "Desarrollador Junior",
    email: "revolohinostrozacharles@gmail.com",
    profile: profile,
    phone: "+51 946 858 888",
    location: "Huancayo, Perú",
    github: "https://github.com/rh-2005-charles",
    linkedin:
      "https://www.linkedin.com/in/charles-richar-revolo-hinostroza-67a275278",
    about:
      "Egresado en Desarrollo de Sistemas del Instituto Continental. Especializado en desarrollo web con React, .NET 8 y MySQL. Busco mi primera oportunidad laboral para aplicar mis conocimientos y seguir aprendiendo.",
    aboutTwo:
      "Tengo experiencia desarrollando aplicaciones web durante mi formación. Manejo React para el frontend, .NET 8 para el backend y MySQL para bases de datos. Estoy listo para comenzar mi carrera profesional.",
    presentation: "Egresado en Desarrollo de Sistemas de Información",
  },

  skills: {
    technical: [
      "JavaScript",
      "React (Hooks, Components)",
      "HTML5 & CSS3",
      "C# & .NET 8",
      "MySQL",
      "Git & GitHub",
      "Tailwind CSS",
      "REST APIs",
    ],
    soft: [
      "Trabajo en equipo",
      "Responsabilidad",
      "Empatía",
      "Disciplina y constancia",
    ],
  },

  projects: [
    {
      id: 1,
      title: "Tienda Online",
      description: "Tienda online desarrollada con React y .NET 8",
      technologies: ["React", "Tailwind CSS", ".NET 8", "MySql"],
      image: proyect,
      githubUrlBack:
        "https://github.com/rh-2005-charles/polleria-back-public.git",
      githubUrlFront:
        "https://github.com/rh-2005-charles/front-polleria-public.git",
      liveUrl: "https://polleria-rivera-web.web.app",
      features: [
        "Carrito de compras",
        "Autenticación de usuarios",
        "Panel admin",
        "Facturacion electronica",
        "Ubicación del pedido",
      ],
    },
  ],

  education: [
    {
      id: 1,
      degree: "Egresado en Desarrollo de Sistemas de Información",
      institution: "Instituto Continental",
      period: "2025",
      description: "Institución de educación superior tecnológica privada",
    },
  ],
};

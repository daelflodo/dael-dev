// ============================================================
// Portfolio Data – David Elias Flores (Dael)
// ============================================================

export const personal = {
  name: "David Elias Flores",
  alias: "Dael",
  title: "Backend Developer",
  subtitle: "NestJS · Microservices · Event-Driven Architecture",
  bio: "Desarrollador Backend con más de 4 años de experiencia especializado en el diseño y despliegue de arquitecturas escalables, sistemas orientados a eventos (EDA) y microservicios. Experto en NestJS, Node.js y PostgreSQL, con un enfoque riguroso en seguridad, rendimiento y principios SOLID/DDD. Experiencia probada integrando IA (OpenAI) y servicios Cloud (AWS/Azure) para optimizar procesos de negocio.",
  location: "Santo Domingo, Ecuador (Remoto)",
  email: "davidflodo@gmail.com",
  phone: "+593 984765688",
  cvPath: "/assets/CV_DavidFlores.pdf",
  cvLandingUrl: "https://cv-david-flores.vercel.app/",
  whatsapp: "https://wa.me/593984765688",
};

export const socialLinks = [
  { name: "GitHub",   icon: "fa-brands fa-github",   url: "https://github.com/daelflodo" },
  { name: "LinkedIn", icon: "fa-brands fa-linkedin",  url: "https://www.linkedin.com/in/davidflodo/" },
  { name: "Twitter",  icon: "fa-brands fa-twitter",   url: "https://twitter.com/daelflodo" },
];

export const stats = [
  { number: "4+",   label: "Años de experiencia",   icon: "fa-solid fa-calendar" },
  { number: "800+", label: "Endpoints en CHW",      icon: "fa-solid fa-server" },
  { number: "9",    label: "Esquemas PostgreSQL",   icon: "fa-solid fa-database" },
  { number: "600+", label: "Archivos de pruebas",   icon: "fa-solid fa-vial" },
];

export const stack = [
  {
    category: "Backend",
    icon: "fa-solid fa-server",
    technologies: [
      { name: "NestJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/nestjs/nestjs-original.svg" },
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/nodejs/nodejs-original.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/typescript/typescript-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/javascript/javascript-original.svg" },
      { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/express/express-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/java/java-original.svg" },
      { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/spring/spring-original.svg" },
      { name: "RabbitMQ", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/rabbitmq/rabbitmq-original.svg" },
    ],
    items: [
      "APIs REST y GraphQL",
      "Microservicios y arquitectura orientada a eventos",
      "Autenticación JWT y OAuth2",
      "WebSockets y tiempo real",
      "Integración con OpenAI",
      "Testing con Jest y Supertest",
    ],
  },
  {
    category: "Datos",
    icon: "fa-solid fa-database",
    technologies: [
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/mysql/mysql-original.svg" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/mongodb/mongodb-original.svg" },
      { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/redis/redis-original.svg" },
      { name: "TypeORM", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/typeorm/typeorm-original.svg" },
      { name: "Prisma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/prisma/prisma-original.svg" },
      { name: "Sequelize", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/sequelize/sequelize-original.svg" },
    ],
    items: [
      "PostgreSQL multi-esquema y múltiples bases",
      "Diseño de esquemas complejos",
      "Migraciones y seeders",
      "Optimización de consultas e índices",
      "Caché con Redis",
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "fa-solid fa-cloud",
    technologies: [
      { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/azure/azure-original.svg" },
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/docker/docker-original.svg" },
      { name: "Nginx", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/nginx/nginx-original.svg" },
      { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/linux/linux-original.svg" },
    ],
    items: [
      "Azure: Blob Storage, Key Vault, Web Apps y Pipelines",
      "AWS: Lambda, EC2 y S3",
      "Docker y Docker Compose",
      "CI/CD con Azure DevOps",
    ],
  },
  {
    category: "Frontend",
    icon: "fa-solid fa-display",
    technologies: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/react/react-original.svg" },
      { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/angular/angular-original.svg" },
      { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/redux/redux-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/css3/css3-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/tailwindcss/tailwindcss-original.svg" },
    ],
    items: [
      "SPA con React y Angular",
      "Manejo de estado con Redux",
      "Diseño responsive",
    ],
  },
  {
    category: "Seguridad & Arquitectura",
    icon: "fa-solid fa-shield-halved",
    technologies: [],
    items: [
      "Cifrado AES-256-GCM con Azure Key Vault",
      "Permisos por rol y rate limiting",
      "Auditoría de cambios y logs con Pino",
      "Principios SOLID y DDD",
      "Metodologías ágiles (Scrum)",
    ],
  },
];

// Frontend projects: shown with image + URL
export const frontendProjects = [
  {
    id: 1,
    title: "Rick & Morty Full Stack App",
    description: "Aplicación Full Stack completa con API REST en Python/FastAPI, autenticación JWT, gestión de favoritos y personajes personalizados, integración con la Rick and Morty API externa. SPA con React que permite explorar personajes, gestionar favoritos y crear personajes propios con filtros avanzados.",
    image: "/assets/image-2.png",
    url: "https://rick-and-morty-client-iota.vercel.app/",
    technologies: ["React", "TypeScript", "Vite", "Zustand", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT", "Docker"],
  },
  {
    id: 2,
    title: "PI Food – Proyecto Personal Integrador",
    description: "Aplicación Full Stack de recetas de comida con búsqueda, filtros por dieta, ordenamiento y creación de recetas propias. Integración con Spoonacular API para obtener recetas externas.",
    image: "/assets/image-1.png",
    url: "https://pi-food-client.vercel.app/",
    technologies: ["React", "Redux", "Redux Thunk", "React Router DOM", "Vite", "Node.js", "Express", "Sequelize", "PostgreSQL", "Spoonacular API", "CSS Modules"],
  },
];

// Backend projects: shown as activity cards
export const backendProjects = [
  {
    id: 1,
    title: "CHW Learning Hub",
    company: "El Sol Neighborhood Educational Center",
    period: "Jul 2024 – Presente",
    featured: true,
    description: "Plataforma educativa para Community Health Workers: formación, programas, instrumentos de evaluación y gestión de contenidos.",
    activities: [
      "Instrumentos (formularios y evaluaciones): enlaces públicos, captura sin conexión y exportación a PDF y Excel ¹",
      "Respuestas sensibles cifradas con AES-256-GCM y llaves en Azure Key Vault ¹",
      "Cursos y cuestionarios de conocimiento ¹",
      "Seguimiento de programas, estadísticas y reportes en segundo plano",
      "Recurrencia y tareas programadas con zonas horarias por programa y agencia",
      "Autenticación global, permisos por rol y rate limiting",
      "Integración con Moodle LMS mediante API REST y SSO",
      "PostgreSQL con 9 esquemas, +800 endpoints documentados y notificaciones bilingües con SendGrid",
    ],
    note: "¹ Instrumentos y Cursos: desarrollados, probados y aprobados; pendientes de pasar a producción.",
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Redis", "Azure", "Jest", "Docker"],
    url: "https://chwlearninghub.org/home",
  },
  {
    id: 2,
    title: "MS-Logistics Olaclick",
    company: "Olaclick",
    period: "Mar 2025 – Oct 2025",
    description: "Microservicio para integración de múltiples proveedores de delivery en tiempo real con arquitectura event-driven e integración de OpenAI.",
    activities: [
      "Factory Pattern para integración de múltiples proveedores de delivery",
      "Arquitectura orientada a eventos con Event Emitter para comunicación asíncrona",
      "Gestión de múltiples bases de datos PostgreSQL con Sequelize, migraciones y seeders",
      "Integración de OpenAI para optimización inteligente de rutas",
      "Resolución de incidencias logísticas en entornos dockerizados",
    ],
    technologies: ["NestJS", "PostgreSQL", "Sequelize", "OpenAI", "Docker", "Event-Driven"],
    url: null,
  },
  {
    id: 3,
    title: "API Superflights",
    company: "Proyecto Personal",
    period: "2023",
    description: "Sistema de microservicios con NestJS, RabbitMQ y despliegue en AWS. Arquitectura escalable con comunicación asíncrona entre servicios.",
    activities: [
      "Arquitectura de microservicios con API Gateway",
      "Comunicación asíncrona mediante RabbitMQ",
      "Despliegue en AWS con Docker Compose",
      "Autenticación JWT entre microservicios",
      "Documentación con Swagger",
    ],
    technologies: ["NestJS", "MongoDB", "RabbitMQ", "Docker", "AWS"],
    url: "https://github.com/daelflodo/microservices-superflights",
  },
  {
    id: 4,
    title: "Eclub Microservices",
    company: "Proyecto Personal",
    period: "2023",
    description: "Arquitectura distribuida con Gateway, Order Service e Inventory Service. Comunicación asíncrona mediante RabbitMQ.",
    activities: [
      "API Gateway con NestJS para orquestar microservicios",
      "Order Service e Inventory Service independientes",
      "Comunicación asíncrona por RabbitMQ",
      "Contenedores Docker por cada servicio",
      "PostgreSQL por microservicio (DB independientes)",
    ],
    technologies: ["NestJS", "PostgreSQL", "RabbitMQ", "Docker", "Microservices"],
    url: null,
  },
  {
    id: 5,
    title: "Goldenpass",
    company: "Goldenpass (Argentina)",
    period: "Nov 2021 – Feb 2022",
    description: "Sistema de venta de tickets e-commerce con validaciones exhaustivas y seguridad avanzada.",
    activities: [
      "Sistema de venta de tickets con validaciones exhaustivas",
      "Seguridad con Bcrypt y Prisma",
      "Middleware de autorización de roles",
      "Gestión segura de participantes y creadores de eventos",
      "Documentación de la API con Swagger UI",
    ],
    technologies: ["Node.js", "Express", "React", "PostgreSQL", "Prisma"],
    url: null,
  },
];

export const experience = [
  {
    period: "Jul 2024 – Presente",
    role: "Backend Developer",
    company: "El Sol Neighborhood Educational Center",
    location: "Remoto",
    description: "Desarrollo del backend de CHW Learning Hub, plataforma educativa para Community Health Workers.",
    achievements: [
      "Instrumentos de evaluación con enlaces públicos, captura sin conexión, cifrado AES-256-GCM y exportación a PDF y Excel ¹",
      "Cursos, cuestionarios, programas, estadísticas y reportes en segundo plano ¹",
      "Recurrencia y tareas programadas con zonas horarias",
      "Seguridad: autenticación global, permisos por rol y rate limiting",
      "Integración con Moodle LMS (API REST y SSO)",
      "+800 endpoints, 9 esquemas PostgreSQL y +600 archivos de pruebas",
    ],
    note: "¹ Instrumentos y Cursos: desarrollados, probados y aprobados; pendientes de pasar a producción.",
  },
  {
    period: "Mar 2025 – Oct 2025",
    role: "Backend Developer",
    company: "Olaclick",
    location: "Remoto · Perú",
    description: "Diseño de microservicio logístico (ms-logistics) para integración de múltiples proveedores de delivery.",
    achievements: [
      "Factory Pattern para múltiples proveedores de delivery",
      "Event-Driven Architecture con Event Emitter",
      "Múltiples DB PostgreSQL con Sequelize, migraciones y seeders",
      "OpenAI para optimización inteligente de rutas logísticas",
      "Gestión del ciclo de vida de datos en entornos dockerizados",
    ],
  },
  {
    period: "Jun 2022 – Mar 2024",
    role: "Backend Developer",
    company: "Foccus",
    location: "Remoto · Colombia",
    description: "Backend de plataforma e-commerce de alto tráfico para óptica con NestJS y PostgreSQL.",
    achievements: [
      "Arquitectura backend para e-commerce de alto tráfico",
      "Autenticación JWT, control de roles y registro de actividades",
      "Colas y notificaciones automatizadas",
      "Documentación de API con Swagger",
    ],
  },
  {
    period: "Nov 2021 – Feb 2022",
    role: "Fullstack Developer",
    company: "Goldenpass",
    location: "Remoto · Argentina",
    description: "Sistema de venta de tickets e-commerce con validaciones y seguridad avanzada.",
    achievements: [
      "E-commerce de tickets con seguridad con Bcrypt y Prisma",
      "Middleware de autorización de roles",
      "Documentación de la API con Swagger UI",
    ],
  },
];

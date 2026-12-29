import type { TechnologyName } from "@/content/technologies";

type Experience = {
  id: string;
  title: string;
  company: string;
  date: string;
  points: (string | { highlight: string })[][];
  technologies: TechnologyName[];
};

export const experiences: Experience[] = [
  {
    id: "web-developer",
    title: "Web Developer",
    company: "Banco Promerica",
    date: "05/2026 - Present",
    points: [
      [
        "Designed and developed responsive web interfaces using ",
        { highlight: "Tailwind, Astro and React" },
        ", combining content-driven architecture with dynamic client-side interactivity to deliver ",
        { highlight: "scalable, high-performance web experiences" },
        ".",
      ],
      [
        "Led the implementation of a ",
        { highlight: "unified corporate design system" },
        " by integrating the company's branding standards across multiple web properties, establishing consistency in user experience and visual identity where no standardized framework previously existed.",
      ],
      [
        "Maintained and enhanced ",
        { highlight: "technical SEO standards" },
        " through performance optimization, semantic HTML, metadata management, and ",
        { highlight: "accessibility best practices" },
        ", improving search engine visibility and overall site quality.",
      ],
    ],
    technologies: ["React", "Astro", "Tailwind", "JavaScript", "SEO", "HTML"],
  },
  {
    id: "individual-consulting-front-end-developer",
    title: "Front-End Developer",
    company: "Individual Consulting",
    date: "02/2026 - 04/2026",
    points: [
      [
        "Responsible for ",
        { highlight: "front-end architecture" },
        ", defining development standards, project structure, and best practices to ensure ",
        { highlight: "scalability, maintainability, and consistency" },
        " across the repository.",
      ],
      [
        "Development of responsive and accessible web interfaces, focused on ",
        { highlight: "user experience and performance optimization" },
        " through techniques such as ",
        {
          highlight:
            "code splitting, lazy loading, and efficient render management",
        },
        " with React.",
      ],
      [
        "Integration of services and ",
        { highlight: "REST APIs" },
        ", managing application state and collaborating closely with backend and design teams to ensure ",
        {
          highlight: "functional deliverables aligned with business objectives",
        },
        ".",
      ],
    ],
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "Node.js",
      "Vite",
      "CSS",
      "Tailwind",
    ],
  },
  {
    id: "gsi-full-stack-developer",
    title: "Full Stack Developer",
    company: "GSI",
    date: "03/2023 - 09/2023, 04/2025 - 01/2026",
    points: [
      [
        "Responsible for developing ",
        { highlight: "end-to-end web applications" },
        ", accomplishing in the process the implementation and deployment of both front-end and back-end systems using modern technologies, including ",
        {
          highlight:
            "JavaScript, Tailwind CSS, React, SQL, Node.js and Express.",
        },
      ],
      [
        "Crafted engaging mobile applications prioritizing ",
        { highlight: "user experience and responsive interfaces" },
        ". Led the development and implementation of a ",
        { highlight: "mobile version" },
        " for a CRM and Wallet system tailored for fintech companies using ",
        { highlight: "React Native and Expo" },
        ".",
      ],
      [
        "Successful landing page development for one of the ",
        { highlight: "leading products" },
        " of the company with a flawless quality rating using ",
        { highlight: "React and Tailwind CSS" },
        ".",
      ],
    ],
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "Vite",
      "HTML",
      "CSS",
      "Tailwind",
      "Node.js",
      "Express",
      "SQL",
      "React Native",
      "Expo",
    ],
  },
  {
    id: "allied-global-internships",
    title: "Internship",
    company: "Allied Global",
    date: "06/2022 - 07/2022, 06/2024 - 07/2024",
    points: [
      [
        "Involved in the process of ",
        { highlight: "digitizing the organization's physical documents" },
        ".",
      ],
      [
        "Used software experience to ",
        { highlight: "digitize paperwork efficiently" },
        ", improving organizational efficiency.",
      ],
      [
        "Responsible for ",
        { highlight: "researching and proposing database solutions" },
        " to optimize operations in existing business systems.",
      ],
    ],
    technologies: ["SQL", "Databases", "Research"],
  },
];

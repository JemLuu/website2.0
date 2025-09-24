export interface Experience {
  id: number;
  x: number;
  y: number;
  title: string;
  size: number;
  imageUrl: string;
  description: string;
  details: string[];
  technologies: string[];
  duration: string;
}

export const experiences: Experience[] = [
  {
    id: 1,
    x: 100,
    y: 100,
    title: "React Development",
    size: 300,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    description: "Extensive experience building modern, responsive web applications using React and its ecosystem. Specialized in creating interactive user interfaces with optimal performance and user experience.",
    details: [
      "Built 15+ production React applications",
      "Expert in React Hooks, Context API, and state management",
      "Implemented complex animations and interactive features",
      "Optimized applications for performance and accessibility"
    ],
    technologies: ["React", "Redux", "React Router", "Styled Components", "Jest"],
    duration: "3+ years"
  },
  {
    id: 2,
    x: 1900,
    y: 1900,
    title: "TypeScript",
    size: 100,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
    description: "Proficient in TypeScript development, bringing type safety and enhanced developer experience to JavaScript projects. Experience in both frontend and backend TypeScript development.",
    details: [
      "Migrated 5+ JavaScript projects to TypeScript",
      "Created custom type definitions and interfaces",
      "Implemented advanced TypeScript patterns",
      "Improved code quality and reduced runtime errors by 40%"
    ],
    technologies: ["TypeScript", "JavaScript", "Node.js", "Express"],
    duration: "2+ years"
  },
  {
    id: 3,
    x: 1860,
    y: 0,
    title: "UI/UX Design",
    size: 140,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    description: "Passionate about creating intuitive and beautiful user experiences. Skilled in user research, wireframing, prototyping, and visual design with a focus on usability and accessibility.",
    details: [
      "Designed interfaces for 20+ web and mobile applications",
      "Conducted user research and usability testing",
      "Created design systems and component libraries",
      "Improved user engagement by 60% through design optimization"
    ],
    technologies: ["Figma", "Adobe Creative Suite", "Sketch", "InVision", "Principle"],
    duration: "4+ years"
  },
  {
    id: 4,
    x: 0,
    y: 1890,
    title: "Node.js",
    size: 110,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
    description: "Backend development expertise using Node.js to build scalable server-side applications, RESTful APIs, and microservices architecture.",
    details: [
      "Developed 10+ RESTful APIs and microservices",
      "Implemented authentication and authorization systems",
      "Optimized database queries and server performance",
      "Built real-time applications using WebSockets"
    ],
    technologies: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Socket.io"],
    duration: "2+ years"
  },
  {
    id: 5,
    x: 1500,
    y: 250,
    title: "Database Design",
    size: 130,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
    description: "Experience in designing and optimizing database systems for web applications. Proficient in both SQL and NoSQL databases with focus on performance and scalability.",
    details: [
      "Designed database schemas for 8+ applications",
      "Optimized queries reducing response time by 50%",
      "Implemented data migration and backup strategies",
      "Experience with both relational and document databases"
    ],
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma"],
    duration: "3+ years"
  },
  {
    id: 6,
    x: 300,
    y: 600,
    title: "Project Management",
    size: 120,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/Jira_%28Software%29_logo.svg",
    description: "Led cross-functional teams and managed multiple software development projects from conception to deployment. Experienced in Agile methodologies and stakeholder communication.",
    details: [
      "Managed 12+ software development projects",
      "Led teams of 3-8 developers and designers",
      "Implemented Agile/Scrum methodologies",
      "Delivered projects on time and within budget 95% of the time"
    ],
    technologies: ["Jira", "Confluence", "Slack", "Trello", "Asana"],
    duration: "2+ years"
  }
];

export const personalInfo = {
  name: "Mohannd Ahmed Zaghloul",
  titles: [
    "Frontend Engineer",
    "Full Stack Developer",
    "React Native Developer",
  ],
  subtitle: "Next.js • React • TypeScript",
  email: "mohanndzaghloul17@gmail.com",
  phone: "+20 114 149 8484",
  location: "Giza, Egypt",
  github: "https://github.com/mohnndZaghloul",
  linkedin: "https://www.linkedin.com/in/mohannd-zaghloul-6a3656406",
  summary:
    "Results-driven Full Stack JavaScript Developer with 3+ years of frontend and 2+ years of backend experience building modern, scalable web applications. Proficient in React, Next.js, and Node.js with a proven track record delivering full-featured platforms including e-commerce systems, CMS platforms, and real estate applications. Strong focus on clean architecture, performance optimization, and exceptional user experience. Adept at working independently on freelance projects and collaborating within cross-functional teams.",
};

export const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Delivered", value: "10+" },
  { label: "Happy Clients", value: "8+" },
  { label: "Apps Built", value: "5+" },
];

export const skills = {
  Frontend: [
    "Next.js",
    "React.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "ShadCN UI",
    "Framer Motion",
    "Bootstrap",
  ],
  "Mobile Development": ["React Native", "Expo", "React Navigation", "Reanimated", "Gesture Handler", "Lottie", "Expo Router", "AsyncStorage"],
  "State Management": ["Zustand", "Redux Toolkit", "Context API"],
  Backend: ["Node.js", "Express.js", "REST APIs", "Authentication & Authorization", "Webhooks", "Socket.io"],
  "Cloud & DevOps": [
    "Git",
    "GitHub",
    "Supabase",
    "Vercel",
    "Cloudinary",
    "Firebase",
    "Postman",
    "OpenCode",
    "Claude",
    "AI Agents",
  ],
  "Databases & ORMs": ["PostgreSQL", "MongoDB", "SQLite", "Prisma", "Mongoose"],
  "Soft Skills": [
    "Problem Solving",
    "Attention to Detail",
    "Fast Learner",
    "Self-Management",
    "Team Collaboration",
    "Adaptability",
    "Time Management",
    "Client Communication",
  ],
};

export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Dubisign",
    location: "Mansoura, Egypt",
    period: "Mar 2023 – Mar 2024",
    highlights: [
      "Developed and maintained 5+ responsive web applications and admin dashboards using React.js, Next.js, and Tailwind CSS.",
      "Led frontend development for a UAE real estate platform featuring multilingual support, 1,000+ property listings, advanced filtering, and responsive user experiences.",
      "Improved frontend performance through lazy loading, component optimization, and reusable UI architecture.",
      "Collaborated within a cross-functional team of designers and backend developers following Agile workflows using Git & GitHub.",
    ],
  },
  {
    id: 2,
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    location: "Remote",
    period: "Apr 2024 – Present",
    highlights: [
      "Delivered 7+ freelance projects independently from planning to deployment using Next.js, React, and Node.js on-time with 100% client satisfaction.",
      "Built a dynamic portfolio CMS with a Node.js/Express backend, enabling non-technical clients to manage content independently.",
      "Developed scalable UI systems with responsive layouts, animations, and reusable component structures.",
      "Integrated authentication systems, image management, and API-driven workflows across multiple projects.",
    ],
  },
];

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  period?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Full-Stack E-Commerce Platform",
    description:
      "Production-ready e-commerce platform with user and admin dashboards, role-based access control (Admin / User / Guest), Paymob payment gateway with webhooks, advanced product filtering, TanStack Table dashboards, Cloudinary image uploads, and password reset email workflows.",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Tailwind CSS",
      "ShadCN UI",
      "Cloudinary",
      "Paymob",
    ],
    liveUrl: "https://e-commerce-next-js-psi-taupe.vercel.app",
    githubUrl: "https://github.com/mohnndZaghloul/E-commerce-Next-JS",
    period: "Mar 2026 – Present",
  },
  {
    id: 2,
    title: "7 Continents UAE Real Estate Platform",
    description:
      "Multilingual real estate platform for property listings in the UAE featuring 1,000+ property listings, advanced search filters, and responsive user experiences.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://sevencontinentsuae.com/en",
    period: "Feb 2024",
  },
  {
    id: 3,
    title: "Darb Filmes Website",
    description:
      "Modern animated landing page for a media organization with smooth scroll animations and responsive layout.",
    tech: ["React", "Framer Motion"],
    liveUrl: "https://darb-filmes-mohannd.netlify.app",
    period: "Sep 2025",
  },
  {
    id: 4,
    title: "Simple Market Mobile App",
    description:
      "Cross-platform shopping application with product listing, shopping cart, and checkout flow using a clean mobile-first UI.",
    tech: ["React Native", "Expo", "Firebase", "Redux Toolkit"],
    githubUrl: "https://github.com/mohnndZaghloul/Simple-Market",
    period: "Oct 2023",
  },
  {
    id: 5,
    title: "Portfolio CMS System",
    description:
      "Fully customizable portfolio platform with a Node.js/Express CMS dashboard for non-technical clients to independently manage projects, skills, and bio.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Framer Motion"],
    githubUrl: "https://github.com/mohnndZaghloul/animation-portfolio",
    period: "Aug 2024",
  },
];

export const education = [
  {
    degree: "Bachelor's in Computer Engineering",
    school: "Mansoura University",
    details: "Faculty of Engineering, Computer Science & Design (CSD)",
    grade: "Very Good",
    period: "Sep 2018 – Jul 2023",
    highlight: "Graduation Project: Baby Monitor System — Grade A+",
  },
];

export const internships = [
  {
    role: "Front-End Developer Intern",
    organization: "ITI — Information Technology Institute",
    period: "Jul 2022 – Aug 2022",
    description:
      "Completed intensive training in modern frontend development covering HTML, CSS, JavaScript, and React fundamentals.",
  },
];

export const languages = [
  { language: "Arabic", level: "Native" },
  { language: "English", level: "Professional Technical Communication" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

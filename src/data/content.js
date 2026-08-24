

export const profile = {
  name: "DevSha",
  role: "Software Developer & Web Developer",
  location: "[YOUR CITY, COUNTRY]",
  email: "shalommike202@gmail.com",
  availability: "Open to opportunities",
  resumeUrl: "#", 
};

export const social = {
  github: "https://github.com/Shalom-crypto",
  linkedin: "https://linkedin.com/in/shalom-mike",
  whatsapp: "2349070148235",
  twitter: "",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Software Developer / Web Developer",
  headline: ["Building Digital", "Experiences", "With Code."],
  sub: "I'm a Software Developer and Web Developer focused on building fast, intelligent, scalable and beautifully engineered digital experiences.",
  ctaPrimary: { label: "View My Work", href: "#projects" },
  ctaSecondary: { label: "Let's Work Together", href: "#contact" },
};

// Lines typed into the hero's Signal panel, in order
export const heroCodeLines = [
  { text: "initializing session" },
  { text: "stack → react, javascript, python, php" },
  { text: "focus → frontend, backend, apis" },
  { text: "status → available for new work" },
];

export const about = {
  eyebrow: "About",
  headline: "More Than Code.",
  paragraphs: [
    "I like taking a vague idea and turning it into something people can actually click, use, and rely on. That's the part of software that keeps me curious, the gap between 'wouldn't it be nice if' and a working product.",
    "I work across the stack, React and JavaScript on the frontend, Python and PHP on the backend, and I care as much about how something feels to use as I do about how it's built. Clean code and thoughtful interfaces aren't separate goals to me, they're the same job.",
    "I'm early in my career, but I treat every project like it's going to be judged by someone who knows what good software looks like. I'm always curious about the next problem worth solving, and genuinely looking for the chance to prove that on a real team.",
  ],
  // Real numbers you gave — edit any of these directly as they change.
  stats: [
    { value: "4", suffix: "+", label: "Years Learning & Building" },
    { value: "20", suffix: "+", label: "Projects Shipped" },
    { value: "14", suffix: "+", label: "Technologies Used" },
  ],
};

export const skills = [
  { name: "JavaScript", desc: "Core language for everything I build on the web.", category: "Language" },
  { name: "React", desc: "Component-driven interfaces, hooks, and state architecture.", category: "Frontend" },
  { name: "Next.js", desc: "React framework for full-stack web applications and modern interfaces.", category: "Frontend" },
  { name: "Node.js", desc: "JavaScript runtime for backend services, APIs, and server-side applications.", category: "Backend" },
  { name: "Python", desc: "Scripting, automation, and backend logic.", category: "Language" },
  { name: "PHP", desc: "Server-side logic for dynamic, data-driven sites.", category: "Backend" },
  { name: "HTML", desc: "Semantic, accessible markup as a foundation.", category: "Frontend" },
  { name: "CSS", desc: "Layout systems, responsive design, motion.", category: "Frontend" },
  { name: "Git", desc: "Version control and collaborative workflows.", category: "Tooling" },
  { name: "APIs", desc: "Designing and integrating REST endpoints.", category: "Backend" },
  { name: "Responsive Design", desc: "Interfaces that hold up on any screen.", category: "Frontend" },
  { name: "Software Development", desc: "Thinking in systems, not just screens.", category: "Core" },
];

export const projects = [
  {
    id: "01",
    layout: "horizontal", 
    title: "Lost Oak Farms",
    tag: "E-Commerce Platform",
     image: "/projects/lost-oak-farms.png",
    description: "A full online store and booking platform for a family-owned farm business, selling handmade soaps, body butters, candles, and farm goods, with accounts, cart, checkout, and appointment booking for farm classes.",
    problem: "The farm needed to move beyond local, in-person sales to a real online storefront, with product listings, a working cart and checkout, customer accounts, and a booking system for their classes and services, all in one custom-built system.",
    role: "Sole developer",
    stack: ["PHP", "SQL", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://lostoakfarm.store/",
    githubUrl: "https://github.com/Shalom-crypto/farmdiary",
  },
  {
    id: "02",
    layout: "vertical", // editorial vertical layout
    title: "Suissemont Estates",
    tag: "Real Estate Platform",
    image: "/projects/suiss.png", 
    description: "A large-scale, premium real estate website built from scratch and modeled on Engel & Völkers Switzerland, with a full public site, property listings, an admin panel for managing them, and full English and German language support.",
    problem: "A real estate site that actually feels premium, not templated, with an editorial layout, a working multi-step contact wizard, an admin panel with property CRUD and image upload, and true bilingual support built in from the start.",
    role: "Sole developer",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    // Not hosted yet and not pushed to GitHub — set these once it's live:
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "03",
    layout: "split", // split-screen layout
    title: "[PROJECT THREE NAME]",
    tag: "Website",
    image: "", // e.g. "/projects/project-three.png"
    description: "[Short description of what this project does and who it's for.]",
    problem: "[The real problem this project solves.]",
    role: "[Your role]",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

// EXPERIENCE / JOURNEY placeholders
export const timeline = [
  {
    period: "2025 — Present",
    title: "Independent Software Developer",
    description:
      "Building modern web applications and turning ideas into practical, user-focused digital experiences.",
    tags: ["JavaScript", "React", "Next.js", "Node.js"],
  },
  {
    period: "2024 — 2025",
    title: "Growing into Full-Stack Development",
    description:
      "Expanded beyond frontend development by working with backend technologies, APIs, and server-side programming.",
    tags: ["Node.js", "Python", "PHP", "APIs"],
  },
  {
    period: "2023",
    title: "Started Web Development",
    description:
      "Started my software development journey by learning the fundamentals of web development and building my first websites.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];
export const principles = [
  {
    num: "01",
    title: "Understand",
    desc: "I start by understanding the problem, the people behind it, and what success should look like before writing a single line of code.",
  },
  {
    num: "02",
    title: "Build",
    desc: "I turn ideas into reliable, scalable software through thoughtful architecture, clean code, and a focus on solving the right problem.",
  },
  {
    num: "03",
    title: "Refine",
    desc: "I continuously improve performance, usability, accessibility, and design until every detail feels intentional and polished.",
  },
  {
    num: "04",
    title: "Deliver",
    desc: "I focus on shipping practical solutions that create real value—software that works well, feels great to use, and is built to grow.",
  },
];

export const services = [
  { title: "Web Development", desc: "Full websites built from the ground up, fast and maintainable." },
  { title: "Frontend Development", desc: "Interfaces that are as functional as they are polished." },
  { title: "React Applications", desc: "Component-based apps with clean, scalable state architecture." },
  { title: "Software Development", desc: "Custom logic and tools that solve a specific problem." },
  { title: "API Integration", desc: "Connecting your product to the services it needs to talk to." },
  { title: "Responsive Websites", desc: "One codebase, every screen size, no compromises." },
  { title: "Backend Development", desc: "Server-side systems that are reliable under real use." },
  { title: "Custom Digital Solutions", desc: "When off-the-shelf doesn't fit, I build what does." },
];

export const contact = {
  eyebrow: "Contact",
  headline: "Have an idea? Let's build it.",
  sub: "Whether you have a product idea, need a website, or want to build something from scratch, I'm always interested in solving interesting problems.",
  ctaPrimary: {
    label: "Start a Conversation",
    href: `mailto:shalommike202@gmail.com?subject=${encodeURIComponent(
      "Project Inquiry from Your Portfolio"
    )}`,
  },
  ctaSecondary: {
    label: "Message on WhatsApp",
    href: `https://wa.me/${social.whatsapp}?text=${encodeURIComponent(
      "Hi Shalom, I found your portfolio and I'd like to discuss a project with you."
    )}`,
  },
};



export const footer = {
  tagline: "Built with curiosity & code.",
};

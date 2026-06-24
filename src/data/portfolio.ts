export const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["PHP", "Laravel", "MySQL", "REST API", "Database Design"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "XAMPP", "Vercel", "Figma"],
  },
  {
    category: "Technical",
    items: [
      "Mobile Diagnostics",
      "Smartphone Repair",
      "Business Operations",
      "Content Marketing",
    ],
  },
];

export const projects = [
  {
    title: "PANAMACELL POS",
    type: "Business System",
    status: "Active Development",
    description:
      "A point-of-sale and service-management system built around real store operations: sales, repair orders, stock, payments, accounting journals, and role-based dashboards.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    highlights: [
      "Repair order workflow",
      "Stock and inventory ledger",
      "Automatic accounting journals",
      "Sales and profit reporting",
    ],
    accent: "from-emerald-400/25 via-emerald-400/5 to-transparent",
    codeUrl: "",
    demoUrl: "",
  },
  {
    title: "Thrift Store Website",
    type: "Web Application",
    status: "In Development",
    description:
      "A modern storefront concept for a curated thrift clothing business, covering the public catalog, product discovery, and internal store management.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    highlights: [
      "Responsive product catalog",
      "Clean editorial interface",
      "Store-management concept",
      "Vercel-ready deployment",
    ],
    accent: "from-sky-400/25 via-sky-400/5 to-transparent",
    codeUrl: "",
    demoUrl: "",
  },
];

export const experiences = [
  {
    role: "Mobile Device Technician & System Developer",
    company: "PANAMACELL",
    period: "Present",
    description:
      "Handle smartphone diagnostics and repairs, support store operations, and develop a web-based POS and repair-management system based on actual business workflows.",
  },
  {
    role: "D3 Management Informatics Student",
    company: "Politeknik Negeri Malang — PSDKU Kediri",
    period: "2025 — Present",
    description:
      "Study software development, databases, information-system analysis, algorithms, web programming, and operating-system fundamentals.",
  },
];

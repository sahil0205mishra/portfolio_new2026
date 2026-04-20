"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

interface Project {
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  github: string;
  isFeatured?: boolean;
  gradient: string;
  icon: string;
}

const projects: Project[] = [
  {
    title: "AI-Powered Job Portal",
    description:
      "Full-stack SaaS platform with AI-driven resume parsing, ATS scoring, intelligent job matching, and mock interview system. Built with microservices architecture.",
    techStack: [
      "React",
      "Node.js",
      "PostgreSQL",
      "FastAPI",
      "NLP",
      "Docker",
    ],
    features: ["50+ APIs", "JWT Auth", "RBAC", "CI/CD", "Resume Parser"],
    github: "https://github.com/sahil0205mishra/ai-job-portal",
    isFeatured: true,
    gradient: "from-primary via-secondary to-accent",
    icon: "🤖",
  },
  {
    title: "Smart Event Registration",
    description:
      "Cross-platform mobile application with QR-based entry validation, real-time analytics dashboard, and automated notification system.",
    techStack: ["Flutter", "Firebase", "JWT", "Cloud Functions"],
    features: [
      "QR Validation",
      "Real-time Analytics",
      "Push Notifications",
    ],
    github: "https://github.com/sahil0205mishra/Netflix_clone",
    gradient: "from-secondary to-accent",
    icon: "📱",
  },
  {
    title: "Real Estate Management",
    description:
      "Enterprise web application with role-based login system, property listing management, admin dashboard, and comprehensive analytics.",
    techStack: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
    features: ["RBAC Login", "Property Listings", "Admin Dashboard"],
    github: "https://github.com/sahil0205mishra/RealEstate-PHP",
    gradient: "from-accent to-primary",
    icon: "🏠",
  },
  {
    title: "AI Content Generator",
    description:
      "Modern frontend application with Gemini-ready AI architecture, featuring sleek UI components and real-time content generation capabilities.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Gemini API"],
    features: ["AI Generation", "Modern UI", "Real-time Preview"],
    github: "https://github.com/sahil0205mishra/ai-content-generator",
    gradient: "from-primary to-secondary",
    icon: "✨",
  },
  {
    title: "Attendance Management System",
    description:
      "Desktop application with complete CRUD operations, automated report generation, and student analytics dashboard.",
    techStack: ["Java", "Swing", "MySQL"],
    features: ["CRUD Operations", "Report Generation", "Analytics"],
    github: "https://github.com/sahil0205mishra/Apartment-Management-System",
    gradient: "from-secondary to-primary",
    icon: "📋",
  },
  {
    title: "Internet Banking System",
    description:
      "Secure transaction processing system with ACID-compliant database operations, multi-factor authentication, and real-time balance tracking.",
    techStack: ["Java", "MySQL", "JDBC"],
    features: ["ACID Transactions", "Authentication", "Balance Tracking"],
    github: "https://github.com/sahil0205mishra/InternetBanking-PHP",
    gradient: "from-accent to-secondary",
    icon: "🏦",
  },
];

const filters = ["All", "Full Stack", "AI/ML", "Mobile", "Desktop"];

function getProjectCategory(title: string): string[] {
  const map: Record<string, string[]> = {
    "AI-Powered Job Portal": ["Full Stack", "AI/ML"],
    "Smart Event Registration": ["Mobile", "Full Stack"],
    "Real Estate Management": ["Full Stack"],
    "AI Content Generator": ["Full Stack", "AI/ML"],
    "Attendance Management System": ["Desktop"],
    "Internet Banking System": ["Desktop", "Full Stack"],
  };
  return map[title] || [];
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) =>
          getProjectCategory(p.title).includes(activeFilter)
        );

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-divider" />

      <div ref={ref} className="max-w-6xl mx-auto px-6 pt-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-primary tracking-widest uppercase">
            My Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Featured{" "}
            <span className="gradient-text-static">Projects</span>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            A selection of projects showcasing full-stack development,
            AI integration, and cloud-native architecture
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "glass text-muted hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className={`group relative glass rounded-2xl overflow-hidden card-hover ${
                project.isFeatured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Top gradient bar */}
              <div
                className={`h-1 w-full bg-gradient-to-r ${project.gradient}`}
              />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{project.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      {project.isFeatured && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary mt-1">
                          <svg
                            className="w-3 h-3"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          Featured Project
                        </span>
                      )}
                    </div>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-surface-light transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <svg
                      className="w-5 h-5 text-muted group-hover:text-foreground transition-colors"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>

                {/* Description */}
                <p className="text-muted text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-surface-light text-muted text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-[0.03]`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

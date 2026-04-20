"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

interface Skill {
  name: string;
  icon: string;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "💻",
    skills: [
      { name: "C", icon: "🔵", color: "#3b82f6" },
      { name: "C++", icon: "🟣", color: "#7c3aed" },
      { name: "Java", icon: "☕", color: "#f59e0b" },
      { name: "Python", icon: "🐍", color: "#10b981" },
      { name: "SQL", icon: "🗃️", color: "#06b6d4" },
    ],
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React", icon: "⚛️", color: "#60a5fa" },
      { name: "Next.js", icon: "▲", color: "#e2e8f0" },
      { name: "Flutter", icon: "📱", color: "#06b6d4" },
      { name: "Tailwind", icon: "🎯", color: "#38bdf8" },
      { name: "HTML/CSS", icon: "🌐", color: "#f97316" },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", icon: "🟢", color: "#22c55e" },
      { name: "FastAPI", icon: "⚡", color: "#10b981" },
      { name: "Express", icon: "🚂", color: "#94a3b8" },
      { name: "REST APIs", icon: "🔌", color: "#8b5cf6" },
      { name: "JWT Auth", icon: "🔐", color: "#f59e0b" },
    ],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      { name: "PostgreSQL", icon: "🐘", color: "#3b82f6" },
      { name: "MySQL", icon: "🐬", color: "#06b6d4" },
      { name: "Firestore", icon: "🔥", color: "#f59e0b" },
      { name: "MongoDB", icon: "🍃", color: "#22c55e" },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "🛠️",
    skills: [
      { name: "Docker", icon: "🐳", color: "#3b82f6" },
      { name: "Git", icon: "📦", color: "#f97316" },
      { name: "Firebase", icon: "🔥", color: "#f59e0b" },
      { name: "Vercel", icon: "▲", color: "#e2e8f0" },
      { name: "CI/CD", icon: "🔄", color: "#8b5cf6" },
    ],
  },
  {
    title: "AI / ML",
    icon: "🧠",
    skills: [
      { name: "NLP", icon: "📝", color: "#7c3aed" },
      { name: "Data Science", icon: "📊", color: "#3b82f6" },
      { name: "TensorFlow", icon: "🧮", color: "#f59e0b" },
      { name: "Cloud AI", icon: "☁️", color: "#06b6d4" },
    ],
  },
];

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-divider" />

      <div ref={ref} className="max-w-6xl mx-auto px-6 pt-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary tracking-widest uppercase">
            My Skills
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Technologies I{" "}
            <span className="gradient-text-static">work with</span>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            A diverse toolkit spanning full-stack development, AI/ML,
            cloud computing, and DevOps
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + catIdx * 0.1 }}
              className="glass rounded-2xl p-6 card-hover gradient-border"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-light/50 border border-border-light/30 cursor-default transition-all duration-300"
                    style={{
                      borderColor:
                        hoveredSkill === skill.name
                          ? skill.color + "60"
                          : undefined,
                      boxShadow:
                        hoveredSkill === skill.name
                          ? `0 0 20px ${skill.color}15`
                          : undefined,
                    }}
                  >
                    <span className="text-sm">{skill.icon}</span>
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

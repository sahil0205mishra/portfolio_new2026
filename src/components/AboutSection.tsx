"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  {
    icon: "🎓",
    title: "B.Tech CSE",
    desc: "SRM IST • CGPA 9.1",
  },
  {
    icon: "☁️",
    title: "AWS Certified",
    desc: "Cloud + AI Practitioner",
  },
  {
    icon: "🤖",
    title: "SAP Certified",
    desc: "Generative AI Developer",
  },
  {
    icon: "🏗️",
    title: "Full Stack",
    desc: "5+ Production Projects",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 sm:py-32">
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
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Passionate about{" "}
            <span className="gradient-text-static">building the future</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted leading-relaxed">
              I am a B.Tech Computer Science student at{" "}
              <span className="text-foreground font-medium">
                SRM Institute of Science & Technology
              </span>{" "}
              with a strong foundation in software engineering, data structures,
              and system design.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              I specialize in building{" "}
              <span className="text-foreground font-medium">
                full-stack applications
              </span>{" "}
              and integrating{" "}
              <span className="text-foreground font-medium">AI solutions</span>{" "}
              into real-world systems. I&apos;ve developed multiple scalable
              projects including AI-powered SaaS platforms, cloud-based mobile
              systems, and enterprise-level applications.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              With certifications from{" "}
              <span className="text-primary font-medium">AWS</span>,{" "}
              <span className="text-secondary font-medium">SAP</span>, and{" "}
              <span className="text-accent font-medium">Oracle</span>, I bring
              both theoretical knowledge and practical expertise in modern
              technologies.
            </p>

            {/* Resume download */}
            <div className="pt-4">
              <a
                href="mailto:sahil0205mishra@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-primary font-medium hover:bg-primary/10 transition-all duration-300 gradient-border"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Get In Touch
              </a>
            </div>
          </motion.div>

          {/* Right — Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="glass rounded-2xl p-5 card-hover gradient-border"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-foreground font-semibold text-lg">
                  {item.title}
                </h3>
                <p className="text-muted text-sm mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

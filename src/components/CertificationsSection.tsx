"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Certification {
  title: string;
  issuer: string;
  score?: string;
  icon: string;
  color: string;
  year: string;
}

const certifications: Certification[] = [
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    score: "Score: 880",
    icon: "🏆",
    color: "#f59e0b",
    year: "2026",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    score: "Score: 781",
    icon: "☁️",
    color: "#f59e0b",
    year: "2026",
  },
  {
    title: "SAP Generative AI Developer",
    issuer: "SAP",
    icon: "🤖",
    color: "#3b82f6",
    year: "2026",
  },
  {
    title: "OCI Data Science Professional",
    issuer: "Oracle",
    icon: "📊",
    color: "#ef4444",
    year: "2025",
  },
  {
    title: "OCI Foundations Associate",
    issuer: "Oracle",
    icon: "🔮",
    color: "#ef4444",
    year: "2024",
  },
  {
    title: "Oracle ERP Process Essentials",
    issuer: "Oracle",
    icon: "⚙️",
    color: "#ef4444",
    year: "2025",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco",
    icon: "🌐",
    color: "#06b6d4",
    year: "2025",
  },
  {
    title: "Advanced Machine Learning",
    issuer: "Andrew Ng • Coursera",
    icon: "🧠",
    color: "#7c3aed",
    year: "2024",
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    icon: "☕",
    color: "#22c55e",
    year: "2024",
  },
  {
    title: "C Programming",
    issuer: "Coursera",
    icon: "💻",
    color: "#3b82f6",
    year: "2024",
  },
  {
    title: "C++20 Masterclass: Fundamentals to Advanced",
    issuer: "Udemy",
    icon: "⚡",
    color: "#a855f7",
    year: "2024",
  },
  {
    title: "Smart India Hackathon",
    issuer: "Government of India",
    icon: "🏅",
    color: "#f97316",
    year: "2024",
  },
  {
    title: "Alteryx Designer Core Certified",
    issuer: "Alteryx",
    icon: "📈",
    color: "#0ea5e9",
    year: "2025",
  },
];

export default function CertificationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="relative py-24 sm:py-32">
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
            Certifications
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Professional{" "}
            <span className="gradient-text-static">Certifications</span>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Industry-recognized certifications from top technology companies
          </p>
        </motion.div>

        {/* Certification Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
              className="group glass rounded-2xl p-5 card-hover relative overflow-hidden"
            >
              {/* Left accent line */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl transition-all duration-300 group-hover:w-1"
                style={{ background: cert.color }}
              />

              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: cert.color + "15" }}
                >
                  {cert.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted mt-1">{cert.issuer}</p>
                  <div className="flex items-center gap-2 mt-2">
                    {cert.score && (
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-md"
                        style={{
                          background: cert.color + "15",
                          color: cert.color,
                        }}
                      >
                        {cert.score}
                      </span>
                    )}
                    <span className="text-xs text-muted">{cert.year}</span>
                  </div>
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{
                  boxShadow: `inset 0 0 30px ${cert.color}08, 0 0 30px ${cert.color}05`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Achievements highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-16 glass rounded-2xl p-8 gradient-border"
        >
          <h3 className="text-xl font-bold text-foreground text-center mb-8">
            Key Achievements
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "☁️",
                title: "AWS Certified",
                desc: "Cloud + AI Practitioner",
                color: "#f59e0b",
              },
              {
                icon: "🤖",
                title: "SAP Certified",
                desc: "Generative AI Developer",
                color: "#3b82f6",
              },
              {
                icon: "🚀",
                title: "Built SaaS Platform",
                desc: "50+ APIs, Full CI/CD",
                color: "#7c3aed",
              },
              {
                icon: "💡",
                title: "Strong Fundamentals",
                desc: "DSA, OOP, DBMS, SD",
                color: "#06b6d4",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3"
                  style={{ background: item.color + "15" }}
                >
                  {item.icon}
                </div>
                <h4 className="font-semibold text-foreground">
                  {item.title}
                </h4>
                <p className="text-sm text-muted mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

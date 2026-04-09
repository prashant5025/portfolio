"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const skillCategories = [
  {
    title: "Frontend",
    color: "#818cf8",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "TypeScript", level: 88 },
    ],
  },
  {
    title: "Backend",
    color: "#ec4899",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "FastAPI", level: 85 },
      { name: "Python", level: 95 },
      { name: "REST/GraphQL", level: 88 },
    ],
  },
  {
    title: "AI / ML",
    color: "#06b6d4",
    skills: [
      { name: "TensorFlow", level: 90 },
      { name: "Scikit-learn", level: 88 },
      { name: "LLMs / NLP", level: 93 },
      { name: "Prompt Engineering", level: 95 },
    ],
  },
  {
    title: "Infrastructure",
    color: "#f59e0b",
    skills: [
      { name: "AWS", level: 85 },
      { name: "GCP", level: 80 },
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 85 },
    ],
  },
];

// Animated skill bar component
function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted font-mono">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-border/50 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-wider uppercase">
            Tech Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-8"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <h3 className="text-lg font-bold">{cat.title}</h3>
              </div>

              {/* Skill Bars */}
              <div className="space-y-5">
                {cat.skills.map((skill, j) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    delay={j * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Tech Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted mb-6">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Docker", "Kubernetes", "Redis", "Git", "CI/CD",
              "Keras", "PyTorch", "Pandas", "NumPy", "Hugging Face",
              "Linux", "Nginx", "Firebase", "Vercel",
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 rounded-xl glass text-sm font-medium text-muted hover:text-accent transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

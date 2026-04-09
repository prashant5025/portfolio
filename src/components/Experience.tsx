"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const experiences = [
  {
    title: "Machine Learning AI Trainer",
    company: "Alignerr",
    period: "2024 – Present",
    description:
      "Training and evaluating large language models to push the boundaries of AI capabilities. Building sophisticated prompt systems, evaluation frameworks, and conducting in-depth failure analysis to improve model performance.",
    highlights: [
      "Trained and fine-tuned state-of-the-art LLMs",
      "Designed prompt engineering systems for evaluation",
      "Built comprehensive failure analysis frameworks",
      "Developed evaluation metrics for model quality",
    ],
    color: "#818cf8",
  },
  {
    title: "Team Lead – Machine Learning",
    company: "Zomato",
    period: "2022 – 2024",
    description:
      "Led a team of ML engineers building intelligent systems that powered personalized food recommendations for millions of users. Designed and deployed production-grade ML models at scale.",
    highlights: [
      "Built deep learning recommendation systems",
      "Developed NLP models for sentiment & intent detection",
      "Created demand forecasting with LSTM & Prophet",
      "Led a team of ML engineers to production success",
    ],
    color: "#ec4899",
  },
  {
    title: "Senior Software Engineer",
    company: "Amantya Technologies",
    period: "2020 – 2022",
    description:
      "Architected and built scalable backend systems while conducting ML research in satellite image segmentation. Bridged the gap between traditional engineering and cutting-edge AI research.",
    highlights: [
      "Designed highly scalable backend architectures",
      "Conducted ML research in satellite image segmentation",
      "Built distributed systems handling high traffic loads",
      "Mentored junior engineers in best practices",
    ],
    color: "#06b6d4",
  },
];

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-wider uppercase">
            Career Path
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Professional <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border transform md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-16 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full border-4 border-background transform -translate-x-1.5 md:-translate-x-2 z-10"
                style={{ backgroundColor: exp.color }}
              />

              {/* Content Card */}
              <div className={`ml-8 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="glass rounded-2xl p-8 glow-hover"
                >
                  {/* Period Badge */}
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-4"
                    style={{ backgroundColor: exp.color }}
                  >
                    {exp.period}
                  </span>

                  <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                  <p className="text-accent font-medium mb-4">@ {exp.company}</p>
                  <p className="text-muted text-sm leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.1 + 0.3 }}
                        className="flex items-start gap-3 text-sm text-muted"
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: exp.color }}
                        />
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Spacer for the other side */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

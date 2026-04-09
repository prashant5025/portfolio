"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "500+", label: "LeetCode Problems" },
  { value: "4*", label: "CodeChef Rating" },
  { value: "10K+", label: "Lines of ML Code" },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-wider uppercase">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Building the Future with{" "}
            <span className="gradient-text">Code & AI</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted leading-relaxed">
              I&apos;m a full-stack engineer who lives at the intersection of
              <span className="text-foreground font-medium"> software engineering</span> and
              <span className="text-foreground font-medium"> artificial intelligence</span>.
              My journey started with a deep curiosity for how systems work — and evolved
              into a passion for building intelligent, scalable platforms.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              From leading machine learning teams at
              <span className="text-foreground font-medium"> Zomato</span> to training
              next-generation LLMs at
              <span className="text-foreground font-medium"> Alignerr</span>, I&apos;ve
              consistently pushed the boundaries of what&apos;s possible with technology.
              I specialize in building systems that think, learn, and scale.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me solving algorithmic
              challenges, researching new AI architectures, or exploring the latest
              in prompt engineering and LLM evaluation frameworks.
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 pt-4">
              {["React", "Next.js", "Python", "TensorFlow", "AWS", "LLMs"].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="px-3 py-1 rounded-full glass text-sm font-medium text-accent"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass rounded-2xl p-6 text-center glow-hover"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

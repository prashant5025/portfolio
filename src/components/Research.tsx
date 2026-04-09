"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const features = [
  {
    title: "Multi-Step Reasoning",
    description: "Evaluates LLM performance across 10,000+ sequential reasoning steps, testing long-range coherence and logical consistency.",
    icon: "🧠",
  },
  {
    title: "RL-Based Q-Learning",
    description: "Integrates reinforcement learning with Q-learning to dynamically optimize evaluation trajectories and scoring strategies.",
    icon: "🎯",
  },
  {
    title: "Hierarchical Memory Compression",
    description: "Novel memory architecture that compresses context hierarchically, enabling efficient processing of ultra-long evaluation sequences.",
    icon: "🗜️",
  },
  {
    title: "Tree-of-Thought Planning",
    description: "Implements branching thought processes allowing LLMs to explore multiple reasoning paths simultaneously before convergence.",
    icon: "🌳",
  },
];

export default function Research() {
  return (
    <SectionWrapper id="research">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-wider uppercase">
            Research
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Pushing the <span className="gradient-text">Boundaries</span>
          </h2>
        </motion.div>

        {/* Main Research Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-12 mb-12"
        >
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left: Info */}
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                Active Research
              </div>
              <h3 className="text-3xl md:text-4xl font-bold">
                BusinessHorizonENV
              </h3>
              <p className="text-lg text-muted leading-relaxed">
                A groundbreaking long-horizon LLM evaluation framework designed to
                test language models far beyond conventional benchmarks. This framework
                pushes models through complex, multi-step business reasoning scenarios
                that mirror real-world decision-making complexity.
              </p>
              <p className="text-muted leading-relaxed">
                Unlike traditional evaluation benchmarks that test isolated capabilities,
                BusinessHorizonENV creates interconnected reasoning chains requiring
                models to maintain context, apply learned strategies, and demonstrate
                genuine understanding across thousands of sequential steps.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-8 pt-4">
                {[
                  { value: "10K+", label: "Reasoning Steps" },
                  { value: "4", label: "Core Modules" },
                  { value: "Novel", label: "Architecture" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold gradient-text">{s.value}</div>
                    <div className="text-xs text-muted mt-1">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* GitHub Repo Button */}
              <motion.a
                href="https://github.com/prashant5025/long_horizon_reasoning_environments"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </motion.a>
            </div>

            {/* Right: Feature Cards */}
            <div className="lg:w-1/2 grid sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="glass rounded-xl p-5 flex flex-col"
                >
                  <span className="text-2xl mb-3">{f.icon}</span>
                  <h4 className="font-semibold text-sm mb-2">{f.title}</h4>
                  <p className="text-xs text-muted leading-relaxed">{f.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

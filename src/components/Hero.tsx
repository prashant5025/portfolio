"use client";

import { motion } from "framer-motion";

const roles = ["Full Stack Engineer", "AI/ML Engineer", "System Designer", "Problem Solver"];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient Orbs */}
      <div className="bg-orb w-[500px] h-[500px] bg-indigo-500 top-[-10%] left-[-10%]" />
      <div className="bg-orb w-[400px] h-[400px] bg-pink-500 bottom-[-5%] right-[-5%] animation-delay-2000" style={{ animationDelay: "7s" }} />
      <div className="bg-orb w-[300px] h-[300px] bg-violet-500 top-[40%] right-[20%]" style={{ animationDelay: "14s" }} />

      <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-muted">
            Welcome to my portfolio
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          {"Hi, I'm "}
          <span className="gradient-text">Prashant Singh</span>
        </motion.h1>

        {/* Animated Roles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mb-8 h-10 overflow-hidden"
        >
          <motion.div
            animate={{ y: [0, -40, -80, -120, 0] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.25, 0.5, 0.75, 1],
            }}
            className="flex flex-col"
          >
            {roles.map((role) => (
              <span
                key={role}
                className="h-10 flex items-center justify-center text-xl md:text-2xl font-medium text-muted"
              >
                {role}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="max-w-2xl mx-auto text-lg text-muted mb-12 leading-relaxed"
        >
          Building scalable systems, LLM applications, and AI-driven platforms
          with 5+ years of crafting elegant solutions to complex problems.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-xl bg-accent text-white font-semibold text-lg shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.button>
          <motion.button
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 rounded-xl glass font-semibold text-lg hover:bg-surface-hover transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-muted/40 flex items-start justify-center p-1.5"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-accent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

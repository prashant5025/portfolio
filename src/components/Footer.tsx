"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <span className="text-lg font-bold gradient-text">PS</span>
          <span className="text-sm text-muted">
            &copy; 2025 Prashant Singh. All rights reserved.
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-muted"
        >
          Built with{" "}
          <span className="text-accent">Next.js</span>,{" "}
          <span className="text-accent">Tailwind CSS</span> &{" "}
          <span className="text-accent">Framer Motion</span>
        </motion.p>
      </div>
    </footer>
  );
}

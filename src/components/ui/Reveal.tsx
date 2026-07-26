"use client";

import { motion } from "framer-motion";

/**
 * Wraps children in a fade-up-on-scroll animation. Used
 * throughout the page so new content (edited in /src/data)
 * automatically gets the same entrance animation — you never
 * need to add animation code yourself when editing content.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

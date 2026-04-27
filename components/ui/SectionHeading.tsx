"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

const wordVariants = {
  hidden: { opacity: 0, y: 24, rotateX: -20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  const words = title.split(" ");

  return (
    <div className="text-center mb-16">
      {/* Label */}
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.1em" }}
        whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-xs uppercase mb-4"
        style={{ color: "var(--color-gold)", fontFamily: "var(--font-body)" }}
      >
        {label}
      </motion.p>

      {/* Title — word by word */}
      <h2
        className="text-4xl md:text-5xl font-bold mb-4 leading-tight overflow-hidden"
        style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)", perspective: "600px" }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={wordVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="inline-block mr-[0.25em]"
          >
            {word}
          </motion.span>
        ))}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: words.length * 0.08 + 0.1 }}
          className="text-lg max-w-2xl mx-auto"
          style={{ color: "var(--color-muted)" }}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Gold divider with shimmer */}
      <motion.div
        className="relative w-16 h-px mx-auto mt-6 overflow-hidden"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: words.length * 0.08 + 0.2 }}
        style={{ backgroundColor: "var(--color-gold)", transformOrigin: "left" }}
      >
        <motion.div
          className="absolute inset-y-0 w-8"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)",
          }}
        />
      </motion.div>
    </div>
  );
}

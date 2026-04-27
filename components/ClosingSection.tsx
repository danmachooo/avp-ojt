"use client";

import { motion } from "framer-motion";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { logos } from "@/constants/logos";
import { Heart } from "lucide-react";

const thankYouTo = [
  { name: "Microgenesis Business System", role: "For opening your doors to us" },
  { name: "DISD Department", role: "For guiding us through real work" },
  { name: "Our Supervisors & Mentors", role: "For your time, patience, and wisdom" },
  { name: "Our Fellow Interns", role: "For every shared moment and motivation" },
  { name: "Our School", role: "For preparing us to take this step" },
];

export default function ClosingSection() {
  return (
    <section
      className="relative py-32 px-6 md:px-16 text-center overflow-hidden"
      style={{ backgroundColor: "var(--color-surface)" }}
      id="closing"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-8 mb-16"
        >
          {[logos.school, logos.company, logos.department].map((src, i) => (
            <div
              key={i}
              className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden flex items-center justify-center"
              style={{
                backgroundColor: "var(--color-surface-2)",
                border: "1px solid var(--color-border)",
              }}
            >
              <PlaceholderImage src={src} alt="Logo" variant="generic" className="object-contain p-2" />
            </div>
          ))}
        </motion.div>

        {/* Thank-you heading */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-xs tracking-[0.4em] uppercase mb-4"
          style={{ color: "var(--color-gold)" }}
        >
          With Gratitude
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold mb-12"
          style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)" }}
        >
          Thank You
        </motion.h2>

        {/* Thank-you list */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col gap-6 mb-16"
        >
          {thankYouTo.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <p className="font-semibold" style={{ color: "var(--color-text)" }}>
                {item.name}
              </p>
              <p className="text-sm" style={{ color: "var(--color-muted)" }}>
                {item.role}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          className="w-16 h-px mx-auto mb-16"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ backgroundColor: "var(--color-gold)" }}
        />

        {/* Closing quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="text-xl md:text-2xl font-medium leading-relaxed italic mb-8"
          style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)" }}
        >
          &ldquo;This was not just our OJT.
          <br />
          This was the beginning of our professional journey.&rdquo;
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex items-center justify-center gap-2 text-sm"
          style={{ color: "var(--color-muted)" }}
        >
          <Heart size={14} style={{ color: "var(--color-gold)" }} />
          <span>John Paul &nbsp;&middot;&nbsp; Ian &nbsp;&middot;&nbsp; Tristan</span>
          <Heart size={14} style={{ color: "var(--color-gold)" }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-4 text-xs tracking-widest"
          style={{ color: "rgba(138,143,168,0.5)" }}
        >
          February 4 – April 29 &nbsp;·&nbsp; Microgenesis Business System
        </motion.p>
      </div>
    </section>
  );
}

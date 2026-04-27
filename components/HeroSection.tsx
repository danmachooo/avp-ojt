"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { logos } from "@/constants/logos";

interface HeroSectionProps {
  onStart: () => void;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

export default function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      style={{ backgroundColor: "var(--color-navy)" }}
    >
      {/* Cinematic background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--color-navy))",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl w-full"
      >
        {/* Logos row */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-8 mb-16"
        >
          {[logos.school, logos.company, logos.department].map((src, i) => (
            <div
              key={i}
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}
            >
              <PlaceholderImage
                src={src}
                alt="Logo"
                variant="generic"
                className="object-contain p-2"
              />
            </div>
          ))}
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          variants={item}
          className="text-xs tracking-[0.4em] uppercase mb-6"
          style={{ color: "var(--color-gold)", fontFamily: "var(--font-body)" }}
        >
          Microgenesis Business System &nbsp;|&nbsp; DISD
        </motion.p>

        {/* Main title */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
          style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)" }}
        >
          Our OJT Journey
        </motion.h1>

        {/* Date */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl mb-12"
          style={{ color: "var(--color-muted)" }}
        >
          February 4 &ndash; April 29
        </motion.p>

        {/* Gold divider */}
        <motion.div
          variants={item}
          className="w-24 h-px mx-auto mb-12"
          style={{ backgroundColor: "var(--color-gold)" }}
        />

        {/* Start button */}
        <motion.div variants={item}>
          <button 
            onClick={() => {
              if(document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen().catch(() => {})
              }
              onStart();
              setTimeout(() => {
                document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
              }, 300);
            }}
            className="group inline-flex items-center gap-3 px-10 py-4 rounded-full text-sm tracking-widest uppercase font-medium transition-all duration-300 cursor-pointer"            style={{
              backgroundColor: "var(--color-gold)",
              color: "var(--color-navy)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--color-gold-light)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--color-gold)";
            }}
          >
            <Play size={16} className="transition-transform group-hover:scale-110" />
            Start Presentation
          </button>
        </motion.div>

        {/* Members */}
        <motion.p
          variants={item}
          className="mt-16 text-sm tracking-widest"
          style={{ color: "var(--color-muted)" }}
        >
          John Paul Mayordo &nbsp;&middot;&nbsp; Ian Sandoval &nbsp;&middot;&nbsp; Tristan Montillana
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="w-px h-16"
          style={{ backgroundColor: "var(--color-gold)", opacity: 0.5 }}
          animate={{ scaleY: [0, 1, 0], transformOrigin: "top" }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

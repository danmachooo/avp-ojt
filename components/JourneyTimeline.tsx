"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { journeyItems } from "@/constants/journey";

export default function JourneyTimeline() {
  return (
    <section
      className="py-24 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-navy)" }}
      id="journey"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="The Journey"
          title="From Day One to the Last"
          subtitle="Eight phases. Three people. One unforgettable internship."
        />

        <div className="relative">
          {/* Center vertical line — draws itself on scroll */}
          <motion.div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ backgroundColor: "var(--color-border)", transformOrigin: "top" }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: "easeOut" as const }}
          />

          <div className="flex flex-col gap-16">
            {journeyItems.map((entry, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`relative flex flex-col md:flex-row items-start gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Card */}
                  <div className="flex-1 rounded-2xl p-6 md:p-8"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      border: "1px solid var(--color-border)",
                    }}>
                    <p
                      className="text-xs tracking-[0.25em] uppercase mb-2"
                      style={{ color: "var(--color-gold)" }}
                    >
                      {entry.date}
                    </p>
                    <h3
                      className="text-xl md:text-2xl font-bold mb-3"
                      style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)" }}
                    >
                      {entry.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                      {entry.description}
                    </p>

                    {entry.image && (
                      <div
                        className="relative mt-5 rounded-lg overflow-hidden aspect-video"
                        style={{ backgroundColor: "var(--color-surface-2)" }}
                      >
                        <PlaceholderImage
                          src={entry.image}
                          alt={entry.title}
                          variant="generic"
                        />
                      </div>
                    )}
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex items-start justify-center w-10 pt-8 shrink-0">
                    <div
                      className="w-4 h-4 rounded-full border-2"
                      style={{
                        backgroundColor: "var(--color-navy)",
                        borderColor: "var(--color-gold)",
                        boxShadow: "0 0 10px rgba(201,168,76,0.4)",
                      }}
                    />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

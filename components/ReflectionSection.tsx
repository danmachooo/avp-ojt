"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const reflection = [
  {
    heading: "Growth",
    body: "Three months ago, we arrived as students. We leave as professionals — not fully formed, but fundamentally changed. The gap between knowing how to write code and knowing how to deliver software is wide, and this internship showed us exactly where that gap was.",
  },
  {
    heading: "Real-World Development",
    body: "Classroom projects are forgiving. Production systems are not. We learned to work within constraints — timelines, codebases we did not write, requirements that changed. That discipline — to deliver under real conditions — is something no course could have taught us.",
  },
  {
    heading: "Teamwork",
    body: "We were three individuals with different strengths. John Paul's eye for UI, Ian's comfort working across the stack, Tristan's command of mobile — these were not redundancies. They were the reason we could cover three projects at once. We learned to trust each other.",
  },
  {
    heading: "Communication",
    body: "Good code poorly communicated is still a problem. We learned how to ask the right questions, give progress updates, flag blockers early, and document our work for the people who would come after us. Communication is a professional skill as much as any technical one.",
  },
  {
    heading: "Discipline",
    body: "Showing up is easy. Showing up consistently, with focus, when a problem is hard and the answer is unclear — that is discipline. Microgenesis Business System held us to a standard. We are better for it.",
  },
  {
    heading: "Career Readiness",
    body: "We entered this OJT asking whether we were ready for the industry. We leave it having answered that question through action. We are not finished learning — no professional ever is. But we are ready to begin.",
  },
];

export default function ReflectionSection() {
  return (
    <section
      className="py-24 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-surface)" }}
      id="reflection"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Looking Back"
          title="What This Journey Taught Us"
          subtitle="A reflection on three months of growth."
        />

        <div className="flex flex-col gap-12">
          {reflection.map((block, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
              className="flex gap-6 items-start"
            >
              <div
                className="w-1 rounded-full shrink-0 mt-1"
                style={{ backgroundColor: "var(--color-gold)", height: "2.5rem" }}
              />
              <div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)" }}
                >
                  {block.heading}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                  {block.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

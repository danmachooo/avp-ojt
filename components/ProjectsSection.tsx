"use client";

import { useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { projects } from "@/constants/projects";

function TiltScreenshot({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 22 });
  const y = useSpring(rawY, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 900 }}
      className="relative flex-1 w-full rounded-2xl overflow-hidden aspect-video"
    >
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
        }}
      >
        <PlaceholderImage src={src} alt={alt} variant="project" />
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      className="py-24 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-navy)" }}
      id="projects"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Our Work"
          title="The Projects We Built"
          subtitle="Real systems. Real users. Real impact."
        />

        <div className="flex flex-col gap-16">
          {projects.map((project, i) => {
            const isReversed = i % 2 !== 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: "easeOut" as const }}
                className={`flex flex-col ${
                  isReversed ? "md:flex-row-reverse" : "md:flex-row"
                } gap-10 items-center`}
              >
                <TiltScreenshot src={project.screenshot} alt={project.title} />

                {/* Details */}
                <div className="flex-1 flex flex-col gap-4">
                  <p
                    className="text-xs tracking-[0.3em] uppercase"
                    style={{ color: "var(--color-gold)" }}
                  >
                    {project.subtitle}
                  </p>
                  <h3
                    className="text-2xl md:text-3xl font-bold"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                    {project.description}
                  </p>

                  {/* Tech stack badges — staggered entrance */}
                  <motion.div
                    className="flex flex-wrap gap-2 mt-2"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={{
                      hidden: {},
                      show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
                    }}
                  >
                    {project.techStack.map((tech) => (
                      <motion.span
                        key={tech}
                        variants={{
                          hidden: { opacity: 0, scale: 0.8 },
                          show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
                        }}
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          backgroundColor: "rgba(201,168,76,0.1)",
                          border: "1px solid rgba(201,168,76,0.3)",
                          color: "var(--color-gold)",
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  <div
                    className="mt-2 pt-4 border-t text-sm leading-relaxed"
                    style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
                  >
                    <span style={{ color: "var(--color-text)" }}>Our contribution: </span>
                    {project.contributions}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

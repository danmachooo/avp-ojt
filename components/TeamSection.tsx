"use client";

import { useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { teamMembers } from "@/constants/team";

function TiltCard({ children, delay }: { children: React.ReactNode; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 200, damping: 20 });
  const y = useSpring(rawY, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);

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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      className="rounded-2xl overflow-hidden flex flex-col cursor-default"
    >
      <div
        className="rounded-2xl overflow-hidden flex flex-col h-full"
        style={{
          backgroundColor: "rgba(255,255,255,0.03)",
          border: "1px solid var(--color-border)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  return (
    <section
      className="py-24 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-surface)" }}
      id="team"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="The Team"
          title="The People Behind the Work"
          subtitle="Three interns. Three perspectives. One shared journey."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, i) => (
            <TiltCard key={i} delay={i * 0.15}>
              {/* Photo */}
              <div
                className="relative w-full aspect-square"
                style={{ backgroundColor: "var(--color-surface-2)" }}
              >
                <PlaceholderImage
                  src={member.photo}
                  alt={member.name}
                  variant="person"
                  initials={member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                />
              </div>

              {/* Info */}
              <div className="p-6 flex flex-col gap-2 flex-1">
                <h3
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-heading)", color: "var(--color-text)" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "var(--color-gold)" }}
                >
                  {member.role}
                </p>
                <p className="text-sm leading-relaxed mt-2" style={{ color: "var(--color-muted)" }}>
                  {member.contribution}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

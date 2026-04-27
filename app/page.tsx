"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import AudioControls from "@/components/AudioControls";
import ScrollProgress from "@/components/ScrollProgress";
import JourneyTimeline from "@/components/JourneyTimeline";
import TeamSection from "@/components/TeamSection";
import ProjectsSection from "@/components/ProjectsSection";
import ReflectionSection from "@/components/ReflectionSection";
import GallerySection from "@/components/GallerySection";
import ClosingSection from "@/components/ClosingSection";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);

  return (
    <main>
      {/* Cinematic black curtain — fades out on load */}
      <AnimatePresence>
        {!curtainDone && (
          <motion.div
            className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center"
            style={{ backgroundColor: "#000" }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut", delay: 0.3 }}
            onAnimationComplete={() => setCurtainDone(true)}
          >
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 1, 1, 0], scaleX: [0, 1, 1, 0] }}
              transition={{ duration: 1.2, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }}
              className="w-24 h-px"
              style={{ backgroundColor: "var(--color-gold)" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />
      <HeroSection onStart={() => setStarted(true)} />
      <JourneyTimeline />
      <TeamSection />
      <ProjectsSection />
      <ReflectionSection />
      <GallerySection />
      <ClosingSection />
      <AudioControls started={started} />
    </main>
  );
}

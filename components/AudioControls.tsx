"use client";

import { useEffect, useRef, useState } from "react";
import { Music, MicVocal, Pause, Play, VolumeX, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

interface AudioControlsProps {
  started: boolean;
}

// Pixels per second — adjust to taste.
// 45px/s covers ~9000px in ~200s, matching a ~2:30 voiceover on a typical page.
const SCROLL_SPEED = 55;

export default function AudioControls({ started }: AudioControlsProps) {
  const bgRef = useRef<HTMLAudioElement>(null);
  const voRef = useRef<HTMLAudioElement>(null);

  const [bgPlaying, setBgPlaying] = useState(false);
  const [voMuted, setVoMuted] = useState(false);

  // Start audio when presentation begins
  useEffect(() => {
    if (!started) return;
    if (bgRef.current) {
      bgRef.current.volume = 0.35;
      bgRef.current.play().then(() => setBgPlaying(true)).catch(() => {});
    }
    if (voRef.current) {
      voRef.current.volume = 0.9;
      voRef.current.play().catch(() => {});
    }
  }, [started]);

  // Slow continuous auto-scroll — runs while bgPlaying, pauses when music pauses
  useEffect(() => {
    if (!started || !bgPlaying) return;

    let frameId: number;
    let lastTime: number | null = null;

    const tick = (now: number) => {
      if (lastTime !== null) {
        const delta = (now - lastTime) / 1000;
        const atBottom =
          window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
        if (!atBottom) {
          window.scrollBy({ top: SCROLL_SPEED * delta, behavior: "instant" });
        }
      }
      lastTime = now;
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [started, bgPlaying]);

  const toggleBg = () => {
    const audio = bgRef.current;
    if (!audio) return;
    if (bgPlaying) {
      audio.pause();
      setBgPlaying(false);
    } else {
      audio.play().then(() => setBgPlaying(true)).catch(() => {});
    }
  };

  const toggleVo = () => {
    const audio = voRef.current;
    if (!audio) return;
    audio.muted = !voMuted;
    setVoMuted(!voMuted);
  };

  return (
    <>
      <audio ref={bgRef} src="/audio/background-music.mp3" loop />
      <audio ref={voRef} src="/audio/voiceover.mp3" />

      <motion.div
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        {/* Background music / scroll control */}
        <button
          onClick={toggleBg}
          title={bgPlaying ? "Pause" : "Play"}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-wider transition-all duration-200"
          style={{
            backgroundColor: "var(--color-surface-2)",
            border: "1px solid var(--color-border)",
            color: bgPlaying ? "var(--color-gold)" : "var(--color-muted)",
          }}
        >
          {bgPlaying ? <Pause size={14} /> : <Play size={14} />}
          <Music size={14} />
        </button>

        {/* Voiceover mute control */}
        <button
          onClick={toggleVo}
          title={voMuted ? "Unmute voiceover" : "Mute voiceover"}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs tracking-wider transition-all duration-200"
          style={{
            backgroundColor: "var(--color-surface-2)",
            border: "1px solid var(--color-border)",
            color: voMuted ? "var(--color-muted)" : "var(--color-gold)",
          }}
        >
          {voMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <MicVocal size={14} />
        </button>
      </motion.div>
    </>
  );
}

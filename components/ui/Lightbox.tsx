"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { GalleryItem } from "@/constants/gallery";

interface LightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNav: (index: number) => void;
  currentIndex: number;
}

export default function Lightbox({ item, items, onClose, onNav, currentIndex }: LightboxProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && currentIndex > 0) onNav(currentIndex - 1);
      if (e.key === "ArrowRight" && currentIndex < items.length - 1) onNav(currentIndex + 1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [currentIndex, items.length, onClose, onNav]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-5xl w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-12 right-0 p-2 rounded-full transition-colors"
              style={{ color: "var(--color-muted)" }}
              onClick={onClose}
            >
              <X size={24} />
            </button>

            <div className="relative aspect-video w-full rounded-lg overflow-hidden"
              style={{ backgroundColor: "var(--color-surface)" }}>
              <PlaceholderImage
                src={item.src}
                alt={item.caption}
                variant="generic"
                className="object-contain"
              />
            </div>

            <p
              className="text-center mt-4 text-sm"
              style={{ color: "var(--color-muted)" }}
            >
              {item.caption}
            </p>

            {currentIndex > 0 && (
              <button
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors"
                style={{ backgroundColor: "rgba(201,168,76,0.2)", color: "var(--color-gold)" }}
                onClick={() => onNav(currentIndex - 1)}
              >
                <ChevronLeft size={24} />
              </button>
            )}
            {currentIndex < items.length - 1 && (
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors"
                style={{ backgroundColor: "rgba(201,168,76,0.2)", color: "var(--color-gold)" }}
                onClick={() => onNav(currentIndex + 1)}
              >
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

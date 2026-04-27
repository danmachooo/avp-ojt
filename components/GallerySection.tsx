"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { galleryItems, GalleryCategory } from "@/constants/gallery";

const categories: { label: string; value: "all" | GalleryCategory }[] = [
  { label: "All", value: "all" },
  { label: "Team Photos", value: "team" },
  { label: "Project Screenshots", value: "project" },
  { label: "Workplace", value: "workplace" },
];

export default function GallerySection() {
  const [active, setActive] = useState<"all" | GalleryCategory>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    active === "all" ? galleryItems : galleryItems.filter((g) => g.type === active);

  return (
    <section
      className="py-24 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-navy)" }}
      id="gallery"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Gallery"
          title="Moments We Captured"
          subtitle="A visual record of our internship."
        />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className="px-5 py-2 rounded-full text-sm transition-all duration-200"
              style={{
                backgroundColor:
                  active === cat.value ? "var(--color-gold)" : "var(--color-surface)",
                color:
                  active === cat.value ? "var(--color-navy)" : "var(--color-muted)",
                border: `1px solid ${active === cat.value ? "var(--color-gold)" : "var(--color-border)"}`,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.button
                key={item.src}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                onClick={() => {
                  const realIdx = galleryItems.indexOf(item);
                  setLightboxIdx(realIdx);
                }}
                className="relative aspect-square rounded-xl overflow-hidden group focus:outline-none"
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <PlaceholderImage
                  src={item.src}
                  alt={item.caption}
                  variant="generic"
                  className="transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                  }}
                >
                  <p className="text-xs text-left" style={{ color: "var(--color-text)" }}>
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        item={lightboxIdx !== null ? galleryItems[lightboxIdx] : null}
        items={galleryItems}
        currentIndex={lightboxIdx ?? 0}
        onClose={() => setLightboxIdx(null)}
        onNav={(idx) => setLightboxIdx(idx)}
      />
    </section>
  );
}

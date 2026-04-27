"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon, User } from "lucide-react";

type Variant = "person" | "project" | "generic";

interface PlaceholderImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  variant?: Variant;
  initials?: string;
}

const gradients: Record<number, string> = {
  0: "linear-gradient(135deg, #1a2235 0%, #0f1c30 100%)",
  1: "linear-gradient(135deg, #1e1a2e 0%, #0f1020 100%)",
  2: "linear-gradient(135deg, #1a2620 0%, #0f1e18 100%)",
};

function hashString(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 3;
}

export default function PlaceholderImage({
  src,
  alt,
  fill = true,
  className = "",
  variant = "generic",
  initials,
}: PlaceholderImageProps) {
  const [errored, setErrored] = useState(false);

  const gradient = gradients[hashString(alt)];

  if (errored || !src) {
    return (
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-2 ${className}`}
        style={{ background: gradient }}
      >
        {variant === "person" ? (
          <>
            {initials ? (
              <span
                className="text-3xl font-bold select-none"
                style={{ color: "var(--color-gold)", fontFamily: "var(--font-heading)" }}
              >
                {initials}
              </span>
            ) : (
              <User size={40} style={{ color: "var(--color-border)" }} />
            )}
          </>
        ) : (
          <>
            <ImageIcon size={32} style={{ color: "var(--color-border)" }} />
            <span
              className="text-xs text-center px-4"
              style={{ color: "var(--color-muted)" }}
            >
              {alt}
            </span>
          </>
        )}
        {/* Subtle gold corner accent */}
        <div
          className="absolute bottom-0 left-0 w-12 h-12 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at bottom left, var(--color-gold), transparent 70%)",
          }}
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={`object-cover ${className}`}
      unoptimized
      onError={() => setErrored(true)}
    />
  );
}

"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { withBasePath } from "@/lib/basePath";

/**
 * Full-width H.A.M.H.R.R. architectural visual break with subtle scroll-linked parallax.
 */
export function HamhrrCorridorBand() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={containerRef}
      aria-label="H.A.M.H.R.R. Architectural Archive"
      className="relative w-full h-[240px] md:h-[340px] overflow-hidden border-y border-[var(--border-hairline)] bg-[#1A1B1E]"
    >
      <motion.img
        src={withBasePath("/assets/arknights/hamhrr_corridor.jpg")}
        alt="H.A.M.H.R.R. orbital corridor, Trimounts archive"
        style={{ y }}
        className="absolute -top-[12%] left-0 w-full h-[124%] object-cover object-center select-none pointer-events-none"
      />

      {/* Quiet bottom overlay: archive code left, Lone Trail mark right */}
      <div className="absolute inset-x-0 bottom-3 pointer-events-none">
        <div className="max-w-[1180px] mx-auto px-6 md:px-12 flex items-end justify-between gap-4">
          <span className="inline-block px-2.5 py-1 bg-[#1A1B1E]/90 border border-[#2C2F36] font-mono text-[10px] tracking-[0.08em] text-[#C8C6BE]">
            {"ARCHIVE // H.A.M.H.R.R. · TRIMOUNTS"}
          </span>

          <img
            src={withBasePath("/assets/arknights/logo_lonetrail.png")}
            alt="Arknights: Lone Trail"
            className="h-5 sm:h-6 w-auto opacity-85 select-none"
          />
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTelemetry } from "@/context/TelemetryContext";

/**
 * Quiet 2.5s Swiss telemetry notification strip triggered by Ad Astra.
 */
export function IgnitionOverlay() {
  const { isIgniting } = useTelemetry();

  return (
    <AnimatePresence>
      {isIgniting && (
        <motion.div
          key="ignition-strip"
          initial={{ y: -36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -36, opacity: 0 }}
          transition={{ duration: 0.16, ease: "linear" }}
          role="status"
          aria-live="polite"
          className="fixed top-0 left-0 right-0 z-50 h-9 bg-[var(--text-primary)] text-[var(--bg-canvas)] border-b border-[var(--border-hairline)]"
        >
          <div className="max-w-[1180px] mx-auto px-6 md:px-12 h-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-[12px] font-medium">
              <span className="status-led inline-block w-1.5 h-1.5 bg-[#32A89C]" />
              <span>Good night, Terra. ARC-01 telemetry locked.</span>
            </div>
            <span className="font-mono text-[11px] opacity-75">
              1420.405 MHz
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

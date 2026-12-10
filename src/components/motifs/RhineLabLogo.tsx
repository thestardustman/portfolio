import React from "react";
import { withBasePath } from "@/lib/basePath";

interface RhineLabLogoProps {
  className?: string;
}

/**
 * Official Rhine Lab mark rendered from public/assets/arknights/logo_rhine.png.
 */
export function RhineLabLogo({ className = "h-9 w-9" }: RhineLabLogoProps) {
  return (
    <img
      src={withBasePath("/assets/arknights/logo_rhine.png")}
      alt="Rhine Lab"
      className={`object-contain select-none ${className}`}
    />
  );
}
